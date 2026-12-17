'use client';

import { useEffect, useRef } from 'react';
import { getRowChar, getSeamGlyphAtlas, hash2d, smoothNoise2d } from './SeamTransition';

const RANDOM_ASCII_POOL =
  '0123456789ABCDEFGHJKLMNPQRSTUVWXYZ@#$%&*+/:;<>=~^|[]{}()?!';
const SCULPT_CHARS = Array.from(new Set(RANDOM_ASCII_POOL.split('')));
const GLOBAL_ASCII_EPOCH = typeof performance !== 'undefined' ? performance.now() : 0;
const MAX_QUIET_RECTS = 20;

interface UnifiedAsciiRenderParams {
  w: number;
  h: number;
  dpr: number;
  originX: number;
  originY: number;
  cellW: number;
  cellH: number;
  scrollY: number;
  timeSec: number;
  logoCenterX: number;
  logoCenterY: number;
  logoSizeCss: number;
  logoOpacity: number;
  yaw: number;
  pitch: number;
  pulseArc: number;
  hoverX: number;
  hoverY: number;
  hoverMix: number;
  pulseOriginX: number;
  pulseOriginY: number;
  pulseProgress: number;
  quietRects: Float32Array;
  quietCount: number;
}

interface UnifiedAsciiRenderer {
  canvas: HTMLCanvasElement;
  render: (p: UnifiedAsciiRenderParams) => void;
  warmup: () => void;
  destroy: () => void;
}

const UNIFIED_ASCII_VERT = `#version 300 es
precision highp float;
const vec2 P[6] = vec2[6](
  vec2(-1.0, -1.0), vec2(1.0, -1.0), vec2(-1.0, 1.0),
  vec2(-1.0, 1.0), vec2(1.0, -1.0), vec2(1.0, 1.0)
);
void main() { gl_Position = vec4(P[gl_VertexID], 0.0, 1.0); }
`;

const UNIFIED_CELL_AMBIENT_FRAG = `#version 300 es
precision highp float;

uniform vec2 uViewportCss;
uniform vec2 uCellOrigin;
uniform vec2 uCellSize;
uniform float uScrollY;
uniform float uTime;
uniform vec2 uHoverCss;
uniform float uHoverMix;
uniform vec2 uPulseOriginCss;
uniform float uPulseProgress;
uniform vec4 uQuietRects[${MAX_QUIET_RECTS}];
uniform int uQuietCount;
uniform float uCharCount;

layout(location = 0) out vec4 outColAlpha;
layout(location = 1) out vec4 outMeta;

float sdRect(vec2 p, vec4 r) {
  vec2 c = (r.xy + r.zw) * 0.5;
  vec2 b = (r.zw - r.xy) * 0.5;
  vec2 d = abs(p - c) - b;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}

float hash2d(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  vec3 frost = vec3(0.957, 0.957, 0.969);
  vec3 iris  = vec3(0.573, 0.522, 1.000);

  vec2 localCell = floor(gl_FragCoord.xy);
  vec2 cell = uCellOrigin + localCell;
  float scrollShiftY = uScrollY * 0.28;
  vec2 cellScreenCenter = (cell + 0.5) * uCellSize - vec2(0.0, scrollShiftY);

  float cloudPhase = uScrollY * 0.0022 + uTime * 0.18 + 0.8;
  float cloud =
    sin(cell.x * 0.065 + cloudPhase) * 0.44 +
    cos(cell.y * 0.095 - cloudPhase * 0.72) * 0.36 +
    sin((cell.x + cell.y * 0.7) * 0.048 + cloudPhase * 0.45) * 0.20;
  float normCloud = clamp((cloud + 1.0) * 0.5, 0.0, 1.0);
  float cellRand = hash2d(cell * vec2(1.13, 2.71) + vec2(31.0, 7.3));
  float bgCharRand = hash2d(cell * vec2(7.19, 13.37) + vec2(41.3, 19.7));

  // Per-column deterministic ASCII Matrix falling stream (cell.y increases downward)
  float colHash1 = hash2d(vec2(cell.x * 1.37 + 11.7, 3.19));
  float colHash2 = hash2d(vec2(cell.x * 2.91 + 5.3, 17.41));
  float colHash3 = hash2d(vec2(cell.x * 0.73 + 23.1, 9.83));
  float colSpeed = 2.2 + colHash1 * 3.6;
  float streamCycle = 28.0 + colHash2 * 32.0;
  float tailLen = 8.0 + colHash3 * 8.0;
  float headPos = uTime * colSpeed + colHash3 * 64.0;
  float distBehind = mod(headPos - cell.y, streamCycle);
  float tailMask = (1.0 - smoothstep(0.0, tailLen, distBehind)) * step(distBehind, tailLen);
  float trailGlow = tailMask * tailMask;
  float headGlow = (1.0 - smoothstep(0.0, 1.35, distBehind)) * step(distBehind, 1.35);

  // Constant-rate discrete tick buckets (avoids uTime * variableRate strobe drift at large uTime)
  float activeTick = (headGlow > 0.25)
    ? floor(uTime * 6.5 + cellRand * 11.0)
    : (trailGlow > 0.18
        ? floor(uTime * 2.6 + cellRand * 13.0)
        : floor(uTime * 0.85 + cellRand * 17.0));
  float safeTick = mod(activeTick, 256.0);
  float animCharRand = hash2d(
    cell * vec2(7.19, 13.37) + vec2(41.3 + safeTick * 1.73, 19.7 + mod(safeTick, 17.0) * 2.93)
  );

  float glint = (cellRand > 0.95 && normCloud > 0.48) ? 0.065 : 0.0;
  float baseBedAlpha = (bgCharRand < 0.14)
    ? 0.0
    : clamp(0.032 + pow(normCloud, 1.45) * 0.095 + glint, 0.0, 0.15);
  float rainAlpha = trailGlow * (0.16 + colHash1 * 0.12) + headGlow * 0.34;
  float bgAlpha = clamp(max(baseBedAlpha, baseBedAlpha * 0.5 + rainAlpha), 0.0, 0.62);

  bool colIsIris = colHash3 > 0.56;
  bool bgIsIris = (cellRand > 0.975) || (bgCharRand > 0.45 && bgCharRand < 0.464);
  vec3 baseCol = bgIsIris ? iris : frost;
  vec3 streamCol = colIsIris ? iris : frost;
  vec3 bgCol = mix(baseCol, streamCol, clamp(trailGlow * 1.15, 0.0, 1.0));
  bgCol = mix(bgCol, vec3(1.0), clamp(headGlow * 0.72, 0.0, 0.72));
  float bgCharIdx = floor(animCharRand * uCharCount);

  float quietMask = 1.0;
  if (uQuietCount > 0) {
    float minQuietD = 9999.0;
    for (int i = 0; i < ${MAX_QUIET_RECTS}; i++) {
      if (i >= uQuietCount) break;
      minQuietD = min(minQuietD, sdRect(cellScreenCenter, uQuietRects[i]));
    }
    float erosionJitter = (cellRand - 0.5) * 20.0;
    quietMask = smoothstep(-2.0, 32.0, minQuietD + erosionJitter);
  }

  float energyBoost = 0.0;
  if (uHoverMix > 0.01) {
    float hDist = length(cellScreenCenter - uHoverCss);
    float spot = (1.0 - smoothstep(0.0, 148.0, hDist)) * uHoverMix;
    energyBoost = max(energyBoost, spot * 0.46);
  }
  if (uPulseProgress > 0.001 && uPulseProgress < 0.999) {
    float eased = 1.0 - pow(1.0 - uPulseProgress, 2.4);
    float maxR = length(uViewportCss) * 0.96;
    float waveR = max(18.0, eased * maxR);
    float bandW = max(120.0, maxR * 0.30 * (1.0 - uPulseProgress * 0.45));
    float dWave = abs(length(cellScreenCenter - uPulseOriginCss) - waveR);
    float waveMask = (1.0 - smoothstep(0.0, bandW * 0.5, dWave)) * sin(uPulseProgress * 3.14159265);
    energyBoost = max(energyBoost, waveMask * 0.85);
  }

  if (energyBoost > 0.01) {
    bgAlpha = min(0.82, bgAlpha + energyBoost * (0.28 + normCloud * 0.36));
    bgCol = mix(bgCol, iris, clamp(energyBoost * 0.35, 0.0, 0.35));
  }

  bgAlpha *= quietMask;
  outColAlpha = vec4(clamp(bgCol, 0.0, 1.0), clamp(bgAlpha, 0.0, 1.0));
  outMeta = vec4((mod(bgCharIdx, uCharCount) + 0.5) / 255.0, 0.0, 0.0, 1.0);
}
`;

const UNIFIED_CELL_FRAG = `#version 300 es
precision highp float;

uniform vec2 uViewportCss;
uniform vec2 uCellOrigin;
uniform vec2 uCellSize;
uniform float uScrollY;
uniform float uTime;
uniform vec2 uLogoCenterCss;
uniform float uLogoSizeCss;
uniform float uLogoOpacity;
uniform float uYaw;
uniform float uPitch;
uniform float uPulseArc;
uniform vec2 uHoverCss;
uniform float uHoverMix;
uniform vec2 uPulseOriginCss;
uniform float uPulseProgress;
uniform vec4 uQuietRects[${MAX_QUIET_RECTS}];
uniform int uQuietCount;
uniform float uCharCount;
uniform int uZero;

layout(location = 0) out vec4 outColAlpha;
layout(location = 1) out vec4 outMeta;

float sdRect(vec2 p, vec4 r) {
  vec2 c = (r.xy + r.zw) * 0.5;
  vec2 b = (r.zw - r.xy) * 0.5;
  vec2 d = abs(p - c) - b;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}

float hash2d(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 svg2d(float x, float y) {
  return vec2((x - 11.7) * 0.068, (12.0 - y) * 0.068);
}

float sdSlantedBlade2D(vec2 p, float xTopLeft, float yTopSvg, float w, float yBotSvg, float dxPerDy) {
  float hSvg = yBotSvg - yTopSvg;
  vec2 c = svg2d(xTopLeft + w * 0.5 - dxPerDy * hSvg * 0.5, (yTopSvg + yBotSvg) * 0.5);
  vec2 lp = p - c;
  vec2 halfExt = vec2(w * 0.5 * 0.068, hSvg * 0.5 * 0.068);
  vec2 d = abs(vec2(lp.x - dxPerDy * lp.y, lp.y)) - halfExt;
  return (length(max(d, 0.0)) + min(max(d.x, d.y), 0.0)) * 0.9815;
}

float extrude2D(vec3 p, float d2d, float halfDepth, float bevel) {
  vec2 w = vec2(d2d, abs(p.z) - halfDepth);
  return min(max(w.x, w.y), 0.0) + length(max(w, 0.0)) - bevel;
}

mat2 rot2(float a) {
  float s = sin(a), c = cos(a);
  return mat2(c, -s, s, c);
}

vec2 minU(vec2 a, vec2 b) { return a.x < b.x ? a : b; }

vec2 mapConcept05(vec3 p) {
  vec3 q = p;
  q.xz *= rot2(uYaw);
  q.yz *= rot2(uPitch);

  float dStem = sdSlantedBlade2D(q.xy, 16.0, 3.4, 3.1, 20.6, 0.195);
  float dFoot = sdSlantedBlade2D(q.xy, 10.5, 17.5, 4.2, 20.6, 0.195);
  float dJ = min(dStem, dFoot);
  float dMid = sdSlantedBlade2D(q.xy, 10.6, 5.0, 2.65, 14.8, 0.195);
  float dLeft = sdSlantedBlade2D(q.xy, 4.6, 13.2, 2.65, 18.4, 0.195);

  float mJ = extrude2D(q - vec3(0.0, 0.0, 0.045), dJ, 0.088, 0.014);
  float mMid = extrude2D(q - vec3(0.0, 0.0, 0.0), dMid, 0.078, 0.014);
  float mLeft = extrude2D(q - vec3(0.0, 0.0, -0.045), dLeft, 0.088, 0.014);

  vec2 res = vec2(mJ, 1.0);
  res = minU(res, vec2(mMid, 2.0));
  res = minU(res, vec2(mLeft, 3.0));
  return res;
}

vec3 calcNormal(vec3 p) {
  vec3 n = vec3(0.0);
  for (int i = uZero; i < 4; i++) {
    vec3 e = 0.5773 * (2.0 * vec3((((i + 3) >> 1) & 1), ((i >> 1) & 1), (i & 1)) - 1.0);
    n += e * mapConcept05(p + e * 0.0024).x;
  }
  return normalize(n);
}

void main() {
  vec3 frost  = vec3(0.957, 0.957, 0.969);
  vec3 chrome = vec3(0.670, 0.675, 0.705);
  vec3 iris   = vec3(0.573, 0.522, 1.000);

  vec2 localCell = floor(gl_FragCoord.xy);
  vec2 cell = uCellOrigin + localCell;
  float scrollShiftY = uScrollY * 0.28;
  vec2 cellScreenCenter = (cell + 0.5) * uCellSize - vec2(0.0, scrollShiftY);

  float cloudPhase = uScrollY * 0.0022 + uTime * 0.18 + 0.8;
  float cloud =
    sin(cell.x * 0.065 + cloudPhase) * 0.44 +
    cos(cell.y * 0.095 - cloudPhase * 0.72) * 0.36 +
    sin((cell.x + cell.y * 0.7) * 0.048 + cloudPhase * 0.45) * 0.20;
  float normCloud = clamp((cloud + 1.0) * 0.5, 0.0, 1.0);
  float cellRand = hash2d(cell * vec2(1.13, 2.71) + vec2(31.0, 7.3));
  float bgCharRand = hash2d(cell * vec2(7.19, 13.37) + vec2(41.3, 19.7));

  // Per-column deterministic ASCII Matrix falling stream (cell.y increases downward)
  float colHash1 = hash2d(vec2(cell.x * 1.37 + 11.7, 3.19));
  float colHash2 = hash2d(vec2(cell.x * 2.91 + 5.3, 17.41));
  float colHash3 = hash2d(vec2(cell.x * 0.73 + 23.1, 9.83));
  float colSpeed = 2.2 + colHash1 * 3.6;
  float streamCycle = 28.0 + colHash2 * 32.0;
  float tailLen = 8.0 + colHash3 * 8.0;
  float headPos = uTime * colSpeed + colHash3 * 64.0;
  float distBehind = mod(headPos - cell.y, streamCycle);
  float tailMask = (1.0 - smoothstep(0.0, tailLen, distBehind)) * step(distBehind, tailLen);
  float trailGlow = tailMask * tailMask;
  float headGlow = (1.0 - smoothstep(0.0, 1.35, distBehind)) * step(distBehind, 1.35);

  // Constant-rate discrete tick buckets (avoids uTime * variableRate strobe drift at large uTime)
  float activeTick = (headGlow > 0.25)
    ? floor(uTime * 6.5 + cellRand * 11.0)
    : (trailGlow > 0.18
        ? floor(uTime * 2.6 + cellRand * 13.0)
        : floor(uTime * 0.85 + cellRand * 17.0));
  float safeTick = mod(activeTick, 256.0);
  float animCharRand = hash2d(
    cell * vec2(7.19, 13.37) + vec2(41.3 + safeTick * 1.73, 19.7 + mod(safeTick, 17.0) * 2.93)
  );

  float glint = (cellRand > 0.95 && normCloud > 0.48) ? 0.065 : 0.0;
  float baseBedAlpha = (bgCharRand < 0.14)
    ? 0.0
    : clamp(0.032 + pow(normCloud, 1.45) * 0.095 + glint, 0.0, 0.15);
  float rainAlpha = trailGlow * (0.16 + colHash1 * 0.12) + headGlow * 0.34;
  float bgAlpha = clamp(max(baseBedAlpha, baseBedAlpha * 0.5 + rainAlpha), 0.0, 0.62);

  bool colIsIris = colHash3 > 0.56;
  bool bgIsIris = (cellRand > 0.975) || (bgCharRand > 0.45 && bgCharRand < 0.464);
  vec3 baseCol = bgIsIris ? iris : frost;
  vec3 streamCol = colIsIris ? iris : frost;
  vec3 bgCol = mix(baseCol, streamCol, clamp(trailGlow * 1.15, 0.0, 1.0));
  bgCol = mix(bgCol, vec3(1.0), clamp(headGlow * 0.72, 0.0, 0.72));
  float bgCharIdx = floor(animCharRand * uCharCount);

  float quietMask = 1.0;
  if (uQuietCount > 0) {
    float minQuietD = 9999.0;
    for (int i = 0; i < ${MAX_QUIET_RECTS}; i++) {
      if (i >= uQuietCount) break;
      minQuietD = min(minQuietD, sdRect(cellScreenCenter, uQuietRects[i]));
    }
    float erosionJitter = (cellRand - 0.5) * 20.0;
    quietMask = smoothstep(-2.0, 32.0, minQuietD + erosionJitter);
  }

  float energyBoost = 0.0;
  if (uHoverMix > 0.01) {
    float hDist = length(cellScreenCenter - uHoverCss);
    float spot = (1.0 - smoothstep(0.0, 148.0, hDist)) * uHoverMix;
    energyBoost = max(energyBoost, spot * 0.46);
  }
  if (uPulseProgress > 0.001 && uPulseProgress < 0.999) {
    float eased = 1.0 - pow(1.0 - uPulseProgress, 2.4);
    float maxR = length(uViewportCss) * 0.96;
    float waveR = max(18.0, eased * maxR);
    float bandW = max(120.0, maxR * 0.30 * (1.0 - uPulseProgress * 0.45));
    float dWave = abs(length(cellScreenCenter - uPulseOriginCss) - waveR);
    float waveMask = (1.0 - smoothstep(0.0, bandW * 0.5, dWave)) * sin(uPulseProgress * 3.14159265);
    energyBoost = max(energyBoost, waveMask * 0.85);
  }

  if (energyBoost > 0.01) {
    bgAlpha = min(0.82, bgAlpha + energyBoost * (0.28 + normCloud * 0.36));
    bgCol = mix(bgCol, iris, clamp(energyBoost * 0.35, 0.0, 0.35));
  }

  vec2 logoUv = vec2(
    cellScreenCenter.x - uLogoCenterCss.x,
    uLogoCenterCss.y - cellScreenCenter.y
  ) / max(1.0, uLogoSizeCss);

  float mat = -1.0;
  float minD = 10.0;
  vec3 hitPos = vec3(0.0);
  vec3 hitRd = vec3(0.0, 0.0, -1.0);

  if (uLogoOpacity > 0.01 && quietMask > 0.01 && dot(logoUv, logoUv) < 0.46) {
    float camZ = 2.48 - uPulseArc * 0.22;
    vec3 ro = vec3(0.0, 0.02, camZ);
    vec3 rd = normalize(vec3(logoUv, -1.68));
    hitRd = rd;

    float t = 0.0;
    for (int i = uZero; i < 28; i++) {
      vec2 h = mapConcept05(ro + rd * t);
      minD = min(minD, h.x);
      if (h.x < 0.0038) {
        mat = h.y;
        hitPos = ro + rd * t;
        break;
      }
      t += h.x;
      if (t > 4.2) break;
    }
  }

  float pierceAura = 0.0;
  if (minD < 0.32 && uLogoOpacity > 0.01) {
    pierceAura = exp(-max(0.0, minD) * 9.5) * 0.16 * uLogoOpacity;
  }

  float finalCharIdx = bgCharIdx;
  vec3 finalGlyphCol = bgCol;
  float finalGlyphAlpha = bgAlpha;

  if (mat > 0.5) {
    vec3 nor = calcNormal(hitPos);
    vec3 keyDir = normalize(vec3(-0.56, 0.78, 0.64));
    vec3 fillDir = normalize(vec3(0.76, -0.32, 0.36));
    float diff = max(dot(nor, keyDir), 0.0);
    float fill = max(dot(nor, fillDir), 0.0);
    float fresnel = pow(1.0 - max(dot(nor, -hitRd), 0.0), 3.0);
    float spec = pow(max(dot(nor, normalize(keyDir - hitRd)), 0.0), 26.0);
    float isFront = smoothstep(0.50, 0.84, nor.z);

    float nWave = sin(cell.x * 0.32 + cell.y * 0.26 + uTime * 1.1) * 0.10;
    float rnd = hash2d(cell + vec2(0.13, 0.71));
    bool isPore = rnd < (isFront > 0.5 ? 0.06 : 0.16 - fill * 0.07);

    if (!isPore) {
      float sideLum = 0.20 + fill * 0.24 + fresnel * 0.28;
      float frontLum = 0.56 + diff * 0.34 + nWave + (rnd > 0.88 ? 0.12 : 0.0);
      float lum = clamp(mix(sideLum, frontLum, isFront), 0.18, 0.95);

      vec3 tint = frost;
      if (mat > 1.5 && mat < 2.5) {
        tint = chrome;
        lum *= 0.92;
      } else if (mat > 2.5) {
        tint = iris;
        lum = clamp(lum + 0.14, 0.34, 0.98);
      }
      tint = mix(tint, vec3(1.0), clamp(spec * 0.62, 0.0, 0.68));

      float tickShift = floor(uTime * 1.9 + hitPos.z * 2.6);
      float sculptIdx = floor(hash2d(cell + vec2(tickShift * 0.37, mat * 3.13)) * uCharCount);
      finalCharIdx = mod(sculptIdx, uCharCount);

      float sculptedAlpha = clamp(lum * uLogoOpacity, 0.0, 0.98);
      finalGlyphAlpha = max(bgAlpha, sculptedAlpha);
      finalGlyphCol = mix(bgCol, tint, clamp(uLogoOpacity * 1.15, 0.0, 1.0));
    } else {
      finalGlyphAlpha = min(0.50, bgAlpha + 0.10 * uLogoOpacity);
      finalGlyphCol = mix(bgCol, chrome, 0.32 * uLogoOpacity);
    }
  } else if (pierceAura > 0.008) {
    finalGlyphAlpha = min(0.52, bgAlpha + pierceAura * 0.65);
    finalGlyphCol = mix(bgCol, frost, clamp(pierceAura * 1.6, 0.0, 0.50));
  }

  finalGlyphAlpha *= quietMask;
  pierceAura *= quietMask;

  outColAlpha = vec4(clamp(finalGlyphCol, 0.0, 1.0), clamp(finalGlyphAlpha, 0.0, 1.0));
  outMeta = vec4((mod(finalCharIdx, uCharCount) + 0.5) / 255.0, clamp(pierceAura * 3.0, 0.0, 1.0), 0.0, 1.0);
}
`;

const UNIFIED_COMPOSITE_FRAG = `#version 300 es
precision highp float;

uniform vec2 uRes;
uniform float uDpr;
uniform vec2 uCanvasOriginCss;
uniform vec2 uCellSize;
uniform float uScrollY;
uniform vec2 uCellOrigin;
uniform ivec2 uGridSize;
uniform sampler2D uCellCol;
uniform sampler2D uCellMeta;
uniform sampler2D uAtlas;
uniform float uCharCount;

out vec4 fragColor;

void main() {
  vec3 obsidian = vec3(9.0 / 255.0, 9.0 / 255.0, 11.0 / 255.0);

  vec2 fragLocalCss = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr;
  vec2 screenCss = fragLocalCss + uCanvasOriginCss;
  vec2 worldCss = vec2(screenCss.x, screenCss.y + uScrollY * 0.28);

  vec2 cell = floor(worldCss / uCellSize);
  vec2 inCell = fract(worldCss / uCellSize);
  ivec2 tc = clamp(ivec2(cell - uCellOrigin), ivec2(0), uGridSize - ivec2(1));

  vec4 colAlpha = texelFetch(uCellCol, tc, 0);
  vec4 meta = texelFetch(uCellMeta, tc, 0);
  float charIdx = floor(meta.r * 255.0);

  float uGlyph = (mod(charIdx, uCharCount) + inCell.x) / uCharCount;
  float glyphSample = texture(uAtlas, vec2(uGlyph, inCell.y)).a;

  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  float dither = (ign - 0.5) / 255.0;
  vec3 baseCol = obsidian + dither;
  vec3 outCol = mix(baseCol, colAlpha.rgb, clamp(glyphSample * colAlpha.a, 0.0, 1.0));

  fragColor = vec4(clamp(outCol, 0.0, 1.0), 1.0);
}
`;

let sharedUnifiedRenderer: UnifiedAsciiRenderer | null = null;
let sharedUnifiedRefCount = 0;
let cachedSculptAtlasCanvas: HTMLCanvasElement | null = null;

function getSculptAtlasCanvas(): HTMLCanvasElement | null {
  if (cachedSculptAtlasCanvas) return cachedSculptAtlasCanvas;
  const slotW = 22;
  const slotH = 32;
  const atlasCanvas = document.createElement('canvas');
  atlasCanvas.width = SCULPT_CHARS.length * slotW;
  atlasCanvas.height = slotH;
  const actx = atlasCanvas.getContext('2d', { alpha: true });
  if (!actx) return null;
  actx.clearRect(0, 0, atlasCanvas.width, atlasCanvas.height);
  actx.fillStyle = '#ffffff';
  actx.font = '500 20.5px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
  actx.textAlign = 'center';
  actx.textBaseline = 'middle';
  SCULPT_CHARS.forEach((ch, idx) => {
    actx.fillText(ch, idx * slotW + slotW * 0.5, slotH * 0.52);
  });
  cachedSculptAtlasCanvas = atlasCanvas;
  return atlasCanvas;
}

function createUnifiedAsciiRenderer(
  targetCanvas?: HTMLCanvasElement,
  preserveDrawingBuffer = false,
  enableLogo3d = true
): UnifiedAsciiRenderer | null {
  const canvas = targetCanvas ?? document.createElement('canvas');
  if (!targetCanvas) {
    canvas.width = 2;
    canvas.height = 2;
  }

  const gl = canvas.getContext('webgl2', {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    premultipliedAlpha: false,
    preserveDrawingBuffer,
    powerPreference: 'high-performance',
  });
  if (!gl) return null;

  const compile = (type: number, src: string): WebGLShader | null => {
    const s = gl.createShader(type);
    if (!s) return null;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      gl.deleteShader(s);
      return null;
    }
    return s;
  };

  const link = (fragSrc: string): WebGLProgram | null => {
    const vs = compile(gl.VERTEX_SHADER, UNIFIED_ASCII_VERT);
    const fs = compile(gl.FRAGMENT_SHADER, fragSrc);
    if (!vs || !fs) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      return null;
    }
    const prog = gl.createProgram();
    if (!prog) {
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      return null;
    }
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.deleteProgram(prog);
      return null;
    }
    return prog;
  };

  const cellProg = link(enableLogo3d ? UNIFIED_CELL_FRAG : UNIFIED_CELL_AMBIENT_FRAG);
  const compProg = link(UNIFIED_COMPOSITE_FRAG);
  const atlasCanvas = getSculptAtlasCanvas();
  if (!cellProg || !compProg || !atlasCanvas) {
    if (cellProg) gl.deleteProgram(cellProg);
    if (compProg) gl.deleteProgram(compProg);
    return null;
  }

  const atlasTex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, atlasTex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlasCanvas);

  const makeGridTex = () => {
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return t;
  };

  const colTex = makeGridTex();
  const metaTex = makeGridTex();
  const fbo = gl.createFramebuffer();
  let fboW = 0;
  let fboH = 0;

  const ensureFbo = (cols: number, rows: number) => {
    if (cols === fboW && rows === fboH) return;
    fboW = cols;
    fboH = rows;
    gl.bindTexture(gl.TEXTURE_2D, colTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, cols, rows, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.bindTexture(gl.TEXTURE_2D, metaTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, cols, rows, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, colTex, 0);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT1, gl.TEXTURE_2D, metaTex, 0);
    gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  };

  const vao = gl.createVertexArray();

  const cLoc = {
    uViewportCss: gl.getUniformLocation(cellProg, 'uViewportCss'),
    uCellOrigin: gl.getUniformLocation(cellProg, 'uCellOrigin'),
    uCellSize: gl.getUniformLocation(cellProg, 'uCellSize'),
    uScrollY: gl.getUniformLocation(cellProg, 'uScrollY'),
    uTime: gl.getUniformLocation(cellProg, 'uTime'),
    uLogoCenterCss: gl.getUniformLocation(cellProg, 'uLogoCenterCss'),
    uLogoSizeCss: gl.getUniformLocation(cellProg, 'uLogoSizeCss'),
    uLogoOpacity: gl.getUniformLocation(cellProg, 'uLogoOpacity'),
    uYaw: gl.getUniformLocation(cellProg, 'uYaw'),
    uPitch: gl.getUniformLocation(cellProg, 'uPitch'),
    uPulseArc: gl.getUniformLocation(cellProg, 'uPulseArc'),
    uHoverCss: gl.getUniformLocation(cellProg, 'uHoverCss'),
    uHoverMix: gl.getUniformLocation(cellProg, 'uHoverMix'),
    uPulseOriginCss: gl.getUniformLocation(cellProg, 'uPulseOriginCss'),
    uPulseProgress: gl.getUniformLocation(cellProg, 'uPulseProgress'),
    uQuietRects: gl.getUniformLocation(cellProg, 'uQuietRects[0]'),
    uQuietCount: gl.getUniformLocation(cellProg, 'uQuietCount'),
    uCharCount: gl.getUniformLocation(cellProg, 'uCharCount'),
    uZero: gl.getUniformLocation(cellProg, 'uZero'),
  };

  const pLoc = {
    uRes: gl.getUniformLocation(compProg, 'uRes'),
    uDpr: gl.getUniformLocation(compProg, 'uDpr'),
    uCanvasOriginCss: gl.getUniformLocation(compProg, 'uCanvasOriginCss'),
    uCellSize: gl.getUniformLocation(compProg, 'uCellSize'),
    uScrollY: gl.getUniformLocation(compProg, 'uScrollY'),
    uCellOrigin: gl.getUniformLocation(compProg, 'uCellOrigin'),
    uGridSize: gl.getUniformLocation(compProg, 'uGridSize'),
    uCellCol: gl.getUniformLocation(compProg, 'uCellCol'),
    uCellMeta: gl.getUniformLocation(compProg, 'uCellMeta'),
    uAtlas: gl.getUniformLocation(compProg, 'uAtlas'),
    uCharCount: gl.getUniformLocation(compProg, 'uCharCount'),
  };

  gl.useProgram(compProg);
  gl.uniform1i(pLoc.uCellCol, 0);
  gl.uniform1i(pLoc.uCellMeta, 1);
  gl.uniform1i(pLoc.uAtlas, 2);
  gl.uniform1f(pLoc.uCharCount, SCULPT_CHARS.length);
  gl.useProgram(cellProg);
  gl.uniform1f(cLoc.uCharCount, SCULPT_CHARS.length);
  if (cLoc.uZero) gl.uniform1i(cLoc.uZero, 0);

  let warmed = false;

  return {
    canvas,
    warmup: () => {
      if (warmed) return;
      warmed = true;
      ensureFbo(2, 2);
      gl.bindVertexArray(vao);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.viewport(0, 0, 2, 2);
      gl.useProgram(cellProg);
      gl.uniform2f(cLoc.uViewportCss, 22, 32);
      gl.uniform2f(cLoc.uCellOrigin, 0, 0);
      gl.uniform2f(cLoc.uCellSize, 11, 16);
      gl.uniform1f(cLoc.uScrollY, 0);
      if (cLoc.uTime) gl.uniform1f(cLoc.uTime, 0);
      if (cLoc.uLogoCenterCss) gl.uniform2f(cLoc.uLogoCenterCss, 11, 16);
      if (cLoc.uLogoSizeCss) gl.uniform1f(cLoc.uLogoSizeCss, 32);
      if (cLoc.uLogoOpacity) gl.uniform1f(cLoc.uLogoOpacity, enableLogo3d ? 0.9 : 0.0);
      if (cLoc.uYaw) gl.uniform1f(cLoc.uYaw, -0.16);
      if (cLoc.uPitch) gl.uniform1f(cLoc.uPitch, 0.1);
      if (cLoc.uPulseArc) gl.uniform1f(cLoc.uPulseArc, 0);
      gl.uniform2f(cLoc.uHoverCss, 0, 0);
      gl.uniform1f(cLoc.uHoverMix, 0);
      gl.uniform2f(cLoc.uPulseOriginCss, 0, 0);
      gl.uniform1f(cLoc.uPulseProgress, 0);
      gl.uniform1i(cLoc.uQuietCount, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, Math.max(1, canvas.width), Math.max(1, canvas.height));
      gl.useProgram(compProg);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, colTex);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, metaTex);
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, atlasTex);
      gl.uniform2f(pLoc.uRes, Math.max(1, canvas.width), Math.max(1, canvas.height));
      gl.uniform1f(pLoc.uDpr, 1);
      gl.uniform2f(pLoc.uCanvasOriginCss, 0, 0);
      gl.uniform2f(pLoc.uCellSize, 11, 16);
      gl.uniform1f(pLoc.uScrollY, 0);
      gl.uniform2f(pLoc.uCellOrigin, 0, 0);
      gl.uniform2i(pLoc.uGridSize, 2, 2);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      gl.bindVertexArray(null);
    },
    render: (p: UnifiedAsciiRenderParams) => {
      warmed = true;
      const bw = Math.max(1, Math.round(p.w * p.dpr));
      const bh = Math.max(1, Math.round(p.h * p.dpr));
      if (canvas.width !== bw || canvas.height !== bh) {
        canvas.width = bw;
        canvas.height = bh;
      }

      const scrollShiftY = p.scrollY * 0.28;
      const minCol = Math.floor(p.originX / p.cellW);
      const maxCol = Math.floor((p.originX + p.w) / p.cellW);
      const minRow = Math.floor((p.originY + scrollShiftY) / p.cellH);
      const maxRow = Math.floor((p.originY + p.h + scrollShiftY) / p.cellH);
      const gridCols = Math.max(1, maxCol - minCol + 1);
      const gridRows = Math.max(1, maxRow - minRow + 1);

      ensureFbo(gridCols, gridRows);

      gl.bindVertexArray(vao);

      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.viewport(0, 0, gridCols, gridRows);
      gl.useProgram(cellProg);
      gl.uniform2f(cLoc.uViewportCss, p.w, p.h);
      gl.uniform2f(cLoc.uCellOrigin, minCol, minRow);
      gl.uniform2f(cLoc.uCellSize, p.cellW, p.cellH);
      gl.uniform1f(cLoc.uScrollY, p.scrollY);
      if (cLoc.uTime) gl.uniform1f(cLoc.uTime, p.timeSec);
      if (cLoc.uLogoCenterCss) gl.uniform2f(cLoc.uLogoCenterCss, p.logoCenterX, p.logoCenterY);
      if (cLoc.uLogoSizeCss) gl.uniform1f(cLoc.uLogoSizeCss, p.logoSizeCss);
      if (cLoc.uLogoOpacity) gl.uniform1f(cLoc.uLogoOpacity, p.logoOpacity);
      if (cLoc.uYaw) gl.uniform1f(cLoc.uYaw, p.yaw);
      if (cLoc.uPitch) gl.uniform1f(cLoc.uPitch, p.pitch);
      if (cLoc.uPulseArc) gl.uniform1f(cLoc.uPulseArc, p.pulseArc);
      gl.uniform2f(cLoc.uHoverCss, p.hoverX, p.hoverY);
      gl.uniform1f(cLoc.uHoverMix, p.hoverMix);
      gl.uniform2f(cLoc.uPulseOriginCss, p.pulseOriginX, p.pulseOriginY);
      gl.uniform1f(cLoc.uPulseProgress, p.pulseProgress);
      gl.uniform4fv(cLoc.uQuietRects, p.quietRects);
      gl.uniform1i(cLoc.uQuietCount, p.quietCount);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, bw, bh);
      gl.useProgram(compProg);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, colTex);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, metaTex);
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, atlasTex);

      gl.uniform2f(pLoc.uRes, bw, bh);
      gl.uniform1f(pLoc.uDpr, p.dpr);
      gl.uniform2f(pLoc.uCanvasOriginCss, p.originX, p.originY);
      gl.uniform2f(pLoc.uCellSize, p.cellW, p.cellH);
      gl.uniform1f(pLoc.uScrollY, p.scrollY);
      gl.uniform2f(pLoc.uCellOrigin, minCol, minRow);
      gl.uniform2i(pLoc.uGridSize, gridCols, gridRows);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      gl.bindVertexArray(null);
    },
    destroy: () => {
      gl.deleteFramebuffer(fbo);
      gl.deleteTexture(colTex);
      gl.deleteTexture(metaTex);
      gl.deleteTexture(atlasTex);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(cellProg);
      gl.deleteProgram(compProg);
    },
  };
}

function acquireUnifiedAsciiRenderer(): UnifiedAsciiRenderer | null {
  if (!sharedUnifiedRenderer) {
    sharedUnifiedRenderer = createUnifiedAsciiRenderer(undefined, true);
  }
  if (sharedUnifiedRenderer) {
    sharedUnifiedRefCount += 1;
  }
  return sharedUnifiedRenderer;
}

function releaseUnifiedAsciiRenderer() {
  if (sharedUnifiedRefCount > 0) {
    sharedUnifiedRefCount -= 1;
  }
  if (sharedUnifiedRefCount === 0 && sharedUnifiedRenderer) {
    sharedUnifiedRenderer.destroy();
    sharedUnifiedRenderer = null;
  }
}

interface CachedQuietDocRect {
  left: number;
  docTop: number;
  right: number;
  docBottom: number;
}

/**
 * Unified 2-pass WebGL2 Concept 05 //J 3D sculpture & ambient ASCII matrix with [data-ascii-quiet] parting.
 */
export function AmbientDarkBackdrop({
  interactive = false,
  centerPiece = 'logo3d',
  bottomSeam = false,
  logoOpacity,
}: {
  interactive?: boolean;
  centerPiece?: 'orb' | 'logo3d';
  bottomSeam?: boolean;
  logoOpacity?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pulseRef = useRef<{ x: number; y: number; progress: number; active: boolean }>({
    x: 0.76,
    y: 0.5,
    progress: 0,
    active: false,
  });
  const hoverRef = useRef<{
    x: number;
    y: number;
    targetX: number;
    targetY: number;
    spotMix: number;
    inside: boolean;
  }>({
    x: 0.76,
    y: 0.5,
    targetX: 0.76,
    targetY: 0.5,
    spotMix: 0,
    inside: false,
  });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const resolvedLogoOpacity =
      logoOpacity !== undefined
        ? logoOpacity
        : centerPiece === 'logo3d'
          ? interactive
            ? 0.98
            : 0.62
          : 0.0;

    const ctx2d = bottomSeam ? canvas.getContext('2d') : null;
    if (bottomSeam && !ctx2d) return;

    const directRenderer = !bottomSeam
      ? createUnifiedAsciiRenderer(canvas, false, resolvedLogoOpacity > 0.005)
      : null;
    const sharedRenderer = bottomSeam ? acquireUnifiedAsciiRenderer() : null;
    const renderer = directRenderer ?? sharedRenderer;
    if (!renderer && !ctx2d) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let visible = false;
    let modalPaused = false;
    let raf = 0;
    let lastTime = performance.now();
    let lastRenderTime = -1000;
    let lastScrollY = -1;

    let docH = 900;
    let secLeft = 0;
    let secTop = 0;
    let secHeight = 900;
    let canvasW = 0;
    let canvasH = 0;
    let dpr = 1;
    let stageLeft = 0;
    let stageRight = 0;
    let stageWidth = 0;
    let stageDocTop = 0;
    let stageHeight = 0;
    let quietDocRects: CachedQuietDocRect[] = [];
    let layoutDirty = true;
    const quietRectsBuf = new Float32Array(MAX_QUIET_RECTS * 4);

    const hostSection = container.parentElement;

    const measureLayout = () => {
      layoutDirty = false;
      const sy = window.scrollY;
      const vpH = Math.max(1, window.innerHeight);
      docH = Math.max(vpH, document.documentElement.scrollHeight);

      const cRect = container.getBoundingClientRect();
      secLeft = cRect.left;
      secTop = cRect.top + sy;
      secHeight = Math.max(1, cRect.height);

      const cvRect = canvas.getBoundingClientRect();
      const nw = Math.max(1, Math.floor(cvRect.width));
      const nh = Math.max(1, Math.floor(cvRect.height));
      const nextDpr = ctx2d ? 1 : Math.min(window.devicePixelRatio || 1, 1.25);
      canvasW = nw;
      canvasH = nh;
      dpr = nextDpr;
      if (ctx2d) {
        const bw = Math.max(1, Math.round(nw * nextDpr));
        const bh = Math.max(1, Math.round(nh * nextDpr));
        if (canvas.width !== bw || canvas.height !== bh) {
          canvas.width = bw;
          canvas.height = bh;
        }
      }

      const stageEl = hostSection?.querySelector<HTMLElement>('[data-ascii-stage]') ?? null;
      if (stageEl) {
        const sr = stageEl.getBoundingClientRect();
        stageLeft = sr.left;
        stageRight = sr.right;
        stageWidth = sr.width;
        stageDocTop = sr.top + sy;
        stageHeight = sr.height;
      } else {
        stageLeft = 0;
        stageRight = 0;
        stageWidth = 0;
        stageDocTop = 0;
        stageHeight = 0;
      }

      const nodes = hostSection
        ? Array.from(hostSection.querySelectorAll<HTMLElement>('[data-ascii-quiet]'))
        : [];
      const nextQuiets: CachedQuietDocRect[] = [];
      for (let i = 0; i < nodes.length; i++) {
        const r = nodes[i].getBoundingClientRect();
        if (r.width < 2 || r.height < 2) continue;
        nextQuiets.push({
          left: r.left - 14,
          docTop: r.top + sy - 10,
          right: r.right + 14,
          docBottom: r.bottom + sy + 10,
        });
      }
      quietDocRects = nextQuiets;
    };

    let measureTimer = 0;
    const scheduleMeasure = (delay = 80) => {
      layoutDirty = true;
      if (!visible) return;
      window.clearTimeout(measureTimer);
      measureTimer = window.setTimeout(() => {
        if (!visible) return;
        measureLayout();
        syncVisibility();
      }, delay);
    };

    const draw = (now = performance.now()) => {
      if (modalPaused) {
        raf = 0;
        return;
      }
      if (canvasW < 2 || canvasH < 2) {
        measureLayout();
        if (canvasW < 2 || canvasH < 2) return;
      }

      const scrollY = window.scrollY;
      const vpW = Math.max(1, window.innerWidth);
      const vpH = Math.max(1, window.innerHeight);
      const hv = hoverRef.current;
      const pulse = pulseRef.current;

      const isHighActivity =
        lastScrollY < 0 ||
        Math.abs(scrollY - lastScrollY) > 0.5 ||
        Math.abs(hv.targetX - hv.x) > 0.002 ||
        Math.abs(hv.targetY - hv.y) > 0.002 ||
        Math.abs((hv.inside ? 1 : 0) - hv.spotMix) > 0.01 ||
        pulse.active;
      const minFrameMs = !isHighActivity ? (ctx2d ? 45 : 32) : 0;
      if (minFrameMs > 0 && now - lastRenderTime < minFrameMs) {
        if (!reduced && visible && !modalPaused && renderer) {
          raf = requestAnimationFrame(draw);
        } else {
          raf = 0;
        }
        return;
      }
      lastRenderTime = now;
      lastScrollY = scrollY;

      const dt = Math.min(0.05, Math.max(0.004, (now - lastTime) * 0.001));
      lastTime = now;

      const cTop = secTop - scrollY;
      const cBottom = cTop + secHeight;
      const cvTop = Math.min(Math.max(0, cTop), cBottom - canvasH);
      const localSpan = Math.max(1, secHeight - canvasH);
      const localProgress = Math.min(1, Math.max(0, -cTop / localSpan));

      const follow = 1 - Math.exp(-dt * 8.5);
      hv.x += (hv.targetX - hv.x) * follow;
      hv.y += (hv.targetY - hv.y) * follow;
      hv.spotMix += ((hv.inside ? 1 : 0) - hv.spotMix) * follow;

      if (pulse.active && !reduced) {
        pulse.progress += dt * 0.92;
        if (pulse.progress >= 1) {
          pulse.active = false;
          pulse.progress = 0;
        }
      }

      const p = pulse.active ? pulse.progress : 0;
      const pulseArc = pulse.active ? Math.sin(p * Math.PI) : 0;
      const elapsedSec = reduced ? 0 : (now - GLOBAL_ASCII_EPOCH) * 0.001;

      const isDesktop = vpW >= 1024;
      const isLongPage = docH > vpH * 3.0;
      let anchorXFrac = 0.5;
      let logoCenterX = vpW * 0.5;
      let logoCenterY = vpH * 0.5;
      let baseLogoSize = Math.max(260, Math.round(Math.min(vpW * 0.56, vpH * 0.78, 600)));
      let effectiveLogoOpacity = resolvedLogoOpacity;

      if (isDesktop && stageWidth >= 160) {
        const sLeft = stageLeft + 20;
        const sRight = Math.min(stageRight, vpW - 88);
        const safeW = Math.max(180, sRight - sLeft);
        const stageCenterX = sLeft + safeW * 0.5;
        anchorXFrac = stageCenterX / vpW;
        const maxHoverShift = Math.min(18, safeW * 0.04);
        const hoverOffsetX = interactive
          ? Math.max(-maxHoverShift, Math.min(maxHoverShift, (hv.x - anchorXFrac) * 24))
          : 0;
        const hoverOffsetY = interactive ? (hv.y - 0.5) * 16 : 0;
        const scrollFloatY = reduced
          ? 0
          : Math.cos(scrollY * 0.00125) * Math.min(44, vpH * 0.048);
        const maxByWidth = safeW * 0.92;
        const maxByHeight = Math.max(260, (vpH - 180) * 0.8);
        baseLogoSize = Math.max(240, Math.round(Math.min(maxByWidth, maxByHeight, 540)));

        const maxSizeCss = baseLogoSize * (1 + pulseArc * 0.14);
        const halfSafe = Math.max(140, maxSizeCss * 0.52);
        const stageTop = stageDocTop - scrollY;
        const stageBottom = stageTop + stageHeight;
        const minY = Math.max(cTop + halfSafe, stageTop + halfSafe);
        const maxY = Math.min(cBottom - halfSafe, stageBottom - halfSafe);
        const targetY = vpH * 0.5 + scrollFloatY + hoverOffsetY;

        logoCenterX = stageCenterX + hoverOffsetX;
        if (maxY >= minY) {
          logoCenterY = Math.min(maxY, Math.max(minY, targetY));
        } else {
          logoCenterY = (minY + maxY) * 0.5;
          effectiveLogoOpacity = 0;
        }
      } else {
        if (isDesktop) {
          if (isLongPage) {
            anchorXFrac = 0.5;
          } else {
            anchorXFrac = interactive ? 0.72 : bottomSeam ? 0.24 : 0.5;
          }
        }
        const hoverOffsetX = interactive ? (hv.x - anchorXFrac) * 24 : 0;
        const hoverOffsetY = interactive ? (hv.y - 0.5) * 18 : 0;
        const scrollFloatY = reduced
          ? 0
          : Math.cos(scrollY * 0.00125) * Math.min(56, vpH * 0.06);
        const faqDropY = isDesktop && !isLongPage && bottomSeam ? vpH * 0.08 : 0;
        baseLogoSize = Math.max(260, Math.round(Math.min(vpW * 0.56, vpH * 0.78, 600)));

        const maxSizeCss = baseLogoSize * (1 + pulseArc * 0.14);
        const halfSafe = Math.max(140, maxSizeCss * 0.52);
        const minY = cTop + halfSafe;
        const maxY = cBottom - halfSafe;
        const targetY = vpH * 0.5 + scrollFloatY + faqDropY + hoverOffsetY;

        logoCenterX = vpW * anchorXFrac + hoverOffsetX;
        if (maxY >= minY) {
          logoCenterY = Math.min(maxY, Math.max(minY, targetY));
        } else {
          logoCenterY = (minY + maxY) * 0.5;
          effectiveLogoOpacity = 0;
        }
      }
      const logoSizeCss = baseLogoSize * (1 + pulseArc * 0.14);

      const hoverYaw = interactive ? (hv.x - anchorXFrac) * 0.44 : 0;
      const hoverPitch = interactive ? (hv.y - 0.5) * 0.26 : 0;
      const scrollYaw = reduced ? 0 : Math.sin(scrollY * 0.0011) * 0.34;
      const scrollPitch = reduced ? 0 : Math.cos(scrollY * 0.0009) * 0.13;
      const breathYaw = reduced ? 0 : Math.sin(elapsedSec * 0.52) * 0.09;
      const breathPitch = reduced ? 0 : Math.cos(elapsedSec * 0.4) * 0.04;

      const yaw = Math.max(
        -0.56,
        Math.min(0.42, -0.16 + scrollYaw + breathYaw + pulseArc * 0.52 + hoverYaw)
      );
      const pitch = Math.max(
        -0.22,
        Math.min(0.32, 0.1 + scrollPitch + breathPitch + hoverPitch)
      );

      let qCount = 0;
      for (let i = 0; i < quietDocRects.length && qCount < MAX_QUIET_RECTS; i++) {
        const q = quietDocRects[i];
        const top = q.docTop - scrollY;
        const bottom = q.docBottom - scrollY;
        if (bottom < -48 || top > vpH + 48) continue;
        const base = qCount * 4;
        quietRectsBuf[base] = q.left;
        quietRectsBuf[base + 1] = top;
        quietRectsBuf[base + 2] = q.right;
        quietRectsBuf[base + 3] = bottom;
        qCount += 1;
      }

      if (renderer) {
        renderer.render({
          w: canvasW,
          h: canvasH,
          dpr,
          originX: secLeft,
          originY: cvTop,
          cellW: vpW >= 1024 ? 11 : 13,
          cellH: vpW >= 1024 ? 16 : 18,
          scrollY: reduced ? 0 : scrollY,
          timeSec: elapsedSec,
          logoCenterX,
          logoCenterY,
          logoSizeCss,
          logoOpacity: effectiveLogoOpacity,
          yaw,
          pitch,
          pulseArc,
          hoverX: secLeft + hv.x * canvasW,
          hoverY: cvTop + hv.y * canvasH,
          hoverMix: interactive ? hv.spotMix : 0,
          pulseOriginX: secLeft + pulse.x * canvasW,
          pulseOriginY: cvTop + pulse.y * canvasH,
          pulseProgress: interactive && pulse.active ? p : 0,
          quietRects: quietRectsBuf,
          quietCount: qCount,
        });
      }

      if (ctx2d) {
        ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx2d.globalCompositeOperation = 'source-over';
        ctx2d.globalAlpha = 1;
        ctx2d.clearRect(0, 0, canvasW, canvasH);
        if (renderer) {
          ctx2d.drawImage(renderer.canvas, 0, 0, canvasW, canvasH);
        } else {
          ctx2d.fillStyle = '#09090b';
          ctx2d.fillRect(0, 0, canvasW, canvasH);
        }

        const seamH = vpW >= 1024 ? 220 : 140;
        const seamBottomY = cBottom - cvTop;
        const seamTopY = seamBottomY - seamH;

        if (seamTopY < canvasH + 24) {
          const atlas = getSeamGlyphAtlas();
          const cellW = atlas.cellW;
          const cellH = atlas.cellH;
          const cols = Math.ceil(canvasW / cellW);
          const rows = Math.ceil(seamH / cellH);
          const baseCenter = rows * 0.44;
          const hillAmp = vpW >= 1024 ? 2.15 : 1.45;
          const waveShift = reduced ? 0 : localProgress * 1.4;
          const timeDrift = reduced ? 0 : elapsedSec * 0.42;
          const seed = 19.7;
          const cutRow = new Int16Array(cols);

          for (let c = 0; c < cols; c++) {
            const nx = c / Math.max(1, cols);
            const h1 = Math.sin(nx * Math.PI * 3.6 + waveShift + seed) * hillAmp * 0.62;
            const h2 = Math.cos(nx * Math.PI * 7.8 - waveShift * 0.55 + seed * 1.4) * hillAmp * 0.38;
            const cluster =
              (smoothNoise2d(c * 0.14 + seed, waveShift * 0.35 + seed) - 0.5) * 1.55;
            cutRow[c] = Math.round(Math.max(2, Math.min(rows - 3, baseCenter + h1 + h2 + cluster)));
          }

          ctx2d.globalCompositeOperation = 'destination-out';
          ctx2d.globalAlpha = 1;
          ctx2d.fillStyle = '#000000';
          for (let c = 0; c < cols; c++) {
            const yCut = Math.floor(seamTopY + cutRow[c] * cellH);
            if (yCut < canvasH + 40) {
              ctx2d.fillRect(
                c * cellW,
                Math.max(0, yCut),
                cellW + 1,
                canvasH - Math.max(0, yCut) + 44
              );
            }
            for (let d = -1; d >= -3; d--) {
              const r = cutRow[c] + d;
              if (r < 1) continue;
              const bf = smoothNoise2d(c * 0.16 + seed * 1.3, r * 0.95 + waveShift * 0.2 + timeDrift);
              if ((d === -1 && bf > 0.52) || (d === -2 && bf > 0.65) || (d === -3 && bf > 0.76)) {
                const wy = Math.floor(seamTopY + r * cellH);
                ctx2d.fillRect(c * cellW, wy, cellW + 0.5, cellH + 0.5);
              }
            }
          }

          ctx2d.globalCompositeOperation = 'source-over';
          const sw = cellW * atlas.dpr;
          const sh = cellH * atlas.dpr;
          const wordShift = Math.floor(waveShift * 2);

          for (let c = 0; c < cols; c++) {
            const x = c * cellW;
            for (let d = -2; d <= 3; d++) {
              const r = cutRow[c] + d;
              if (r < 1 || r >= rows - 1) continue;
              const wy = Math.floor(seamTopY + r * cellH);
              if (wy + cellH < 0 || wy > canvasH) continue;
              const bf = smoothNoise2d(c * 0.16 + seed * 1.3, r * 0.95 + waveShift * 0.2 + timeDrift);
              const gf = smoothNoise2d(c * 0.22 + seed * 2.1, r * 0.72 - waveShift * 0.18 - timeDrift * 0.7);
              const fine = hash2d(c * 1.17 + r * 3.71, 7 + seed);
              const cellRate = fine > 0.72 ? 4.2 : fine > 0.35 ? 2.1 : 1.1;
              const cellTick = reduced ? 0 : Math.floor(elapsedSec * cellRate + fine * 19) % 256;
              const ch = getRowChar(c, r, wordShift + cellTick);
              if (ch === ' ') continue;
              const idx = atlas.indexMap.get(ch);
              if (idx === undefined) continue;
              const rowIdx = ch === '/' ? 2 : 1;

              if (d >= 0) {
                const wantPill =
                  (d === 0 && bf > 0.53) ||
                  (d === 1 && bf > 0.66) ||
                  (d === 2 && bf > 0.77);
                if (wantPill) {
                  ctx2d.globalAlpha = 1;
                  ctx2d.fillStyle = '#121215';
                  ctx2d.fillRect(x, wy, cellW + 0.5, cellH + 0.5);
                  ctx2d.globalAlpha = 0.78;
                  ctx2d.drawImage(atlas.canvas, idx * sw, rowIdx * sh, sw, sh, x, wy, cellW, cellH);
                } else if (gf > 0.48 + d * 0.08 && fine > 0.28) {
                  ctx2d.globalAlpha = Math.max(0.24, 0.72 - d * 0.15);
                  ctx2d.drawImage(atlas.canvas, idx * sw, rowIdx * sh, sw, sh, x, wy, cellW, cellH);
                }
              } else {
                const punched = (d === -1 && bf > 0.52) || (d === -2 && bf > 0.65);
                if (punched) {
                  ctx2d.globalAlpha = 0.72;
                  ctx2d.drawImage(atlas.canvas, idx * sw, rowIdx * sh, sw, sh, x, wy, cellW, cellH);
                }
              }
            }
          }
          ctx2d.globalAlpha = 1;
        }
      }

      if (!reduced && visible && !modalPaused && renderer) {
        raf = requestAnimationFrame(draw);
      } else {
        raf = 0;
      }
    };

    const schedule = () => {
      if (raf || modalPaused) return;
      lastTime = performance.now();
      raf = requestAnimationFrame((now) => {
        raf = 0;
        draw(now);
      });
    };

    const syncVisibility = () => {
      if (canvasW < 2) return;
      const sy = window.scrollY;
      const vh = window.innerHeight || 900;
      const cTop = secTop - sy;
      const cBottom = cTop + secHeight;
      const nowVis = cBottom > -320 && cTop < vh + 320;
      if (nowVis !== visible) {
        visible = nowVis;
        if (!visible && raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      }
      if (visible) schedule();
    };

    const io = new IntersectionObserver(
      (entries) => {
        const latest = entries[entries.length - 1];
        visible = latest?.isIntersecting ?? false;
        if (visible) {
          if (layoutDirty || canvasW < 2) measureLayout();
          schedule();
        } else if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { rootMargin: '480px 0px' }
    );
    io.observe(container);

    const warmupTimer = window.setTimeout(() => {
      if (!visible && renderer && window.innerWidth >= 1024) {
        renderer.warmup();
      }
    }, 2400);
    const settleTimer = window.setTimeout(() => {
      if (visible) {
        measureLayout();
        syncVisibility();
      }
    }, 1200);

    const mo =
      hostSection && typeof MutationObserver !== 'undefined'
        ? new MutationObserver(() => scheduleMeasure(60))
        : null;
    if (hostSection && mo) {
      mo.observe(hostSection, { childList: true, subtree: true });
    }

    const onScroll = () => {
      syncVisibility();
    };
    const onResize = () => {
      scheduleMeasure(100);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (modalPaused || !interactive || !visible || e.pointerType !== 'mouse' || canvasW < 2 || canvasH < 2) return;
      const sy = window.scrollY;
      const cTop = secTop - sy;
      const cBottom = cTop + secHeight;
      const cvTop = Math.min(Math.max(0, cTop), cBottom - canvasH);
      const inside =
        e.clientX >= secLeft &&
        e.clientX <= secLeft + canvasW &&
        e.clientY >= cvTop &&
        e.clientY <= cvTop + canvasH;

      const targetEl = e.target instanceof HTMLElement ? e.target : null;
      const overInteractiveUi = Boolean(
        targetEl?.closest('header, nav, [role="dialog"], input, select, textarea')
      );

      if (inside) {
        hoverRef.current.targetX = (e.clientX - secLeft) / canvasW;
        hoverRef.current.targetY = (e.clientY - cvTop) / canvasH;
        hoverRef.current.inside = !overInteractiveUi;
      } else {
        hoverRef.current.targetX = 0.76;
        hoverRef.current.targetY = 0.5;
        hoverRef.current.inside = false;
      }
      schedule();
    };

    const onSectionClick = (e: MouseEvent) => {
      if (modalPaused || !interactive || reduced || !visible || canvasW < 2 || canvasH < 2) return;
      const targetEl = e.target instanceof HTMLElement ? e.target : null;
      if (targetEl?.closest('a, button, input, select, textarea')) return;
      const sy = window.scrollY;
      const cTop = secTop - sy;
      const cBottom = cTop + secHeight;
      const cvTop = Math.min(Math.max(0, cTop), cBottom - canvasH);
      if (
        e.clientX >= secLeft &&
        e.clientX <= secLeft + canvasW &&
        e.clientY >= cvTop &&
        e.clientY <= cvTop + canvasH
      ) {
        pulseRef.current = {
          x: (e.clientX - secLeft) / canvasW,
          y: (e.clientY - cvTop) / canvasH,
          progress: 0.02,
          active: true,
        };
        schedule();
      }
    };

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => scheduleMeasure(80))
        : null;
    ro?.observe(container);
    if (document.body) ro?.observe(document.body);

    const onBackdropPause = (e: Event) => {
      const nextPaused = Boolean((e as CustomEvent<boolean>).detail);
      if (nextPaused === modalPaused) return;
      modalPaused = nextPaused;
      if (modalPaused) {
        if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      } else if (visible) {
        lastTime = performance.now();
        schedule();
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('jule:backdrop-pause', onBackdropPause);
    if (interactive) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerdown', onSectionClick, { passive: true });
    }

    return () => {
      window.clearTimeout(warmupTimer);
      window.clearTimeout(settleTimer);
      window.clearTimeout(measureTimer);
      io.disconnect();
      ro?.disconnect();
      mo?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('jule:backdrop-pause', onBackdropPause);
      if (interactive) {
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerdown', onSectionClick);
      }
      if (raf) cancelAnimationFrame(raf);
      if (directRenderer) directRenderer.destroy();
      if (sharedRenderer) releaseUnifiedAsciiRenderer();
    };
  }, [interactive, centerPiece, bottomSeam, logoOpacity]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 overflow-clip ${
        bottomSeam ? 'bg-transparent' : 'bg-[#09090b]'
      }`}
    >
      <div className="sticky top-0 h-[min(100%,100svh)] w-full overflow-hidden">
        <canvas ref={canvasRef} className="block h-full w-full will-change-transform" />
      </div>
    </div>
  );
}

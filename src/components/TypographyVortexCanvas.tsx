'use client';

import { useEffect, useRef, useState, type MutableRefObject } from 'react';
import type { Locale } from '@/lib/i18n-types';

const PHRASE = 'ZULFAN NURRAHMAN · JULESKUY · ';
const ATLAS_CHARS = Array.from(new Set([' ', '.', ...PHRASE.split('')]));
const DOT_INDEX = ATLAS_CHARS.indexOf('.');
const SPACE_INDEX = ATLAS_CHARS.indexOf(' ');
const ATLAS_COLS = 8;
const ATLAS_ROWS = Math.ceil(ATLAS_CHARS.length / ATLAS_COLS);
const RING_COUNT = 22;
const MAX_RIPPLES = 8;

type HoldPhase = 'idle' | 'holding' | 'charged';

function hash1d(n: number): number {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

function buildGlyphAtlasCanvas(): HTMLCanvasElement {
  const cell = 64;
  const canvas = document.createElement('canvas');
  canvas.width = ATLAS_COLS * cell;
  canvas.height = ATLAS_ROWS * cell;
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return canvas;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#f4f4f7';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '500 50px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';

  for (let i = 0; i < ATLAS_CHARS.length; i++) {
    const ch = ATLAS_CHARS[i];
    const cx = (i % ATLAS_COLS + 0.5) * cell;
    const cy = (Math.floor(i / ATLAS_COLS) + 0.52) * cell;
    if (ch === ' ') continue;
    if (ch === '.') {
      ctx.beginPath();
      ctx.arc(cx, cy, 8.5, 0, Math.PI * 2);
      ctx.fill();
      continue;
    }
    ctx.fillText(ch, cx, cy);
  }
  return canvas;
}

const BG_VERT = `#version 300 es
precision highp float;
const vec2 POS[6] = vec2[6](
  vec2(-1.0, -1.0), vec2(1.0, -1.0), vec2(-1.0, 1.0),
  vec2(-1.0, 1.0), vec2(1.0, -1.0), vec2(1.0, 1.0)
);
void main() {
  gl_Position = vec4(POS[gl_VertexID], 0.0, 1.0);
}
`;

const BG_FRAG = `#version 300 es
precision highp float;
uniform vec2 uViewport;
uniform vec2 uCenterPx;
uniform float uHoleRadiusPx;
uniform int uMode;
out vec4 outColor;

void main() {
  vec2 px = vec2(gl_FragCoord.x, uViewport.y - gl_FragCoord.y);
  float dist = length(px - uCenterPx);
  vec3 obsidian = vec3(17.0 / 255.0, 17.0 / 255.0, 22.0 / 255.0);
  vec3 cream = vec3(244.0 / 255.0, 244.0 / 255.0, 247.0 / 255.0);

  if (uHoleRadiusPx <= 0.5) {
    outColor = vec4(obsidian, 1.0);
    return;
  }

  float edge = smoothstep(uHoleRadiusPx - 1.5, uHoleRadiusPx + 1.5, dist);
  if (uMode == 0) {
    outColor = vec4(obsidian * edge, edge);
  } else {
    vec3 col = mix(cream, obsidian, edge);
    outColor = vec4(col, 1.0);
  }
}
`;

const GLYPH_VERT = `#version 300 es
precision highp float;

in vec2 aCorner;
in vec2 aUv;

in float aRadius;
in float aTheta0;
in float aSpeed;
in float aSize;
in float aCharIdx;
in float aRingIdx;
in float aIdleMask;

uniform vec2 uViewport;
uniform vec2 uCenterPx;
uniform float uScalePx;
uniform float uTime;
uniform float uSpinTime;
uniform float uTwist;
uniform vec2 uAtlasGrid;
uniform float uDotIndex;
uniform float uSpaceIndex;
uniform vec2 uMouse;
uniform float uMouseInfluence;
uniform float uMouseRadius;
uniform float uHoleRadiusDesign;
uniform float uRingCharge[${RING_COUNT}];
uniform float uRingGather[${RING_COUNT}];
uniform float uRippleStarts[${MAX_RIPPLES}];
uniform float uRippleStrengths[${MAX_RIPPLES}];

out vec2 vAtlasUv;
out float vAlpha;
out float vDistFromCenter;

const float RIPPLE_DURATION = 1.85;
const float RIPPLE_MAX_R = 2.45;
const float RIPPLE_WIDTH = 0.72;
const float RIPPLE_RADIAL_PUSH = 0.055;
const float RIPPLE_SCALE_BOOST = 0.42;
const float HOLD_GATHER_SCALE = 0.115;
const float HOLD_SHAKE_AMP = 0.0045;
const float HOLD_SHAKE_FRAC = 0.22;
const float HOLD_GLITCH_RATE = 9.0;
const float HOLD_GLITCH_FRAC = 0.16;

void main() {
  int rIdx = clamp(int(aRingIdx + 0.5), 0, ${RING_COUNT - 1});

  float rippleInf = 0.0;
  for (int i = 0; i < ${MAX_RIPPLES}; i++) {
    float start = uRippleStarts[i];
    if (start < 0.0) continue;
    float elapsed = uTime - start;
    if (elapsed < 0.0 || elapsed >= RIPPLE_DURATION) continue;
    float p = elapsed / RIPPLE_DURATION;
    float waveR = smoothstep(0.0, 1.0, p) * RIPPLE_MAX_R;
    float bell = 1.0 - smoothstep(0.0, RIPPLE_WIDTH * 0.5, abs(aRadius - waveR));
    float lifeFade = smoothstep(0.0, 0.18, p) * (1.0 - smoothstep(0.75, 1.0, p));
    rippleInf = max(rippleInf, bell * lifeFade * uRippleStrengths[i]);
  }

  float charge = uRingCharge[rIdx];
  float gather = uRingGather[rIdx];

  float effectiveR = aRadius * (1.0 - gather * HOLD_GATHER_SCALE) + rippleInf * RIPPLE_RADIAL_PUSH;
  float dir = mod(aRingIdx, 2.0) < 0.5 ? 1.0 : -1.0;
  float theta = aTheta0 + uSpinTime * aSpeed + uTwist * dir;

  float c = cos(theta);
  float s = sin(theta);
  vec2 ringPos = vec2(c, s) * effectiveR;

  float seed = aTheta0 * 7.13 + aRadius * 19.37 + aRingIdx * 3.11;
  float rand01 = fract(sin(seed * 12.9898) * 43758.5453);

  float mouseDist = length(ringPos - uMouse);
  float hoverInf = (1.0 - smoothstep(0.0, uMouseRadius, mouseDist)) * uMouseInfluence;

  float holeReach = 0.0;
  if (uHoleRadiusDesign > 0.002) {
    holeReach = 1.0 - smoothstep(uHoleRadiusDesign, uHoleRadiusDesign * 1.42 + 0.02, effectiveR);
  }

  float dissolveStrength = max(max(hoverInf * 2.4, rippleInf * 1.35), max(holeReach, aIdleMask));
  float isDot = step(rand01, dissolveStrength);

  float glitchTick = floor(uTime * HOLD_GLITCH_RATE);
  float glitchRand = fract(sin(seed * 91.7 + glitchTick * 7.31) * 43758.5453);
  isDot = max(isDot, step(glitchRand, charge * HOLD_GLITCH_FRAC));

  bool isSpace = abs(aCharIdx - uSpaceIndex) < 0.5;
  float finalCharIdx = isSpace ? uDotIndex : mix(aCharIdx, uDotIndex, isDot);

  vec2 shake = vec2(0.0);
  if (charge > 0.01 && rand01 < HOLD_SHAKE_FRAC) {
    float jitterA = fract(sin(seed * 41.3 + uTime * 37.0) * 43758.5453) * 6.28318;
    shake = vec2(cos(jitterA), sin(jitterA)) * (HOLD_SHAKE_AMP * charge);
  }

  float dotPx = clamp(aSize * 0.24, 3.0, 4.8);
  float basePx = isSpace ? dotPx * 0.9 : mix(aSize, dotPx, isDot);
  float sizePx = basePx * (uScalePx / 420.0) * (1.0 + rippleInf * RIPPLE_SCALE_BOOST);

  vec2 inward = vec2(-c, -s);
  vec2 tangent = vec2(s, -c);
  vec2 localPx = tangent * (aCorner.x * sizePx) + inward * (aCorner.y * sizePx);
  vec2 worldPx = uCenterPx + (ringPos + shake) * uScalePx + localPx;

  vec2 ndc = vec2(
    (worldPx.x / uViewport.x) * 2.0 - 1.0,
    1.0 - (worldPx.y / uViewport.y) * 2.0
  );
  gl_Position = vec4(ndc, 0.0, 1.0);

  float col = mod(finalCharIdx, uAtlasGrid.x);
  float row = floor(finalCharIdx / uAtlasGrid.x);
  vec2 cellUv = vec2(aUv.x, 1.0 - aUv.y);
  vAtlasUv = (vec2(col, row) + cellUv) / uAtlasGrid;

  float innerFade = smoothstep(0.05, 0.24, effectiveR);
  float baseAlpha = mix(0.45, 0.94, innerFade);
  float dotAlpha = isSpace ? 0.22 : mix(0.28, 0.44, hoverInf);
  float alpha = isSpace ? dotAlpha : mix(baseAlpha, dotAlpha, isDot);

  if (uHoleRadiusDesign > 0.002) {
    alpha *= smoothstep(uHoleRadiusDesign, uHoleRadiusDesign + 0.035, effectiveR);
  }

  vAlpha = alpha;
  vDistFromCenter = length(worldPx - uCenterPx);
}
`;

const GLYPH_FRAG = `#version 300 es
precision highp float;
uniform sampler2D uAtlas;
uniform float uHoleRadiusPx;
in vec2 vAtlasUv;
in float vAlpha;
in float vDistFromCenter;
out vec4 outColor;

void main() {
  if (uHoleRadiusPx > 0.5 && vDistFromCenter < uHoleRadiusPx) discard;
  vec4 tex = texture(uAtlas, vAtlasUv);
  float a = tex.a * vAlpha;
  if (a < 0.01) discard;
  outColor = vec4(tex.rgb * a, a);
}
`;

function compileShader(gl: WebGL2RenderingContext, type: number, src: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function linkProgram(
  gl: WebGL2RenderingContext,
  vertSrc: string,
  fragSrc: string
): WebGLProgram | null {
  const v = compileShader(gl, gl.VERTEX_SHADER, vertSrc);
  const f = compileShader(gl, gl.FRAGMENT_SHADER, fragSrc);
  if (!v || !f) return null;
  const prog = gl.createProgram();
  if (!prog) return null;
  gl.attachShader(prog, v);
  gl.attachShader(prog, f);
  gl.linkProgram(prog);
  gl.deleteShader(v);
  gl.deleteShader(f);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog);
    return null;
  }
  return prog;
}

function buildRingInstances(): { data: Float32Array; count: number } {
  const stride = 7;
  const rows: number[] = [];

  for (let r = 0; r < RING_COUNT; r++) {
    const t = r / (RING_COUNT - 1);
    const radius = 0.1 + Math.pow(t, 1.38) * 2.25;
    const size = 9.5 + Math.pow(t, 1.08) * 24.5;
    const circumferenceAt420 = 2 * Math.PI * radius * 420;
    const slotStep = size * 0.72;
    const rawSlots = Math.max(18, Math.round(circumferenceAt420 / Math.max(8, slotStep)));
    const phraseLen = PHRASE.length;
    const loops = Math.max(1, Math.round(rawSlots / phraseLen));
    const slots = loops * phraseLen;

    const dir = r % 2 === 0 ? -1 : 1;
    const speed = (0.042 + (1 - t) * 0.055) * dir;
    const phaseOffset = hash1d(r * 17.3) * Math.PI * 2;

    for (let s = 0; s < slots; s++) {
      const theta0 = phaseOffset - (s / slots) * Math.PI * 2;
      const ch = PHRASE[s % phraseLen];
      const charIdx = ATLAS_CHARS.indexOf(ch);
      const arcWave =
        Math.sin(theta0 * 2.0 + r * 1.25) * 0.52 +
        Math.cos(theta0 * 3.0 - r * 0.85) * 0.48;
      const idleMask = arcWave < -0.18 ? Math.min(0.88, (-arcWave - 0.18) * 1.15) : 0.0;

      rows.push(radius, theta0, speed, size, charIdx >= 0 ? charIdx : SPACE_INDEX, r, idleMask);
    }
  }

  return { data: new Float32Array(rows), count: rows.length / stride };
}

export function TypographyVortexCanvas({
  mode,
  locale,
  takeoverRef,
  diveRef,
  eyeProgressRef,
  interactive = false,
}: {
  mode: 'hero' | 'footer';
  locale: Locale;
  takeoverRef?: MutableRefObject<number>;
  diveRef?: MutableRefObject<number>;
  eyeProgressRef?: MutableRefObject<number>;
  interactive?: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [holdPhase, setHoldPhase] = useState<HoldPhase>('idle');

  const pointerRef = useRef({
    pxX: 0,
    pxY: 0,
    inside: false,
    down: false,
    holdStart: 0,
    hasMoved: false,
  });

  const triggerReleaseRippleRef = useRef<((strength: number) => void) | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl2', {
      alpha: true,
      antialias: true,
      premultipliedAlpha: true,
      powerPreference: 'high-performance',
    });
    if (!gl) return;

    const bgProg = linkProgram(gl, BG_VERT, BG_FRAG);
    const glyphProg = linkProgram(gl, GLYPH_VERT, GLYPH_FRAG);
    if (!bgProg || !glyphProg) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const atlasCanvas = buildGlyphAtlasCanvas();
    const atlasTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, atlasTex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlasCanvas);
    gl.generateMipmap(gl.TEXTURE_2D);

    const bgVao = gl.createVertexArray();
    const glyphVao = gl.createVertexArray();
    gl.bindVertexArray(glyphVao);

    const quadData = new Float32Array([
      -0.5, -0.5, 0, 0,
       0.5, -0.5, 1, 0,
      -0.5,  0.5, 0, 1,
      -0.5,  0.5, 0, 1,
       0.5, -0.5, 1, 0,
       0.5,  0.5, 1, 1,
    ]);
    const quadBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(gl.ARRAY_BUFFER, quadData, gl.STATIC_DRAW);

    const locCorner = gl.getAttribLocation(glyphProg, 'aCorner');
    const locUv = gl.getAttribLocation(glyphProg, 'aUv');
    gl.enableVertexAttribArray(locCorner);
    gl.vertexAttribPointer(locCorner, 2, gl.FLOAT, false, 16, 0);
    gl.enableVertexAttribArray(locUv);
    gl.vertexAttribPointer(locUv, 2, gl.FLOAT, false, 16, 8);

    const instances = buildRingInstances();
    const instBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, instBuf);
    gl.bufferData(gl.ARRAY_BUFFER, instances.data, gl.STATIC_DRAW);

    const instStride = 7 * 4;
    const instAttribs = [
      'aRadius',
      'aTheta0',
      'aSpeed',
      'aSize',
      'aCharIdx',
      'aRingIdx',
      'aIdleMask',
    ];
    instAttribs.forEach((name, idx) => {
      const loc = gl.getAttribLocation(glyphProg, name);
      if (loc >= 0) {
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 1, gl.FLOAT, false, instStride, idx * 4);
        gl.vertexAttribDivisor(loc, 1);
      }
    });
    gl.bindVertexArray(null);

    const bgU = {
      viewport: gl.getUniformLocation(bgProg, 'uViewport'),
      centerPx: gl.getUniformLocation(bgProg, 'uCenterPx'),
      holeRadiusPx: gl.getUniformLocation(bgProg, 'uHoleRadiusPx'),
      mode: gl.getUniformLocation(bgProg, 'uMode'),
    };
    const gU = {
      viewport: gl.getUniformLocation(glyphProg, 'uViewport'),
      centerPx: gl.getUniformLocation(glyphProg, 'uCenterPx'),
      scalePx: gl.getUniformLocation(glyphProg, 'uScalePx'),
      time: gl.getUniformLocation(glyphProg, 'uTime'),
      spinTime: gl.getUniformLocation(glyphProg, 'uSpinTime'),
      twist: gl.getUniformLocation(glyphProg, 'uTwist'),
      atlasGrid: gl.getUniformLocation(glyphProg, 'uAtlasGrid'),
      dotIndex: gl.getUniformLocation(glyphProg, 'uDotIndex'),
      spaceIndex: gl.getUniformLocation(glyphProg, 'uSpaceIndex'),
      mouse: gl.getUniformLocation(glyphProg, 'uMouse'),
      mouseInfluence: gl.getUniformLocation(glyphProg, 'uMouseInfluence'),
      mouseRadius: gl.getUniformLocation(glyphProg, 'uMouseRadius'),
      holeRadiusDesign: gl.getUniformLocation(glyphProg, 'uHoleRadiusDesign'),
      holeRadiusPx: gl.getUniformLocation(glyphProg, 'uHoleRadiusPx'),
      ringCharge: gl.getUniformLocation(glyphProg, 'uRingCharge[0]'),
      ringGather: gl.getUniformLocation(glyphProg, 'uRingGather[0]'),
      rippleStarts: gl.getUniformLocation(glyphProg, 'uRippleStarts[0]'),
      rippleStrengths: gl.getUniformLocation(glyphProg, 'uRippleStrengths[0]'),
      atlas: gl.getUniformLocation(glyphProg, 'uAtlas'),
    };

    let raf = 0;
    let idleWakeTimer = 0;
    let visible = mode === 'hero';
    let lastNow = performance.now();
    let simTime = 0;
    let spinTime = 0;
    let viewW = 1;
    let viewH = 1;
    let viewDpr = 1;

    let mouseInfluence = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;

    const ringCharge = new Float32Array(RING_COUNT);
    const ringGather = new Float32Array(RING_COUNT);
    const rippleStarts = new Float32Array(MAX_RIPPLES).fill(-1);
    const rippleStrengths = new Float32Array(MAX_RIPPLES).fill(1);
    let nextRippleSlot = 0;
    let lastPhase: HoldPhase = 'idle';

    triggerReleaseRippleRef.current = (strength: number) => {
      rippleStarts[nextRippleSlot] = simTime;
      rippleStrengths[nextRippleSlot] = strength;
      nextRippleSlot = (nextRippleSlot + 1) % MAX_RIPPLES;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      viewW = Math.max(1, Math.floor(rect.width));
      viewH = Math.max(1, Math.floor(rect.height));
      viewDpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(viewW * viewDpr));
      canvas.height = Math.max(1, Math.floor(viewH * viewDpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const renderFrame = (now: number, forceOneShot = false) => {
      raf = 0;
      if (!visible && !reduced && !forceOneShot) return;

      const dt = Math.min(0.05, Math.max(0.004, (now - lastNow) * 0.001));
      lastNow = now;

      const takeover = takeoverRef ? takeoverRef.current : 0;
      const dive = diveRef ? diveRef.current : 0;
      const eyeP = eyeProgressRef ? eyeProgressRef.current : 0;

      if (mode === 'hero' && dive >= 0.995 && !reduced) {
        idleWakeTimer = window.setTimeout(() => {
          if (visible && !raf) {
            lastNow = performance.now();
            raf = requestAnimationFrame(renderFrame);
          }
        }, 160);
        return;
      }

      const ptr = pointerRef.current;
      const isHolding = interactive && ptr.down && !reduced;
      const holdElapsed = isHolding ? Math.max(0, (now - ptr.holdStart) * 0.001) : 0;

      if (interactive) {
        const nextPhase: HoldPhase = !isHolding
          ? 'idle'
          : holdElapsed >= 0.85
            ? 'charged'
            : 'holding';
        if (nextPhase !== lastPhase) {
          lastPhase = nextPhase;
          setHoldPhase(nextPhase);
        }
      }

      let avgCharge = 0;
      for (let i = 0; i < RING_COUNT; i++) {
        const ringDelay = (i / RING_COUNT) * 0.35;
        const targetCharge = isHolding && holdElapsed > ringDelay * 0.4 ? 1 : 0;
        const targetGather = isHolding ? Math.min(1, Math.max(0, (holdElapsed - ringDelay) / 0.95)) : 0;
        ringCharge[i] += (targetCharge - ringCharge[i]) * Math.min(1, dt * (isHolding ? 7.5 : 4.2));
        ringGather[i] += (targetGather - ringGather[i]) * Math.min(1, dt * (isHolding ? 2.6 : 5.2));
        avgCharge += ringCharge[i];
      }
      avgCharge /= RING_COUNT;

      const spinRate = reduced
        ? 0
        : (1 - avgCharge * 0.88) *
          (1 + (mode === 'hero' ? takeover * 0.65 + dive * 2.1 : (1 - eyeP) * 0.65));

      simTime += reduced ? 0 : dt;
      spinTime += dt * spinRate;

      const isDesktop = viewW >= 1024;
      const centerX =
        mode === 'hero'
          ? isDesktop
            ? viewW * (0.75 - takeover * 0.25)
            : viewW * 0.5
          : viewW * 0.5;
      const centerY = viewH * 0.5;

      const footerS = 1 - Math.pow(1 - eyeP, 2);
      const zoomScale =
        mode === 'hero'
          ? 1 + takeover * 0.24 + dive * dive * 2.85
          : Math.pow(2.35, 1 - footerS);
      const twist =
        mode === 'hero' ? takeover * 0.48 + dive * 0.85 : 0.9 * (1 - footerS);

      const scalePx = Math.min(viewW, viewH) * 0.48 * zoomScale;
      const diag = Math.hypot(viewW, viewH);

      let holeRadiusPx = 0;
      if (mode === 'hero') {
        if (dive > 0.005) {
          const eased = dive * dive * (3 - 2 * dive);
          holeRadiusPx = eased * diag * 0.62;
        }
      } else {
        const maxEyeR = Math.min(236, viewW * 0.44);
        const local = Math.min(1, Math.max(0, (eyeP - 0.35) / 0.65));
        const eased =
          local < 0.5 ? 4 * local * local * local : 1 - Math.pow(-2 * local + 2, 3) / 2;
        holeRadiusPx = maxEyeR * eased;
      }

      const targetInf = interactive && ptr.inside && dive < 0.05 ? 1 : 0;
      mouseInfluence += (targetInf - mouseInfluence) * Math.min(1, dt * (targetInf ? 10 : 4.5));
      if (ptr.hasMoved) {
        const targetMx = (ptr.pxX - centerX) / Math.max(1, scalePx);
        const targetMy = (ptr.pxY - centerY) / Math.max(1, scalePx);
        const follow = Math.min(1, dt * 16);
        smoothMouseX += (targetMx - smoothMouseX) * follow;
        smoothMouseY += (targetMy - smoothMouseY) * follow;
      }

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.disable(gl.BLEND);
      gl.useProgram(bgProg);
      gl.bindVertexArray(bgVao);
      gl.uniform2f(bgU.viewport, canvas.width, canvas.height);
      gl.uniform2f(bgU.centerPx, centerX * viewDpr, centerY * viewDpr);
      gl.uniform1f(bgU.holeRadiusPx, holeRadiusPx * viewDpr);
      gl.uniform1i(bgU.mode, mode === 'footer' ? 1 : 0);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(glyphProg);
      gl.bindVertexArray(glyphVao);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, atlasTex);

      gl.uniform1i(gU.atlas, 0);
      gl.uniform2f(gU.viewport, canvas.width, canvas.height);
      gl.uniform2f(gU.centerPx, centerX * viewDpr, centerY * viewDpr);
      gl.uniform1f(gU.scalePx, scalePx * viewDpr);
      gl.uniform1f(gU.time, simTime);
      gl.uniform1f(gU.spinTime, spinTime);
      gl.uniform1f(gU.twist, twist);
      gl.uniform2f(gU.atlasGrid, ATLAS_COLS, ATLAS_ROWS);
      gl.uniform1f(gU.dotIndex, DOT_INDEX);
      gl.uniform1f(gU.spaceIndex, SPACE_INDEX);
      gl.uniform2f(gU.mouse, smoothMouseX, smoothMouseY);
      gl.uniform1f(gU.mouseInfluence, mouseInfluence);
      gl.uniform1f(gU.mouseRadius, 0.42);
      gl.uniform1f(gU.holeRadiusDesign, holeRadiusPx / Math.max(1, scalePx));
      gl.uniform1f(gU.holeRadiusPx, holeRadiusPx * viewDpr);
      gl.uniform1fv(gU.ringCharge, ringCharge);
      gl.uniform1fv(gU.ringGather, ringGather);
      gl.uniform1fv(gU.rippleStarts, rippleStarts);
      gl.uniform1fv(gU.rippleStrengths, rippleStrengths);

      gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, instances.count);
      gl.bindVertexArray(null);

      if (!reduced && visible) {
        raf = requestAnimationFrame(renderFrame);
      }
    };

    const startLoop = () => {
      if (reduced) {
        renderFrame(performance.now());
        return;
      }
      if (!raf) {
        window.clearTimeout(idleWakeTimer);
        lastNow = performance.now();
        raf = requestAnimationFrame(renderFrame);
      }
    };

    const stopLoop = () => {
      window.clearTimeout(idleWakeTimer);
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    resize();

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;
        if (visible) startLoop();
        else stopLoop();
      },
      { rootMargin: '160px 0px' }
    );
    io.observe(canvas);

    const onResize = () => {
      resize();
      if (visible) startLoop();
      else renderFrame(performance.now(), true);
    };
    const onGlobalPointerUp = () => {
      const ptr = pointerRef.current;
      if (!ptr.down) return;
      const heldSec = Math.max(0, (performance.now() - ptr.holdStart) * 0.001);
      ptr.down = false;
      const strength = Math.min(1.25, 0.55 + heldSec * 0.85);
      triggerReleaseRippleRef.current?.(strength);
    };

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('pointerup', onGlobalPointerUp, { passive: true });
    window.addEventListener('pointercancel', onGlobalPointerUp, { passive: true });

    if (visible) {
      startLoop();
    } else {
      renderFrame(performance.now(), true);
    }

    return () => {
      io.disconnect();
      stopLoop();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointerup', onGlobalPointerUp);
      window.removeEventListener('pointercancel', onGlobalPointerUp);
      gl.deleteTexture(atlasTex);
      gl.deleteBuffer(quadBuf);
      gl.deleteBuffer(instBuf);
      gl.deleteVertexArray(bgVao);
      gl.deleteVertexArray(glyphVao);
      gl.deleteProgram(bgProg);
      gl.deleteProgram(glyphProg);
    };
  }, [mode, interactive, takeoverRef, diveRef, eyeProgressRef]);

  const moveHintToPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const lx = e.clientX - rect.left;
    const ly = e.clientY - rect.top;
    pointerRef.current.pxX = lx;
    pointerRef.current.pxY = ly;
    pointerRef.current.hasMoved = true;
    if (hintRef.current) {
      hintRef.current.style.transform = `translate3d(${(lx + 14).toFixed(1)}px, ${(ly - 12).toFixed(1)}px, 0px)`;
    }
  };

  const badgeLabel =
    holdPhase === 'charged'
      ? locale === 'id'
        ? 'Lepaskan'
        : 'Release'
      : holdPhase === 'holding'
        ? locale === 'id'
          ? 'Tahan terus'
          : 'Keep holding'
        : locale === 'id'
          ? 'Klik & tahan'
          : 'Click & hold';

  return (
    <div
      ref={wrapRef}
      className={`relative h-full w-full overflow-hidden select-none ${
        interactive ? 'cursor-pointer' : 'pointer-events-none'
      }`}
      onPointerEnter={
        interactive
          ? (e) => {
              if (e.pointerType !== 'mouse') return;
              moveHintToPointer(e);
              pointerRef.current.inside = true;
              setHovered(true);
            }
          : undefined
      }
      onPointerLeave={
        interactive
          ? () => {
              pointerRef.current.inside = false;
              setHovered(false);
            }
          : undefined
      }
      onPointerMove={
        interactive
          ? (e) => {
              if (e.pointerType !== 'mouse') return;
              moveHintToPointer(e);
              pointerRef.current.inside = true;
            }
          : undefined
      }
      onPointerDown={
        interactive
          ? (e) => {
              if (e.button !== 0) return;
              moveHintToPointer(e);
              pointerRef.current.inside = true;
              pointerRef.current.down = true;
              pointerRef.current.holdStart = performance.now();
            }
          : undefined
      }
    >
      {interactive ? (
        <div
          ref={hintRef}
          aria-hidden="true"
          className={`pointer-events-none absolute top-0 left-0 z-20 bg-white px-[7px] py-[2px] font-mono text-[11px] font-medium tracking-wide text-[#111116] uppercase shadow-sm transition-opacity duration-150 will-change-transform ${
            hovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {badgeLabel}
        </div>
      ) : null}
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />
    </div>
  );
}

export function HeroInteractiveCanvas({
  locale,
  takeoverRef,
}: {
  locale: Locale;
  takeoverRef?: MutableRefObject<number>;
}) {
  return (
    <TypographyVortexCanvas
      mode="hero"
      locale={locale}
      takeoverRef={takeoverRef}
      interactive
    />
  );
}

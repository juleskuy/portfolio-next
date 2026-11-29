'use client';

import { useEffect, useRef } from 'react';

function hash2d(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

const CODE_WALL_STREAM =
  'ZULFAN NURRAHMAN · JULESKUY · NEXT.JS 16 EDGE · TYPESCRIPT · LARAVEL + VUE CMS · BANDUNG ENGINEER · ';
const CODE_WALL_GLITCH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*+/:';
const SCULPT_CHARS = Array.from(
  new Set((CODE_WALL_STREAM + CODE_WALL_GLITCH).split('').filter((c) => c !== ' '))
);

interface AsciiLogo3DRenderer {
  canvas: HTMLCanvasElement;
  resize: (sizePx: number) => void;
  render: (timeSec: number, yaw: number, pitch: number, pulse: number) => void;
  destroy: () => void;
}

const ASCII_LOGO_VERT = `#version 300 es
precision highp float;
const vec2 P[6] = vec2[6](
  vec2(-1.0, -1.0), vec2(1.0, -1.0), vec2(-1.0, 1.0),
  vec2(-1.0, 1.0), vec2(1.0, -1.0), vec2(1.0, 1.0)
);
void main() { gl_Position = vec4(P[gl_VertexID], 0.0, 1.0); }
`;

const ASCII_LOGO_FRAG = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform float uYaw;
uniform float uPitch;
uniform float uPulse;
uniform sampler2D uAtlas;
uniform float uCharCount;
uniform float uDpr;
out vec4 fragColor;

float hash2d(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

vec2 svg2d(float x, float y) {
  return vec2((x - 11.7) * 0.068, (12.0 - y) * 0.068);
}

float sdQuad(vec2 p, vec2 v0, vec2 v1, vec2 v2, vec2 v3) {
  vec2 v[4];
  v[0] = v0; v[1] = v1; v[2] = v2; v[3] = v3;
  float d = dot(p - v[0], p - v[0]);
  float s = 1.0;
  for (int i = 0, j = 3; i < 4; j = i, i++) {
    vec2 e = v[j] - v[i];
    vec2 w = p - v[i];
    vec2 b = w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0);
    d = min(d, dot(b, b));
    bvec3 cond = bvec3(p.y >= v[i].y, p.y < v[j].y, e.x * w.y > e.y * w.x);
    if (all(cond) || all(not(cond))) s *= -1.0;
  }
  return s * sqrt(d);
}

float sdSlantedBlade2D(vec2 p, float xTopLeft, float yTopSvg, float w, float yBotSvg, float dxPerDy) {
  float shift = dxPerDy * (yBotSvg - yTopSvg);
  return sdQuad(p,
    svg2d(xTopLeft, yTopSvg),
    svg2d(xTopLeft + w, yTopSvg),
    svg2d(xTopLeft + w - shift, yBotSvg),
    svg2d(xTopLeft - shift, yBotSvg)
  );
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
  const vec2 e = vec2(0.0018, 0.0);
  return normalize(vec3(
    mapConcept05(p + e.xyy).x - mapConcept05(p - e.xyy).x,
    mapConcept05(p + e.yxy).x - mapConcept05(p - e.yxy).x,
    mapConcept05(p + e.yyx).x - mapConcept05(p - e.yyx).x
  ));
}

void main() {
  vec2 cssRes = uRes / uDpr;
  vec2 fragCss = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr;
  vec2 cellSize = vec2(10.0, 14.0);
  vec2 cell = floor(fragCss / cellSize);
  vec2 inCell = fract(fragCss / cellSize);
  vec2 cellCenter = (cell + 0.5) * cellSize;

  vec2 uv = (vec2(cellCenter.x, cssRes.y - cellCenter.y) - 0.5 * cssRes) / cssRes.y;
  float camZ = 2.48 - uPulse * 0.22;
  vec3 ro = vec3(0.0, 0.02, camZ);
  vec3 rd = normalize(vec3(uv, -1.68));

  float t = 0.0;
  float mat = -1.0;
  for (int i = 0; i < 42; i++) {
    vec2 h = mapConcept05(ro + rd * t);
    if (h.x < 0.003) { mat = h.y; break; }
    t += h.x;
    if (t > 4.6) break;
  }

  if (mat < 0.5) {
    fragColor = vec4(0.0);
    return;
  }

  vec3 pos = ro + rd * t;
  vec3 nor = calcNormal(pos);

  vec3 keyDir = normalize(vec3(-0.56, 0.78, 0.64));
  vec3 fillDir = normalize(vec3(0.76, -0.32, 0.36));
  float diff = max(dot(nor, keyDir), 0.0);
  float fill = max(dot(nor, fillDir), 0.0);
  float fresnel = pow(1.0 - max(dot(nor, -rd), 0.0), 3.0);
  float spec = pow(max(dot(nor, normalize(keyDir - rd)), 0.0), 26.0);
  float isFront = smoothstep(0.50, 0.84, nor.z);

  float nWave = sin(cell.x * 0.34 + cell.y * 0.28 + uTime * 1.1) * 0.11;
  float rnd = hash2d(cell + vec2(0.13, 0.71));
  if (rnd < (isFront > 0.5 ? 0.07 : 0.18 - fill * 0.08)) {
    fragColor = vec4(0.0);
    return;
  }

  float sideLum = 0.18 + fill * 0.22 + fresnel * 0.26;
  float frontLum = 0.56 + diff * 0.34 + nWave + (rnd > 0.88 ? 0.12 : 0.0);
  float lum = clamp(mix(sideLum, frontLum, isFront), 0.16, 0.94);

  float tickShift = floor(uTime * 2.2 + pos.z * 3.0);
  float rawIdx = mod(cell.y * 19.0 + cell.x * 7.0 + tickShift + mat * 11.0, uCharCount);
  if (rnd > 0.76) {
    rawIdx = mod(floor(rnd * 997.0 + tickShift * 0.35), uCharCount);
  }
  float uGlyph = (rawIdx + inCell.x) / uCharCount;
  float vGlyph = inCell.y;
  float glyphAlpha = texture(uAtlas, vec2(uGlyph, vGlyph)).a;
  if (glyphAlpha < 0.06) {
    fragColor = vec4(0.0);
    return;
  }

  vec3 tint = vec3(0.957, 0.957, 0.969);
  if (mat > 1.5 && mat < 2.5) {
    tint = vec3(0.612, 0.635, 0.722);
    lum *= 0.92;
  } else if (mat > 2.5) {
    tint = vec3(0.573, 0.522, 1.000);
    lum = clamp(lum + 0.12, 0.32, 0.98);
  }
  tint = mix(tint, vec3(1.0), clamp(spec * 0.65, 0.0, 0.7));

  float a = glyphAlpha * lum;
  fragColor = vec4(tint * a, a);
}
`;

function createAsciiLogo3D(sizeCss: number): AsciiLogo3DRenderer | null {
  const canvas = document.createElement('canvas');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.round(sizeCss * dpr));
  canvas.height = Math.max(1, Math.round(sizeCss * dpr));

  const gl = canvas.getContext('webgl2', {
    alpha: true,
    antialias: false,
    premultipliedAlpha: true,
    preserveDrawingBuffer: true,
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

  const vs = compile(gl.VERTEX_SHADER, ASCII_LOGO_VERT);
  const fs = compile(gl.FRAGMENT_SHADER, ASCII_LOGO_FRAG);
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    return null;
  }

  const prog = gl.createProgram();
  if (!prog) return null;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog);
    return null;
  }

  const slotW = 20;
  const slotH = 28;
  const atlasCanvas = document.createElement('canvas');
  atlasCanvas.width = SCULPT_CHARS.length * slotW;
  atlasCanvas.height = slotH;
  const actx = atlasCanvas.getContext('2d');
  if (!actx) {
    gl.deleteProgram(prog);
    return null;
  }
  actx.clearRect(0, 0, atlasCanvas.width, atlasCanvas.height);
  actx.fillStyle = '#ffffff';
  actx.font = '21px ui-monospace, SFMono-Regular, Menlo, monospace';
  actx.textAlign = 'center';
  actx.textBaseline = 'middle';
  SCULPT_CHARS.forEach((ch, idx) => {
    actx.fillText(ch, idx * slotW + slotW * 0.5, slotH * 0.52);
  });

  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlasCanvas);

  const vao = gl.createVertexArray();
  const loc = {
    uRes: gl.getUniformLocation(prog, 'uRes'),
    uTime: gl.getUniformLocation(prog, 'uTime'),
    uYaw: gl.getUniformLocation(prog, 'uYaw'),
    uPitch: gl.getUniformLocation(prog, 'uPitch'),
    uPulse: gl.getUniformLocation(prog, 'uPulse'),
    uAtlas: gl.getUniformLocation(prog, 'uAtlas'),
    uCharCount: gl.getUniformLocation(prog, 'uCharCount'),
    uDpr: gl.getUniformLocation(prog, 'uDpr'),
  };

  let curDpr = dpr;

  return {
    canvas,
    resize: (nextSizeCss: number) => {
      curDpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(nextSizeCss * curDpr));
      canvas.height = Math.max(1, Math.round(nextSizeCss * curDpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    },
    render: (timeSec: number, yaw: number, pitch: number, pulse: number) => {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(prog);
      gl.bindVertexArray(vao);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.uniform1i(loc.uAtlas, 0);
      gl.uniform2f(loc.uRes, canvas.width, canvas.height);
      gl.uniform1f(loc.uTime, timeSec);
      gl.uniform1f(loc.uYaw, yaw);
      gl.uniform1f(loc.uPitch, pitch);
      gl.uniform1f(loc.uPulse, pulse);
      gl.uniform1f(loc.uCharCount, SCULPT_CHARS.length);
      gl.uniform1f(loc.uDpr, curDpr);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      gl.bindVertexArray(null);
    },
    destroy: () => {
      gl.deleteTexture(tex);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(prog);
    },
  };
}

export function AmbientDarkBackdrop({
  interactive = false,
  centerPiece = 'orb',
}: {
  interactive?: boolean;
  centerPiece?: 'orb' | 'logo3d';
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pulseRef = useRef<{ x: number; y: number; progress: number; active: boolean }>({
    x: 0.69,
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
    x: 0.69,
    y: 0.5,
    targetX: 0.69,
    targetY: 0.5,
    spotMix: 0,
    inside: false,
  });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let visible = false;
    let raf = 0;
    let w = 0;
    let h = 0;
    let containerTop = 0;
    let containerHeight = 1;
    let lastBlend = -1;
    let lastTime = performance.now();
    let wallA: HTMLCanvasElement | null = null;
    let wallB: HTMLCanvasElement | null = null;
    let orbSprite: HTMLCanvasElement | null = null;
    let burstWall: HTMLCanvasElement | null = null;
    let logo3d: AsciiLogo3DRenderer | null = null;
    let logoSizeCss = 0;
    const startClock = performance.now();

    const bakeCodeWall = (phase: number, scrambleTick: number, brightMode = false): HTMLCanvasElement => {
      const off = document.createElement('canvas');
      off.width = Math.max(1, w);
      off.height = Math.max(1, h);
      const octx = off.getContext('2d');
      if (!octx) return off;

      octx.fillStyle = '#111116';
      octx.fillRect(0, 0, w, h);

      const cellW = w >= 1024 ? 11 : 13;
      const cellH = w >= 1024 ? 16 : 18;
      const cols = Math.ceil(w / cellW);
      const rows = Math.ceil(h / cellH);

      octx.font = '10.5px ui-monospace, SFMono-Regular, Menlo, monospace';
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';

      for (let r = 0; r < rows; r++) {
        const rowShift = (r * 29) % CODE_WALL_STREAM.length;
        for (let c = 0; c < cols; c++) {
          const cloud =
            Math.sin(c * 0.065 + phase) * 0.44 +
            Math.cos(r * 0.095 - phase * 0.72) * 0.36 +
            Math.sin((c + r * 0.7) * 0.048 + phase * 0.45) * 0.2;

          const cellRand = hash2d(c * 1.13 + r * 2.71, 31 + scrambleTick);
          const glint = cellRand > 0.94 && cloud > 0 ? 0.26 : 0;
          const alpha = brightMode
            ? 0.08 + Math.pow(Math.max(0, cloud + 0.35), 1.15) * 0.56 + (cellRand > 0.88 ? 0.28 : 0)
            : 0.016 + Math.pow(Math.max(0, cloud + 0.12), 1.45) * 0.24 + glint;
          if (alpha < (brightMode ? 0.09 : 0.036)) continue;

          const baseChar = CODE_WALL_STREAM[(rowShift + c) % CODE_WALL_STREAM.length];
          const ch =
            cellRand > (brightMode ? 0.65 : 0.89)
              ? CODE_WALL_GLITCH[Math.floor(cellRand * 997) % CODE_WALL_GLITCH.length]
              : baseChar;
          if (ch === ' ') continue;

          octx.fillStyle = `rgba(244, 244, 247, ${Math.min(brightMode ? 0.82 : 0.46, alpha).toFixed(2)})`;
          octx.fillText(ch, c * cellW + cellW * 0.5, r * cellH + cellH * 0.5);
        }
      }
      return off;
    };

    const bakeAsciiOrb = (): HTMLCanvasElement => {
      const orbDiameter = Math.max(240, Math.round(Math.min(w * 0.66, h * 0.84)));
      const off = document.createElement('canvas');
      off.width = orbDiameter;
      off.height = orbDiameter;
      const octx = off.getContext('2d');
      if (!octx) return off;

      const cellW = 10;
      const cellH = 14;
      const cols = Math.ceil(orbDiameter / cellW);
      const rows = Math.ceil(orbDiameter / cellH);
      const half = orbDiameter / 2;
      const radius = half * 0.94;

      octx.font = '10.5px ui-monospace, SFMono-Regular, Menlo, monospace';
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';

      for (let r = 0; r < rows; r++) {
        const rowShift = (r * 31) % CODE_WALL_STREAM.length;
        for (let c = 0; c < cols; c++) {
          const x = c * cellW + cellW * 0.5;
          const y = r * cellH + cellH * 0.5;
          const dx = (x - half) / radius;
          const dy = (y - half) / radius;
          const distSq = dx * dx + dy * dy;
          if (distSq >= 1.0) continue;

          const dome = Math.sqrt(1 - distSq);
          const n1 = Math.sin(dx * 5.2 + dy * 3.8) * 0.35 + Math.cos(dx * 7.4 - dy * 6.1) * 0.35;
          const rnd = hash2d(c * 2.17 + r * 3.73, 91.4);
          if (rnd < 0.24 - dome * 0.14) continue;

          const lum = Math.min(0.88, Math.max(0.06, dome * (0.48 + n1 * 0.28 + (rnd > 0.86 ? 0.38 : 0))));
          const ch =
            rnd > 0.72
              ? CODE_WALL_GLITCH[Math.floor(rnd * 991) % CODE_WALL_GLITCH.length]
              : CODE_WALL_STREAM[(rowShift + c) % CODE_WALL_STREAM.length];
          if (ch === ' ') continue;

          octx.fillStyle = `rgba(244, 244, 247, ${lum.toFixed(2)})`;
          octx.fillText(ch, x, y);
        }
      }
      return off;
    };

    const ensureBaked = () => {
      const rect = canvas.getBoundingClientRect();
      const nw = Math.max(1, Math.floor(rect.width));
      const nh = Math.max(1, Math.floor(rect.height));
      const cRect = container.getBoundingClientRect();
      containerTop = cRect.top + window.scrollY;
      containerHeight = Math.max(1, cRect.height);

      const nextLogoSize = Math.max(260, Math.round(Math.min(nw * 0.62, nh * 0.86)));
      const wantLogo3d = interactive && centerPiece === 'logo3d';
      if (
        wallA &&
        wallB &&
        nw === w &&
        nh === h &&
        (!interactive ||
          (burstWall &&
            (wantLogo3d
              ? (logo3d || orbSprite) && nextLogoSize === logoSizeCss
              : Boolean(orbSprite))))
      ) {
        return;
      }
      w = nw;
      h = nh;
      logoSizeCss = nextLogoSize;
      canvas.width = w;
      canvas.height = h;
      wallA = bakeCodeWall(0.8, 0, false);
      wallB = bakeCodeWall(3.9, 13, false);
      if (interactive) {
        if (wantLogo3d) {
          if (!logo3d) {
            logo3d = createAsciiLogo3D(nextLogoSize);
          } else {
            logo3d.resize(nextLogoSize);
          }
          if (!logo3d && !orbSprite) {
            orbSprite = bakeAsciiOrb();
          }
        } else {
          orbSprite = bakeAsciiOrb();
        }
        burstWall = bakeCodeWall(2.1, 47, true);
      }
      lastBlend = -1;
    };

    const draw = (now = performance.now()) => {
      if (!wallA || !wallB) ensureBaked();
      if (!wallA || !wallB) return;

      const dt = Math.min(0.05, Math.max(0.004, (now - lastTime) * 0.001));
      lastTime = now;

      const span = Math.max(1, containerHeight - h);
      const progress = Math.min(1, Math.max(0, (window.scrollY - containerTop) / span));

      if (!reduced) {
        const drift = -(progress * 32);
        canvas.style.transform = `translate3d(0px, ${drift.toFixed(1)}px, 0px)`;
      } else {
        canvas.style.transform = 'none';
      }

      if (!interactive) {
        const blend = reduced ? 0 : 0.5 + 0.5 * Math.sin(progress * Math.PI * 3.0);
        if (Math.abs(blend - lastBlend) < 0.025) {
          raf = 0;
          return;
        }
        lastBlend = blend;

        ctx.globalAlpha = 1;
        ctx.drawImage(wallA, 0, 0);
        if (blend > 0.02) {
          ctx.globalAlpha = blend;
          ctx.drawImage(wallB, 0, 0);
          ctx.globalAlpha = 1;
        }
        raf = 0;
        return;
      }

      const hv = hoverRef.current;
      const follow = 1 - Math.exp(-dt * 8.5);
      hv.x += (hv.targetX - hv.x) * follow;
      hv.y += (hv.targetY - hv.y) * follow;
      hv.spotMix += ((hv.inside ? 1 : 0) - hv.spotMix) * follow;

      const pulse = pulseRef.current;
      if (pulse.active && !reduced) {
        pulse.progress += dt * 0.92;
        if (pulse.progress >= 1) {
          pulse.active = false;
          pulse.progress = 0;
        }
      }

      ctx.globalAlpha = 1;
      ctx.fillStyle = '#111116';
      ctx.fillRect(0, 0, w, h);

      ctx.globalAlpha = 0.42;
      ctx.drawImage(wallA, 0, 0);
      ctx.globalAlpha = 1;

      const isDesktop = w >= 1024;
      const orbCx = (isDesktop ? w * 0.69 : w * 0.5) + (hv.x - 0.69) * 28;
      const orbCy = h * 0.5 + (hv.y - 0.5) * 22;

      const p = pulse.active ? pulse.progress : 0;
      const pulseArc = pulse.active ? Math.sin(p * Math.PI) : 0;
      const elapsedSec = reduced ? 0 : (now - startClock) * 0.001;

      if (logo3d) {
        const hoverYaw = (hv.x - 0.69) * 0.45;
        const hoverPitch = (hv.y - 0.5) * 0.28;
        const rawYaw =
          -0.28 +
          (reduced ? 0 : Math.sin(elapsedSec * 0.55) * 0.11 + (progress - 0.5) * 0.14 + pulseArc * 0.55) +
          hoverYaw;
        const yaw = Math.max(-0.48, Math.min(0.24, rawYaw));
        const pitch = Math.max(
          -0.18,
          Math.min(0.32, 0.14 + (reduced ? 0 : Math.cos(elapsedSec * 0.42) * 0.05) + hoverPitch)
        );

        logo3d.render(elapsedSec, yaw, pitch, pulseArc);

        const drawSize = logoSizeCss * (1 + pulseArc * 0.16);
        const alpha = pulse.active ? Math.max(0.45, 1 - pulseArc * 0.35) : 0.98;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.drawImage(logo3d.canvas, orbCx - drawSize / 2, orbCy - drawSize / 2, drawSize, drawSize);
        ctx.restore();
      } else if (orbSprite) {
        const orbScale = pulse.active ? 1 + pulseArc * 0.22 : 1 + Math.sin(progress * Math.PI * 2) * 0.03;
        const orbAlpha = pulse.active ? Math.max(0.28, 1 - pulseArc * 0.55) : 0.96;
        const sw = orbSprite.width * orbScale;
        const sh = orbSprite.height * orbScale;
        ctx.save();
        ctx.globalAlpha = orbAlpha;
        ctx.translate(orbCx, orbCy);
        ctx.rotate(progress * 0.35 + (hv.x - 0.5) * 0.08);
        ctx.drawImage(orbSprite, -sw / 2, -sh / 2, sw, sh);
        ctx.restore();
      }

      if (hv.spotMix > 0.02 && burstWall && !reduced) {
        const mx = hv.x * w;
        const my = hv.y * h;
        ctx.save();
        ctx.beginPath();
        ctx.arc(mx, my, 135, 0, Math.PI * 2);
        ctx.clip();
        ctx.globalAlpha = 0.52 * hv.spotMix;
        ctx.drawImage(burstWall, 0, 0);
        ctx.restore();
      }

      if (pulse.active && burstWall) {
        const eased = 1 - Math.pow(1 - p, 2.4);
        const maxR = Math.hypot(w, h) * 0.95;
        const outerR = Math.max(20, eased * maxR);
        const bandWidth = Math.max(140, maxR * 0.36 * (1 - p * 0.45));
        const innerR = Math.max(0, outerR - bandWidth);
        const fade = Math.sin(p * Math.PI);
        const px = pulse.x * w;
        const py = pulse.y * h;

        ctx.save();
        ctx.beginPath();
        ctx.arc(px, py, outerR, 0, Math.PI * 2);
        if (innerR > 0) {
          ctx.arc(px, py, innerR, 0, Math.PI * 2, true);
        }
        ctx.clip('evenodd');
        ctx.globalAlpha = Math.min(0.95, fade * 1.15);
        ctx.drawImage(burstWall, 0, 0);
        ctx.restore();
      }

      const needsMoreFrames =
        !reduced &&
        (Boolean(logo3d) ||
          pulse.active ||
          hv.spotMix > 0.02 ||
          Math.abs(hv.targetX - hv.x) > 0.002 ||
          Math.abs(hv.targetY - hv.y) > 0.002);

      if (needsMoreFrames && visible) {
        raf = requestAnimationFrame(draw);
      } else {
        raf = 0;
      }
    };

    const schedule = () => {
      if (raf) return;
      lastTime = performance.now();
      raf = requestAnimationFrame((now) => {
        raf = 0;
        draw(now);
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;
        if (visible) {
          ensureBaked();
          schedule();
        }
      },
      { rootMargin: '360px 0px' }
    );
    io.observe(container);

    const onScroll = () => {
      if (visible && !reduced) schedule();
    };
    const onResize = () => {
      wallA = null;
      wallB = null;
      orbSprite = null;
      burstWall = null;
      if (visible) {
        ensureBaked();
        schedule();
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!interactive || reduced || !visible || e.pointerType !== 'mouse') return;
      const rect = canvas.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
      const targetEl = e.target instanceof HTMLElement ? e.target : null;
      const overInteractiveUi = Boolean(targetEl?.closest('a, button, input, select, textarea'));

      if (inside) {
        hoverRef.current.targetX = (e.clientX - rect.left) / Math.max(1, rect.width);
        hoverRef.current.targetY = (e.clientY - rect.top) / Math.max(1, rect.height);
        hoverRef.current.inside = !overInteractiveUi;
      } else {
        hoverRef.current.targetX = 0.69;
        hoverRef.current.targetY = 0.5;
        hoverRef.current.inside = false;
      }
      schedule();
    };

    const onSectionClick = (e: MouseEvent) => {
      if (!interactive || reduced || !visible) return;
      const targetEl = e.target instanceof HTMLElement ? e.target : null;
      if (targetEl?.closest('a, button, input, select, textarea')) return;
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        pulseRef.current = {
          x: (e.clientX - rect.left) / Math.max(1, rect.width),
          y: (e.clientY - rect.top) / Math.max(1, rect.height),
          progress: 0.02,
          active: true,
        };
        schedule();
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    if (interactive) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerdown', onSectionClick, { passive: true });
    }

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (interactive) {
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerdown', onSectionClick);
      }
      if (raf) cancelAnimationFrame(raf);
      logo3d?.destroy();
      logo3d = null;
    };
  }, [interactive, centerPiece]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-clip bg-[#111116]"
    >
      <div className="sticky top-0 h-[min(100%,100svh)] w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="block h-[calc(100%+40px)] w-full will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#111116]/35 via-transparent to-[#111116]/45" />
      </div>
    </div>
  );
}

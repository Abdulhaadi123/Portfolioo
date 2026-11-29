// "Product stack" — an exploded, architectural 3D model drawn with plain WebGL2 (no three.js).
// Six frosted-glass plates, one per layer of a product (interface, API, AI, real-time, data, cloud),
// each carrying its own parts. Green pipes run through the stack with data pulses travelling along them.
//
// mode "hero":   assembled, slowly turning, pointer parallax. No labels.
// mode "scroll": driven by setProgress(0..1); plates separate, each layer lights up in turn and
//                reports screen-space anchors so the page can draw numbered callouts.
//
// Only renders while visible (and, in reduced-motion, only when something changes).

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const lin = (h) => {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => Math.pow(c / 255, 2.2));
};
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

/* ------------------------------------------------------------------ */
/* Scroll timeline (shared with the page)                              */
/* ------------------------------------------------------------------ */
export const STORY = {
  first: 0.2,
  span: 0.11,
  count: 6,
  start(i) {
    return this.first + i * this.span;
  },
  active(p) {
    if (p < this.first - 0.02) return -1;
    if (p >= this.first + this.span * this.count) return this.count;
    return clamp(Math.floor((p - this.first) / this.span), 0, this.count - 1);
  },
  fill(p, i) {
    return clamp((p - this.start(i)) / this.span);
  },
  focus(i) {
    return i < 0 ? 0 : i >= this.count ? 0.96 : this.start(i) + this.span * 0.5;
  },
};

/* ------------------------------------------------------------------ */
/* Math                                                                */
/* ------------------------------------------------------------------ */
function perspective(fovy, aspect, near, far) {
  const f = 1 / Math.tan(fovy / 2), nf = 1 / (near - far);
  const m = new Float32Array(16);
  m[0] = f / aspect; m[5] = f; m[10] = (far + near) * nf; m[11] = -1; m[14] = 2 * far * near * nf;
  return m;
}
function lookAt(e, t, u) {
  let zx = e[0] - t[0], zy = e[1] - t[1], zz = e[2] - t[2];
  let l = Math.hypot(zx, zy, zz); zx /= l; zy /= l; zz /= l;
  let xx = u[1] * zz - u[2] * zy, xy = u[2] * zx - u[0] * zz, xz = u[0] * zy - u[1] * zx;
  l = Math.hypot(xx, xy, xz); xx /= l; xy /= l; xz /= l;
  const yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
  const m = new Float32Array(16);
  m[0] = xx; m[1] = yx; m[2] = zx; m[4] = xy; m[5] = yy; m[6] = zy; m[8] = xz; m[9] = yz; m[10] = zz;
  m[12] = -(xx * e[0] + xy * e[1] + xz * e[2]);
  m[13] = -(yx * e[0] + yy * e[1] + yz * e[2]);
  m[14] = -(zx * e[0] + zy * e[1] + zz * e[2]);
  m[15] = 1;
  return m;
}
function mul(a, b) {
  const o = new Float32Array(16);
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++)
    o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
  return o;
}

/* ------------------------------------------------------------------ */
/* Meshes (local space: x/z centred, y from 0 to height)               */
/* ------------------------------------------------------------------ */
function roundedBox(w, h, d, r, seg = 6) {
  r = Math.min(r, w / 2, h / 2, d / 2);
  const hx = w / 2, hy = h / 2, hz = d / 2, inner = [hx - r, hy - r, hz - r], half = [hx, hy, hz];
  const pos = [], nrm = [], idx = [];
  const faces = [
    [[1, 0, 0], [0, 0, -1], [0, 1, 0]], [[-1, 0, 0], [0, 0, 1], [0, 1, 0]],
    [[0, 1, 0], [1, 0, 0], [0, 0, -1]], [[0, -1, 0], [1, 0, 0], [0, 0, 1]],
    [[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [-1, 0, 0], [0, 1, 0]],
  ];
  for (const [n, u, v] of faces) {
    const base = pos.length / 3;
    for (let j = 0; j <= seg; j++) for (let i = 0; i <= seg; i++) {
      const a = (i / seg) * 2 - 1, b = (j / seg) * 2 - 1;
      const q = [0, 1, 2].map((k) => (n[k] + u[k] * a + v[k] * b) * half[k]);
      const c = q.map((x, k) => clamp(x, -inner[k], inner[k]));
      const dd = q.map((x, k) => x - c[k]);
      const len = Math.hypot(...dd);
      const nn = len > 1e-6 ? dd.map((x) => x / len) : n;
      pos.push(c[0] + nn[0] * r, c[1] + nn[1] * r + hy, c[2] + nn[2] * r);
      nrm.push(...nn);
    }
    for (let j = 0; j < seg; j++) for (let i = 0; i < seg; i++) {
      const p = base + j * (seg + 1) + i;
      // winding chosen so faces point outward for every orientation above
      idx.push(p, p + seg + 1, p + 1, p + 1, p + seg + 1, p + seg + 2);
    }
  }
  return { pos, nrm, idx };
}

function cylinder(r, h, seg = 36) {
  const pos = [], nrm = [], idx = [];
  // side
  for (let i = 0; i <= seg; i++) {
    const a = (i / seg) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
    pos.push(c * r, 0, s * r, c * r, h, s * r);
    nrm.push(c, 0, s, c, 0, s);
  }
  for (let i = 0; i < seg; i++) {
    const p = i * 2;
    idx.push(p, p + 1, p + 2, p + 1, p + 3, p + 2);
  }
  // caps
  for (const [y, ny] of [[h, 1], [0, -1]]) {
    const centre = pos.length / 3;
    pos.push(0, y, 0);
    nrm.push(0, ny, 0);
    for (let i = 0; i <= seg; i++) {
      const a = (i / seg) * Math.PI * 2;
      pos.push(Math.cos(a) * r, y, Math.sin(a) * r);
      nrm.push(0, ny, 0);
    }
    for (let i = 0; i < seg; i++) idx.push(centre, centre + 1 + i, centre + 2 + i);
  }
  return { pos, nrm, idx };
}

/** edge lines (GL_LINES pairs) that trace a part, for a crisp illustrated look */
function partEdges(part) {
  const out = [];
  if (part.s === "cyl") {
    const seg = 36;
    for (const y of [0, part.h]) {
      for (let i = 0; i < seg; i++) {
        const a0 = (i / seg) * Math.PI * 2, a1 = ((i + 1) / seg) * Math.PI * 2;
        out.push(Math.cos(a0) * part.r, y, Math.sin(a0) * part.r, Math.cos(a1) * part.r, y, Math.sin(a1) * part.r);
      }
    }
    return out;
  }
  // sit the lines on the 45-degree point of each rounded edge
  const k = Math.min(part.r, part.w / 2, part.h / 2, part.d / 2) * 0.29;
  const x = part.w / 2 - k, z = part.d / 2 - k, y0 = k, y1 = part.h - k;
  const c = [[-x, -z], [x, -z], [x, z], [-x, z]];
  for (let i = 0; i < 4; i++) {
    const [ax, az] = c[i], [bx, bz] = c[(i + 1) % 4];
    out.push(ax, y0, az, bx, y0, bz, ax, y1, az, bx, y1, bz, ax, y0, az, ax, y1, az);
  }
  return out;
}

/** outline of a rounded rectangle (x/z), as a closed loop */
function roundedRectLoop(w, d, r, seg = 8) {
  const out = [];
  const corners = [[w / 2 - r, d / 2 - r, 0], [-w / 2 + r, d / 2 - r, 90], [-w / 2 + r, -d / 2 + r, 180], [w / 2 - r, -d / 2 + r, 270]];
  for (const [cx, cz, start] of corners) {
    for (let i = 0; i <= seg; i++) {
      const a = ((start + (i / seg) * 90) * Math.PI) / 180;
      out.push(cx + Math.cos(a) * r, 0, cz + Math.sin(a) * r);
    }
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* The model                                                           */
/* ------------------------------------------------------------------ */
const PLATE = { w: 4.6, d: 3.1, h: 0.07, r: 0.16 };
const GAP_ASSEMBLED = 0.66, GAP_OPEN = 1.32;

// Parts per layer: [shape, x, y, z, ...size, tone]  — y is height above the plate top.
// shape: "box" (w,h,d,radius) | "cyl" (r,h). tone: 0 main colour, 1 light, 2 dark, 3 brand green
function layerParts(kind) {
  const P = [];
  const box = (x, y, z, w, h, d, r = 0.05, tone = 0) => P.push({ s: "box", x, y, z, w, h, d, r, tone });
  const cyl = (x, y, z, r, h, tone = 0) => P.push({ s: "cyl", x, y, z, r, h, tone });
  switch (kind) {
    case "interface": // a dashboard lying on the plate
      box(0.1, 0, 0, 3.7, 0.05, 2.4, 0.06, 1);
      box(0.1, 0.05, -0.98, 3.7, 0.05, 0.32, 0.04, 0);
      box(-1.45, 0.05, 0.18, 0.62, 0.04, 1.9, 0.04, 2);
      [[-0.55, 0.16], [0.35, 0.28], [1.25, 0.2]].forEach(([x, h]) => box(x, 0.05, -0.2, 0.72, h, 0.62, 0.06, 0));
      box(0.35, 0.05, 0.72, 2.5, 0.07, 0.5, 0.05, 1);
      box(1.35, 0.12, 0.72, 0.5, 0.06, 0.3, 0.04, 3);
      break;
    case "api": // gateway bar + endpoints
      box(0, 0, -0.75, 3.8, 0.16, 0.36, 0.08, 2);
      [-1.4, -0.47, 0.47, 1.4].forEach((x) => {
        box(x, 0, 0.35, 0.56, 0.26, 0.56, 0.1, 0);
        box(x, 0, -0.27, 0.08, 0.05, 0.7, 0.025, 1);
      });
      box(1.75, 0.16, -0.75, 0.22, 0.05, 0.22, 0.05, 3);
      break;
    case "ai": // model core with a ring of nodes
      cyl(0, 0, 0, 0.5, 0.36, 0);
      cyl(0, 0.36, 0, 0.32, 0.08, 1);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2, x = Math.cos(a) * 1.25, z = Math.sin(a) * 0.95;
        box(x, 0.02, z, 0.2, 0.2, 0.2, 0.1, i % 3 === 0 ? 3 : 0);
        const mx = x / 2, mz = z / 2, len = Math.hypot(x, z) - 0.6;
        // spokes approximated by thin boxes aligned to the dominant axis
        if (Math.abs(x) > Math.abs(z)) box(Math.sign(x) * (0.5 + len / 2), 0.1, mz * 0.9, len, 0.03, 0.03, 0.015, 1);
        else box(mx * 0.9, 0.1, Math.sign(z) * (0.5 + len / 2), 0.03, 0.03, len, 0.015, 1);
      }
      break;
    case "mobile": // three phones lying on the plate
      [-1.2, 0, 1.2].forEach((x, k) => {
        box(x, 0, 0.05, 0.62, 0.06, 1.2, 0.1, 2);
        box(x, 0.06, 0.05, 0.52, 0.02, 1.06, 0.07, 1);
        box(x, 0.08, -0.35, 0.36, 0.05, 0.14, 0.04, k === 1 ? 3 : 0);
        box(x - 0.1, 0.08, 0.0, 0.14, 0.12, 0.14, 0.04, 0);
        box(x + 0.1, 0.08, 0.0, 0.14, 0.08, 0.14, 0.04, 0);
        box(x, 0.08, 0.35, 0.36, 0.04, 0.12, 0.04, 0);
      });
      break;
    case "realtime": // services exchanging messages
      [[-1.3, 0.2], [0, -0.35], [1.3, 0.2]].forEach(([x, z]) => {
        box(x, 0, z, 0.8, 0.32, 0.8, 0.12, 0);
        box(x, 0.32, z, 0.5, 0.04, 0.5, 0.06, 1);
      });
      box(-0.65, 0.12, -0.08, 0.6, 0.06, 0.12, 0.03, 3);
      box(0.65, 0.12, -0.08, 0.6, 0.06, 0.12, 0.03, 3);
      break;
    case "data": // three databases
      [-1.25, 0, 1.25].forEach((x, k) => {
        for (let d = 0; d < 3; d++) cyl(x, d * 0.15, 0.05, 0.42, 0.12, d === 2 ? 1 : 0);
        if (k === 1) cyl(x, 0.45, 0.05, 0.12, 0.04, 3);
      });
      break;
    case "cloud": // server racks
      [-1.45, -0.5, 0.45, 1.4].forEach((x) => {
        box(x, 0, -0.1, 0.6, 0.42, 0.78, 0.06, 0);
        for (const y of [0.1, 0.2, 0.3]) box(x, y, 0.29, 0.4, 0.03, 0.02, 0.01, 3);
      });
      box(0, 0, 0.8, 3.6, 0.05, 0.22, 0.04, 2);
      break;
    default:
  }
  return P;
}

/* ------------------------------------------------------------------ */
/* Shaders                                                             */
/* ------------------------------------------------------------------ */
const VS = `#version 300 es
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aN;
uniform mat4 uVP; uniform vec3 uOffset;
out vec3 vW; out vec3 vN; out float vY;
void main(){ vec3 w = aPos + uOffset; vW = w; vN = aN; vY = aPos.y; gl_Position = uVP * vec4(w, 1.0); }`;

const FS = `#version 300 es
precision highp float;
in vec3 vW; in vec3 vN; in float vY;
uniform vec3 uEye; uniform vec3 uBase; uniform float uAlpha; uniform float uHeight;
uniform float uGlass; uniform float uEmit; uniform vec3 uL;
out vec4 o;
void main(){
  vec3 n = normalize(vN);
  vec3 v = normalize(uEye - vW);
  if (dot(n, v) < 0.0 && uGlass < 0.5) n = -n;
  vec3 L2 = normalize(vec3(0.6, 0.4, -0.3));
  vec3 amb = mix(vec3(0.42, 0.47, 0.52), vec3(1.0, 0.99, 0.97), n.y * 0.5 + 0.5) * 0.5;
  float d1 = max(dot(n, uL), 0.0), d2 = max(dot(n, L2), 0.0);
  float ao = mix(0.62, 1.0, smoothstep(0.0, max(uHeight, 0.05) * 0.8, vY));
  vec3 c = uBase * (amb * ao + vec3(1.0, 0.97, 0.93) * d1 * 0.72 + vec3(0.8, 0.88, 1.0) * d2 * 0.18);
  vec3 h = normalize(uL + v);
  c += pow(max(dot(n, h), 0.0), 40.0) * 0.18;
  float fres = pow(1.0 - abs(dot(n, v)), 3.0);
  float a = uAlpha;
  if (uGlass > 0.5) { c = mix(c, vec3(1.0), 0.3 + 0.4 * fres); a = uAlpha + fres * 0.22; }
  c = mix(c, uBase * 1.6 + 0.15, uEmit);
  c = c / (1.0 + c * 0.12);
  c = pow(c, vec3(1.0 / 2.2));
  o = vec4(c * a, a);
}`;

const VS_LINE = `#version 300 es
layout(location=0) in vec3 aPos;
uniform mat4 uVP; uniform vec3 uOffset;
void main(){ gl_Position = uVP * vec4(aPos + uOffset, 1.0); }`;
const FS_LINE = `#version 300 es
precision mediump float; uniform vec4 uColor; out vec4 o;
void main(){ o = vec4(uColor.rgb * uColor.a, uColor.a); }`;

const VS_SHADOW = `#version 300 es
layout(location=0) in vec2 aQ;
uniform mat4 uVP; uniform vec4 uRect;
out vec2 vQ;
void main(){ vQ = aQ; gl_Position = uVP * vec4(uRect.x + aQ.x * uRect.z, -0.005, uRect.y + aQ.y * uRect.w, 1.0); }`;
const FS_SHADOW = `#version 300 es
precision mediump float; in vec2 vQ; uniform float uAlpha; out vec4 o;
void main(){
  vec2 q = abs(vQ);
  float d = length(max(q - vec2(0.55), 0.0)) / 0.45;
  float a = (1.0 - smoothstep(0.0, 1.0, d)) * uAlpha;
  o = vec4(vec3(0.08, 0.11, 0.15) * a, a);
}`;

function program(gl, vs, fs) {
  const p = gl.createProgram();
  for (const [t, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
    const s = gl.createShader(t);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || "shader");
    gl.attachShader(p, s);
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || "link");
  const u = {};
  for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) {
    const name = gl.getActiveUniform(p, i).name;
    u[name] = gl.getUniformLocation(p, name);
  }
  return { p, u };
}

/* ------------------------------------------------------------------ */
/* Engine                                                              */
/* ------------------------------------------------------------------ */
/**
 * @param {HTMLCanvasElement} canvas
 * @param {{ layers: {kind:string,color:string}[], mode?: "hero"|"scroll", labelRoom?: () => number,
 *           onFrame?: (anchors:{x:number,y:number}[], w:number, h:number) => void }} opts
 */
export function createStackModel(canvas, { layers, mode = "scroll", theme = "light", labelRoom = () => 0, onFrame }) {
  const dark = theme === "dark";
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: true, premultipliedAlpha: true });
  if (!gl) return null;
  let main, line, shadow;
  try {
    main = program(gl, VS, FS);
    line = program(gl, VS_LINE, FS_LINE);
    shadow = program(gl, VS_SHADOW, FS_SHADOW);
  } catch (err) {
    console.warn("[stack-model] WebGL setup failed:", err);
    return null;
  }
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  const N = layers.length;

  /* ---------- upload helpers ---------- */
  const meshCache = new Map();
  const upload = (m) => {
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const pb = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, pb);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(m.pos), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
    if (m.nrm) {
      const nb = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, nb);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(m.nrm), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(1);
      gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0);
    }
    let count = m.pos.length / 3;
    if (m.idx) {
      const ib = gl.createBuffer();
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(m.idx), gl.STATIC_DRAW);
      count = m.idx.length;
    }
    gl.bindVertexArray(null);
    return { vao, count, indexed: !!m.idx };
  };
  const edgeCache = new Map();
  const keyOf = (part) => (part.s === "cyl" ? `c${part.r}|${part.h}` : `b${part.w}|${part.h}|${part.d}|${part.r}`);
  const getMesh = (part) => {
    const key = keyOf(part);
    if (!meshCache.has(key)) meshCache.set(key, upload(part.s === "cyl" ? cylinder(part.r, part.h) : roundedBox(part.w, part.h, part.d, part.r)));
    return meshCache.get(key);
  };
  const getEdges = (part) => {
    const key = keyOf(part);
    if (!edgeCache.has(key)) edgeCache.set(key, upload({ pos: partEdges(part) }));
    return edgeCache.get(key);
  };

  const plateMesh = upload(roundedBox(PLATE.w, PLATE.h, PLATE.d, PLATE.r, 6));
  const loop = roundedRectLoop(PLATE.w, PLATE.d, PLATE.r);
  const loopMesh = upload({ pos: loop });
  const pipeMesh = upload(cylinder(0.045, 1, 18));
  const pulseMesh = upload(roundedBox(0.13, 0.13, 0.13, 0.065, 4));
  const quad = gl.createVertexArray();
  gl.bindVertexArray(quad);
  const qb = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, qb);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindVertexArray(null);

  const scene = layers.map((l) => {
    const parts = layerParts(l.kind);
    parts.forEach((p) => {
      p.mesh = getMesh(p);
      p.edges = getEdges(p);
    });
    const main = lin(l.color);
    return { parts, colors: [main, mix(main, [1, 1, 1], 0.72), mix(main, [0, 0, 0], 0.35), lin("#73c94a")], main };
  });
  const GHOST = lin("#e4e9ed"), GHOST_DARK = lin("#c9d2da");
  const GLASS = dark ? lin("#cfe0ee") : lin("#eef3f6");
  const PLATE_LINE = dark ? lin("#8fb3d3") : lin("#9fb2c3");
  const PIPES = [[-PLATE.w / 2 + 0.32, PLATE.d / 2 - 0.32], [PLATE.w / 2 - 0.32, -PLATE.d / 2 + 0.32]];

  /* ---------- state ---------- */
  let target = 0, prog = 0, ptX = 0, ptY = 0, curX = 0, curY = 0;
  let visible = true, raf = 0, last = 0, time = 0, dead = false, cssW = 1, cssH = 1;
  const mixState = new Float32Array(N).fill(mode === "hero" ? 1 : 0);
  const focus = new Float32Array(N); // explorer: 0..1 highlight per layer
  let activeIdx = 0, yawNow = null;
  const anchors = layers.map(() => ({ x: 0, y: 0 }));

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    cssW = Math.max(1, r.width);
    cssH = Math.max(1, r.height);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    const w = Math.round(cssW * dpr), h = Math.round(cssH * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    kick();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  function frame(now) {
    raf = 0;
    if (dead) return;
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;
    if (!reduceMotion) time += dt;
    prog += (target - prog) * (reduceMotion ? 1 : 1 - Math.exp(-dt * 6));
    const kp = 1 - Math.exp(-dt * 4);
    curX += (ptX - curX) * kp;
    curY += (ptY - curY) * kp;
    const p = prog;

    /* ----- story → parameters ----- */
    let open, active = -1, yaw, pitch;
    const lift = new Float32Array(N);
    if (mode === "hero") {
      open = 0.5 + Math.sin(time * 0.6) * 0.06;
      yaw = -0.62 + Math.sin(time * 0.2) * 0.38 + curX * 0.2;
      pitch = 0.5 - curY * 0.06;
    } else if (mode === "explorer") {
      open = 1;
      active = activeIdx;
      const kf = reduceMotion ? 1 : 1 - Math.exp(-dt * 7);
      for (let i = 0; i < N; i++) {
        focus[i] += ((i === activeIdx ? 1 : 0) - focus[i]) * kf;
        mixState[i] = 0.4 + 0.6 * focus[i];
        lift[i] = 0.16 * focus[i];
      }
      const want = -0.9 + activeIdx * 0.1;
      yawNow = yawNow === null ? want : yawNow + (want - yawNow) * (reduceMotion ? 1 : 1 - Math.exp(-dt * 3));
      yaw = yawNow + (reduceMotion ? 0 : Math.sin(time * 0.35) * 0.05) + curX * 0.08;
      pitch = 0.46 - curY * 0.04;
    } else {
      open = smooth(0.04, 0.17, p) * (1 - smooth(0.88, 0.97, p)) * 0.85 + 0.15;
      active = STORY.active(p);
      const allOn = smooth(0.86, 0.93, p);
      for (let i = 0; i < N; i++) mixState[i] = Math.max(allOn, smooth(STORY.start(i) - 0.01, STORY.start(i) + 0.03, p));
      yaw = -0.8 + p * 0.55 + (reduceMotion ? 0 : Math.sin(time * 0.3) * 0.04) + curX * 0.08;
      pitch = 0.46 - curY * 0.04;
    }
    const gap = GAP_ASSEMBLED + (GAP_OPEN - GAP_ASSEMBLED) * open;
    const plateY = (i) => (N - 1 - i) * gap + lift[i]; // layer 0 on top
    const totalH = plateY(0) + 0.6;

    /* ----- camera ----- */
    const aspect = cssW / cssH;
    const fovY = (24 * Math.PI) / 180;
    const fovX = 2 * Math.atan(Math.tan(fovY / 2) * aspect);
    const room = labelRoom();
    const radius = 0.5 * Math.hypot(totalH, Math.hypot(PLATE.w, PLATE.d));
    const dist = (radius / Math.sin(Math.min(fovY, fovX * (1 - room)) / 2)) * (mode === "hero" ? 1.1 : 1.0);
    const ty = totalH / 2 - 0.15;
    const eye = [Math.sin(yaw) * Math.cos(pitch) * dist, ty + Math.sin(pitch) * dist, Math.cos(yaw) * Math.cos(pitch) * dist];
    const shift = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, -room, 0, 0, 1]);
    const vp = mul(shift, mul(perspective(fovY, aspect, 0.1, dist * 4), lookAt(eye, [0, ty, 0], [0, 1, 0])));
    const lyaw = yaw - 0.9;
    const L = [Math.sin(lyaw) * 0.55, 0.8, Math.cos(lyaw) * 0.55];
    const ll = Math.hypot(...L);

    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    // ground shadow
    gl.disable(gl.DEPTH_TEST);
    gl.useProgram(shadow.p);
    gl.uniformMatrix4fv(shadow.u.uVP, false, vp);
    gl.uniform4f(shadow.u.uRect, -L[0] * 0.5, -L[2] * 0.5, PLATE.w / 2 + 0.9, PLATE.d / 2 + 0.8);
    gl.uniform1f(shadow.u.uAlpha, dark ? 0.35 : 0.2 - open * 0.06);
    gl.bindVertexArray(quad);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.useProgram(main.p);
    gl.uniformMatrix4fv(main.u.uVP, false, vp);
    gl.uniform3fv(main.u.uEye, eye);
    gl.uniform3f(main.u.uL, L[0] / ll, L[1] / ll, L[2] / ll);

    const draw = (mesh, off, color, { alpha = 1, glass = 0, emit = 0, height = 0.3 } = {}) => {
      gl.uniform3fv(main.u.uOffset, off);
      gl.uniform3fv(main.u.uBase, color);
      gl.uniform1f(main.u.uAlpha, alpha);
      gl.uniform1f(main.u.uGlass, glass);
      gl.uniform1f(main.u.uEmit, emit);
      gl.uniform1f(main.u.uHeight, height);
      gl.bindVertexArray(mesh.vao);
      if (mesh.indexed) gl.drawElements(gl.TRIANGLES, mesh.count, gl.UNSIGNED_SHORT, 0);
      else gl.drawArrays(gl.TRIANGLES, 0, mesh.count);
    };

    /* opaque: parts, pipes, pulses (pushed back slightly so outlines win the depth test) */
    gl.depthMask(true);
    gl.enable(gl.POLYGON_OFFSET_FILL);
    gl.polygonOffset(1, 1);
    for (let i = 0; i < N; i++) {
      const y0 = plateY(i) + PLATE.h;
      const s = scene[i];
      const m = mixState[i];
      for (const part of s.parts) {
        const tone = s.colors[part.tone];
        const ghost = part.tone === 2 ? GHOST_DARK : GHOST;
        const c = mix(ghost, tone, m);
        draw(part.mesh, [part.x, y0 + part.y, part.z], c, { height: part.h });
      }
    }
    // pipes between plates + pulses
    const pipeCol = lin("#73c94a");
    for (let i = 0; i < N - 1; i++) {
      const bottom = plateY(i + 1) + PLATE.h, top = plateY(i);
      const len = top - bottom;
      for (const [px, pz] of PIPES) drawPipe(px, pz, bottom, len);
    }
    function drawPipe(px, pz, y, len) {
      // unit-height pipe stacked to cover len (last piece overlaps, invisible)
      const pieces = Math.ceil(len);
      for (let k = 0; k < pieces; k++) {
        const yy = Math.min(y + k, y + len - 1);
        draw(pipeMesh, [px, yy, pz], mix(GHOST_DARK, pipeCol, 0.85), { height: 1 });
      }
    }
    if (!reduceMotion) {
      const span = plateY(0) - (plateY(N - 1) + PLATE.h);
      for (let k = 0; k < 6; k++) {
        const [px, pz] = PIPES[k % 2];
        const t = ((time * 0.35 + k / 6) % 1 + 1) % 1;
        const y = plateY(N - 1) + PLATE.h + (k % 2 ? t : 1 - t) * span;
        draw(pulseMesh, [px, y - 0.065, pz], lin("#9be070"), { emit: 0.7, height: 0.13 });
      }
    }

    gl.disable(gl.POLYGON_OFFSET_FILL);

    /* part outlines */
    gl.useProgram(line.p);
    gl.uniformMatrix4fv(line.u.uVP, false, vp);
    for (let i = 0; i < N; i++) {
      const y0 = plateY(i) + PLATE.h;
      const m = mixState[i];
      for (const part of scene[i].parts) {
        const base = mix(part.tone === 2 ? GHOST_DARK : GHOST, scene[i].colors[part.tone], m);
        const c = mix(base, [0.02, 0.03, 0.05], 0.55).map((x) => Math.pow(x, 1 / 2.2));
        gl.uniform4f(line.u.uColor, c[0], c[1], c[2], 0.55 + 0.25 * m);
        gl.uniform3f(line.u.uOffset, part.x, y0 + part.y, part.z);
        gl.bindVertexArray(part.edges.vao);
        gl.drawArrays(gl.LINES, 0, part.edges.count);
      }
    }
    gl.useProgram(main.p);

    /* glass plates: far to near, both faces, no depth write */
    gl.depthMask(false);
    const order = [...Array(N).keys()].sort((a, b) => Math.abs(eye[1] - plateY(b)) - Math.abs(eye[1] - plateY(a)));
    for (const i of order) {
      const isActive = i === active;
      const tint = isActive ? mix(GLASS, scene[i].main, 0.18) : GLASS;
      draw(plateMesh, [0, plateY(i), 0], tint, { alpha: isActive ? 0.42 : dark ? 0.18 : 0.26, glass: 1, height: PLATE.h });
    }
    // plate outlines
    gl.useProgram(line.p);
    gl.uniformMatrix4fv(line.u.uVP, false, vp);
    gl.bindVertexArray(loopMesh.vao);
    for (let i = 0; i < N; i++) {
      const isActive = i === active;
      const c = isActive ? scene[i].main : PLATE_LINE;
      gl.uniform4f(line.u.uColor, ...c.map((x) => Math.pow(x, 1 / 2.2)), isActive ? 1 : dark ? 0.7 : 0.8);
      gl.uniform3fv(line.u.uOffset, [0, plateY(i) + PLATE.h + 0.002, 0]);
      gl.drawArrays(gl.LINE_LOOP, 0, loopMesh.count);
      gl.uniform3fv(line.u.uOffset, [0, plateY(i) - 0.002, 0]);
      gl.drawArrays(gl.LINE_LOOP, 0, loopMesh.count);
    }
    gl.depthMask(true);
    gl.bindVertexArray(null);

    /* anchors for callouts: right-most plate corner in screen space */
    if (onFrame) {
      for (let i = 0; i < N; i++) {
        const y = plateY(i) + PLATE.h / 2;
        let best = -Infinity;
        for (const cx of [-PLATE.w / 2, PLATE.w / 2]) for (const cz of [-PLATE.d / 2, PLATE.d / 2]) {
          const X = vp[0] * cx + vp[4] * y + vp[8] * cz + vp[12];
          const Y = vp[1] * cx + vp[5] * y + vp[9] * cz + vp[13];
          const W = vp[3] * cx + vp[7] * y + vp[11] * cz + vp[15];
          const sx = ((X / W) * 0.5 + 0.5) * cssW;
          if (sx > best) {
            best = sx;
            anchors[i].x = sx;
            anchors[i].y = (1 - ((Y / W) * 0.5 + 0.5)) * cssH;
          }
        }
      }
      onFrame(anchors, cssW, cssH);
    }

    const settling = Math.abs(target - prog) > 0.0004 || Math.abs(ptX - curX) > 0.001 || Math.abs(ptY - curY) > 0.001;
    if (visible && !document.hidden && (!reduceMotion || settling)) kick();
  }

  function kick() {
    if (!raf && !dead) raf = requestAnimationFrame(frame);
  }
  const onVis = () => {
    if (!document.hidden) {
      last = 0;
      kick();
    }
  };
  document.addEventListener("visibilitychange", onVis);
  resize();

  return {
    setProgress(v) {
      target = clamp(v);
      kick();
    },
    setActive(i) {
      activeIdx = Math.max(0, Math.min(N - 1, i | 0));
      kick();
    },
    jump(v) {
      target = prog = clamp(v);
      kick();
    },
    setPointer(x, y) {
      if (!visible) return;
      ptX = clamp(x, -1, 1);
      ptY = clamp(y, -1, 1);
      kick();
    },
    setVisible(v) {
      visible = v;
      if (v) {
        last = 0;
        kick();
      }
    },
    destroy() {
      dead = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}

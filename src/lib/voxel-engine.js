// Voxel Morph — a dependency-free WebGL2 scene for the portfolio hero.
// ~450 cubes fly between seven sculptures as the visitor scrolls:
//   AH monogram → browser → server stack → database → neural core → phone → integration hub → monogram
// One instanced draw for the cubes, one for their outlines, one for the glowing pedestal.

/* ------------------------------------------------------------------ */
/* Timeline (shared with the React scene)                              */
/* ------------------------------------------------------------------ */

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export const TIMELINE = {
  first: 0.12,
  span: 0.12,
  count: 6,
  get last() {
    return this.first + this.span * this.count;
  },
  start(i) {
    return this.first + i * this.span;
  },
  /** -1 = intro, 0..5 = layer, 6 = outro */
  activeIndex(p) {
    if (p < this.first) return -1;
    if (p >= this.last) return this.count;
    return clamp(Math.floor((p - this.first) / this.span), 0, this.count - 1);
  },
  layerFill(p, i) {
    return clamp((p - this.start(i)) / this.span);
  },
  /** scroll progress at which state k (0 intro, 1..6 layers, 7 outro) is fully formed */
  center(k) {
    if (k <= 0) return 0.03;
    if (k > this.count) return 0.95;
    return this.start(k - 1) + this.span / 2;
  },
  focus(i) {
    return this.center(i + 1);
  },
};

/* ------------------------------------------------------------------ */
/* Sculptures                                                          */
/* ------------------------------------------------------------------ */

const C = {
  white: [0.93, 0.95, 0.97],
  mist: [0.72, 0.79, 0.86],
  green: [0.45, 0.79, 0.29],
  greenSoft: [0.62, 0.87, 0.47],
  blue: [0.23, 0.64, 0.88],
  blueDeep: [0.12, 0.42, 0.66],
  indigo: [0.54, 0.59, 0.84],
  indigoDeep: [0.33, 0.38, 0.62],
  red: [1.0, 0.42, 0.27],
  amber: [0.96, 0.72, 0.25],
  teal: [0.17, 0.78, 0.74],
  tealDeep: [0.09, 0.5, 0.5],
  slate: [0.25, 0.33, 0.43],
};

// cheap deterministic hash → [0,1)
const hash = (x, y, z) => {
  const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
  return s - Math.floor(s);
};

function monogram(multicolor) {
  const A = [
    "..###..",
    ".##.##.",
    "##...##",
    "##...##",
    "#######",
    "#######",
    "##...##",
    "##...##",
    "##...##",
  ];
  const Hh = [
    "##...##",
    "##...##",
    "##...##",
    "##...##",
    "#######",
    "#######",
    "##...##",
    "##...##",
    "##...##",
  ];
  const rainbow = [C.blue, C.green, C.indigo, C.red, C.teal, C.white];
  const P = [];
  const put = (rows, ox) => {
    rows.forEach((row, r) => {
      [...row].forEach((ch, c) => {
        if (ch !== "#") return;
        const x = ox + c, y = 8 - r;
        for (let z = 0; z < 3; z++) {
          let col = z === 2 ? C.green : C.white;
          if (multicolor && z === 2) col = rainbow[(c + ox + r) % rainbow.length];
          P.push([x, y, z, col]);
        }
      });
    });
  };
  put(A, 0);
  put(Hh, 9);
  // plinth
  for (let x = -1; x <= 16; x++) for (let z = -1; z <= 3; z++) P.push([x, -2, z, (x + z) % 2 ? C.slate : C.mist]);
  return P;
}

function browser() {
  const P = [];
  const W = 15, Hgt = 11;
  for (let x = 0; x < W; x++) {
    for (let y = 0; y < Hgt; y++) {
      const bar = y === Hgt - 1;
      P.push([x, y, 0, bar ? C.slate : C.white]);
    }
  }
  // window controls
  [[1, C.red], [2, C.amber], [3, C.green]].forEach(([x, col]) => P.push([x, Hgt - 1, 1, col]));
  // address bar
  for (let x = 5; x < 13; x++) P.push([x, Hgt - 1, 1, C.mist]);
  // hero banner
  for (let x = 1; x < 14; x++) for (let y = 7; y < 9; y++) P.push([x, y, 1, C.blue]);
  for (let x = 2; x < 7; x++) P.push([x, 8, 2, C.white]);
  // cards
  for (const cx of [1, 6, 11]) {
    for (let x = cx; x < cx + 3; x++) for (let y = 1; y < 6; y++) P.push([x, y, 1, y === 5 ? C.blueDeep : C.mist]);
    for (let x = cx; x < cx + 3; x++) P.push([x, 2, 2, cx === 6 ? C.green : C.blue]);
  }
  return P;
}

function servers() {
  const P = [];
  for (let b = 0; b < 3; b++) {
    const y0 = b * 3;
    for (let x = 0; x < 11; x++) {
      for (let y = y0; y < y0 + 2; y++) {
        for (let z = 0; z < 6; z++) {
          const front = z === 5;
          const shell = front || z === 0 || x === 0 || x === 10 || y === y0 + 1 || y === y0;
          if (!shell) continue;
          let col = C.slate;
          if (front) col = x > 6 && x < 10 && y === y0 + 1 ? (x === 9 ? C.green : C.greenSoft) : x < 6 && y === y0 ? C.mist : C.slate;
          if (y === y0 + 1 && !front && z > 0) col = C.mist;
          P.push([x, y, z, col]);
        }
      }
    }
  }
  // uplink cables
  for (let y = 0; y < 9; y++) P.push([11, y, 3, y % 3 === 2 ? C.green : C.greenSoft]);
  return P;
}

function database() {
  const P = [];
  const R = 5.6;
  for (let d = 0; d < 3; d++) {
    const y0 = d * 4;
    for (let x = -6; x <= 6; x++) {
      for (let z = -6; z <= 6; z++) {
        const r = Math.hypot(x, z);
        if (r > R) continue;
        const rim = r > R - 1.1;
        for (let y = y0; y < y0 + 2; y++) {
          const top = y === y0 + 1;
          if (!top && !rim) continue;
          const col = top ? (rim ? C.indigo : d === 2 ? C.white : C.mist) : C.indigoDeep;
          P.push([x, y, z, col]);
        }
      }
    }
    // status light on each disc
    if (d < 2) for (const x of [-1, 0, 1]) P.push([x, y0 + 2, 5, d === 0 ? C.green : C.greenSoft]);
  }
  // spindle linking the discs
  for (let y = 2; y < 10; y++) if (y % 4 > 1) P.push([0, y, 0, C.indigo]);
  return P;
}

function neural() {
  const P = [];
  const R = 5.3;
  for (let x = -6; x <= 6; x++) {
    for (let y = -6; y <= 6; y++) {
      for (let z = -6; z <= 6; z++) {
        const r = Math.hypot(x, y, z);
        if (Math.abs(r - R) < 0.55 && hash(x, y, z) > 0.42) {
          const h = hash(z, x, y);
          P.push([x, y, z, h > 0.82 ? C.amber : h > 0.45 ? C.red : C.slate]);
        }
        if (r < 1.8) P.push([x, y, z, C.white]);
      }
    }
  }
  return P;
}

function phone() {
  const P = [];
  for (let x = 0; x < 8; x++) {
    for (let y = 0; y < 14; y++) {
      P.push([x, y, 0, C.slate]);
      const screen = x > 0 && x < 7 && y > 0 && y < 13;
      if (screen) P.push([x, y, 1, y > 10 ? C.tealDeep : C.white]);
      else P.push([x, y, 1, C.slate]);
    }
  }
  // app icons
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
    const cols = [C.teal, C.green, C.blue, C.red, C.indigo, C.amber];
    P.push([1 + c * 2 + 0, 2 + r * 2, 2, cols[(r * 3 + c) % cols.length]]);
  }
  // header + home bar
  for (let x = 1; x < 7; x++) P.push([x, 11, 2, C.teal]);
  for (let x = 3; x < 5; x++) P.push([x, 12, 2, C.slate]);
  return P;
}

function hub() {
  const P = [];
  for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) P.push([x, y, z, C.white]);
  const dirs = [[1, 0, 0, C.blue], [-1, 0, 0, C.red], [0, 1, 0, C.green], [0, -1, 0, C.indigo], [0, 0, 1, C.teal], [0, 0, -1, C.amber]];
  for (const [dx, dy, dz, col] of dirs) {
    for (let s = 2; s <= 4; s++) P.push([dx * s, dy * s, dz * s, C.mist]);
    for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) for (let c = 0; c < 2; c++) {
      P.push([dx * 5 + a - 0.5, dy * 5 + b - 0.5, dz * 5 + c - 0.5, col]);
    }
  }
  // orbit ring
  for (let i = 0; i < 44; i++) {
    const a = (i / 44) * Math.PI * 2;
    P.push([Math.round(Math.cos(a) * 7.5), 0, Math.round(Math.sin(a) * 7.5), i % 4 === 0 ? C.green : C.slate]);
  }
  return P;
}

/** centre a point cloud on the origin, dedupe, and sort for coherent morphs */
function prepare(points) {
  const seen = new Set();
  const out = [];
  for (const p of points) {
    const k = `${p[0]},${p[1]},${p[2]}`;
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(p);
  }
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (const [x, y, z] of out) {
    minX = Math.min(minX, x); maxX = Math.max(maxX, x);
    minY = Math.min(minY, y); maxY = Math.max(maxY, y);
    minZ = Math.min(minZ, z); maxZ = Math.max(maxZ, z);
  }
  const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2, cz = (minZ + maxZ) / 2;
  let radius = 0;
  const pts = out.map(([x, y, z, c]) => {
    const p = [x - cx, y - cy, z - cz, c];
    radius = Math.max(radius, Math.hypot(p[0], p[1], p[2]));
    return p;
  });
  // bottom-to-top, then around the vertical axis: voxels travel to "the same region" of the next shape
  pts.sort((a, b) => a[1] - b[1] || Math.atan2(a[2], a[0]) - Math.atan2(b[2], b[0]));
  return { pts, radius, bottom: minY - cy };
}

const SHAPES = [monogram(false), browser(), servers(), database(), neural(), phone(), hub(), monogram(true)].map(prepare);
export const VOXEL_COUNT = Math.max(...SHAPES.map((s) => s.pts.length));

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
/* GL                                                                  */
/* ------------------------------------------------------------------ */

const CUBE = (() => {
  const f = [
    [[1, 0, 0], [[.5, -.5, -.5], [.5, .5, -.5], [.5, .5, .5], [.5, -.5, .5]]],
    [[-1, 0, 0], [[-.5, -.5, .5], [-.5, .5, .5], [-.5, .5, -.5], [-.5, -.5, -.5]]],
    [[0, 1, 0], [[-.5, .5, -.5], [-.5, .5, .5], [.5, .5, .5], [.5, .5, -.5]]],
    [[0, -1, 0], [[-.5, -.5, .5], [-.5, -.5, -.5], [.5, -.5, -.5], [.5, -.5, .5]]],
    [[0, 0, 1], [[.5, -.5, .5], [.5, .5, .5], [-.5, .5, .5], [-.5, -.5, .5]]],
    [[0, 0, -1], [[-.5, -.5, -.5], [-.5, .5, -.5], [.5, .5, -.5], [.5, -.5, -.5]]],
  ];
  const out = [];
  for (const [n, q] of f) for (const i of [0, 1, 2, 0, 2, 3]) out.push(...q[i], ...n);
  return new Float32Array(out);
})();
const EDGES = (() => {
  const c = [-.5, .5], out = [];
  for (const y of c) for (const z of c) out.push(-.5, y, z, .5, y, z);
  for (const x of c) for (const z of c) out.push(x, -.5, z, x, .5, z);
  for (const x of c) for (const y of c) out.push(x, y, -.5, x, y, .5);
  return new Float32Array(out);
})();

const VS = `#version 300 es
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aN;
layout(location=2) in vec4 iPos;   // xyz + scale
layout(location=3) in vec3 iCol;
uniform mat4 uVP; uniform float uEdge;
out vec3 vN; out vec3 vC; out vec3 vW;
void main(){
  vec3 w = iPos.xyz + aPos * iPos.w * (0.9 + uEdge * 0.012);
  vW = w; vN = aN; vC = iCol;
  gl_Position = uVP * vec4(w, 1.0);
}`;

const FS = `#version 300 es
precision highp float;
in vec3 vN; in vec3 vC; in vec3 vW;
uniform vec3 uLight; uniform vec3 uEye; uniform vec3 uRim; uniform float uEdge;
out vec4 o;
void main(){
  if (uEdge > 0.5) { o = vec4(vC * 0.42 * 0.55, 0.55); return; }
  vec3 n = normalize(vN);
  vec3 v = normalize(uEye - vW);
  float d = max(dot(n, uLight), 0.0);
  float top = max(n.y, 0.0);
  float fres = pow(1.0 - max(dot(n, v), 0.0), 3.0);
  vec3 c = vC * (0.38 + 0.62 * d) + vC * top * 0.12 + uRim * fres * 0.35;
  o = vec4(c, 1.0);
}`;

const VS_PAD = `#version 300 es
layout(location=0) in vec2 aQ;
uniform mat4 uVP; uniform vec3 uCenter; uniform float uR;
out vec2 vQ;
void main(){ vQ = aQ; gl_Position = uVP * vec4(uCenter + vec3(aQ.x, 0.0, aQ.y) * uR, 1.0); }`;

const FS_PAD = `#version 300 es
precision mediump float;
in vec2 vQ; uniform vec3 uGlow; uniform float uTime; out vec4 o;
void main(){
  float r = length(vQ);
  if (r > 1.0) discard;
  float glow = pow(1.0 - r, 2.2) * 0.55;
  float ring1 = smoothstep(0.012, 0.0, abs(r - 0.62)) * 0.55;
  float ring2 = smoothstep(0.008, 0.0, abs(r - 0.86)) * 0.35;
  float ang = atan(vQ.y, vQ.x);
  float dash = step(0.5, fract(ang * 9.549 + uTime * 0.25)); // 60 dashes, slowly rotating
  ring2 *= dash;
  vec3 c = uGlow * glow + vec3(0.45, 0.79, 0.29) * (ring1 + ring2);
  float a = clamp(glow + ring1 + ring2, 0.0, 1.0);
  o = vec4(c, a);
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

const SCALE = 0.34; // world units per voxel

/**
 * @param {HTMLCanvasElement} canvas
 * @param {{ glow?: number[][] }} [opts] glow colour per state (8 entries)
 */
export function createVoxelEngine(canvas, opts = {}) {
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: "high-performance" });
  if (!gl) return null;
  let cube, pad;
  try {
    cube = program(gl, VS, FS);
    pad = program(gl, VS_PAD, FS_PAD);
  } catch (err) {
    console.warn("[voxel] WebGL setup failed, showing fallback:", err);
    return null;
  }

  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  const glowCols = opts.glow || [C.green, C.blue, C.green, C.indigo, C.red, C.teal, C.white, C.green];

  const N = VOXEL_COUNT;
  const inst = new Float32Array(N * 7); // pos3 scale1 col3
  // per-voxel stagger and scatter direction (stable)
  const delay = new Float32Array(N);
  const scatter = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    delay[i] = hash(i, 1.3, 7.1) * 0.45;
    const a = hash(i, 4.2, 2.2) * Math.PI * 2, b = hash(i, 9.1, 3.3) * 2 - 1;
    scatter[i * 3] = Math.cos(a) * Math.sqrt(1 - b * b);
    scatter[i * 3 + 1] = b * 0.6 + 0.4;
    scatter[i * 3 + 2] = Math.sin(a) * Math.sqrt(1 - b * b);
  }

  const buf = (data, usage = gl.STATIC_DRAW) => {
    const b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, data, usage);
    return b;
  };
  const cubeBuf = buf(CUBE), edgeBuf = buf(EDGES), instBuf = buf(inst.byteLength, gl.DYNAMIC_DRAW);
  const quadBuf = buf(new Float32Array([-1, -1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1]));

  const vao = (geom, normals) => {
    const v = gl.createVertexArray();
    gl.bindVertexArray(v);
    gl.bindBuffer(gl.ARRAY_BUFFER, geom);
    const stride = normals ? 24 : 12;
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, stride, 0);
    if (normals) {
      gl.enableVertexAttribArray(1);
      gl.vertexAttribPointer(1, 3, gl.FLOAT, false, stride, 12);
    } else {
      gl.disableVertexAttribArray(1);
      gl.vertexAttrib3f(1, 0, 1, 0);
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, instBuf);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 28, 0);
    gl.vertexAttribDivisor(2, 1);
    gl.enableVertexAttribArray(3);
    gl.vertexAttribPointer(3, 3, gl.FLOAT, false, 28, 16);
    gl.vertexAttribDivisor(3, 1);
    gl.bindVertexArray(null);
    return v;
  };
  const vaoCube = vao(cubeBuf, true), vaoEdge = vao(edgeBuf, false);
  const vaoPad = gl.createVertexArray();
  gl.bindVertexArray(vaoPad);
  gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindVertexArray(null);

  let target = 0, prog = 0, ptX = 0, ptY = 0, curX = 0, curY = 0;
  let visible = true, raf = 0, last = 0, time = 0, dead = false, cssW = 1, cssH = 1;

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    cssW = Math.max(1, r.width);
    cssH = Math.max(1, r.height);
    const dpr = Math.min(window.devicePixelRatio || 1, cssW < 640 ? 1.5 : 2);
    const w = Math.round(cssW * dpr), h = Math.round(cssH * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    kick();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  /** which two sculptures we are between, and how far */
  const stateAt = (p) => {
    const K = SHAPES.length - 1;
    if (p <= TIMELINE.center(0)) return [0, 0, 0];
    for (let k = 0; k < K; k++) {
      const a = TIMELINE.center(k), b = TIMELINE.center(k + 1);
      if (p <= b) return [k, k + 1, smooth(0.3, 0.8, (p - a) / (b - a))];
    }
    return [K, K, 0];
  };

  function frame(now) {
    raf = 0;
    if (dead) return;
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;
    time += reduceMotion ? 0 : dt;
    const k = reduceMotion ? 1 : 1 - Math.exp(-dt * 6);
    prog += (target - prog) * k;
    const kp = 1 - Math.exp(-dt * 3.5);
    curX += (ptX - curX) * kp;
    curY += (ptY - curY) * kp;

    const [ia, ib, m] = stateAt(prog);
    const A = SHAPES[ia], B = SHAPES[ib];
    const bob = Math.sin(time * 0.9) * 0.08;

    for (let i = 0; i < N; i++) {
      const pa = A.pts[i], pb = B.pts[i];
      const t = easeInOut(clamp((m - delay[i]) / 0.55));
      const fly = Math.sin(Math.PI * t);
      // missing voxels collapse into the core of their shape
      const ax = pa ? pa[0] : 0, ay = pa ? pa[1] : 0, az = pa ? pa[2] : 0;
      const bx = pb ? pb[0] : 0, by = pb ? pb[1] : 0, bz = pb ? pb[2] : 0;
      const sa = pa ? 1 : 0, sb = pb ? 1 : 0;
      const spread = 3.2 * fly;
      const o = i * 7;
      inst[o] = (ax + (bx - ax) * t + scatter[i * 3] * spread) * SCALE;
      inst[o + 1] = (ay + (by - ay) * t + scatter[i * 3 + 1] * spread) * SCALE + bob;
      inst[o + 2] = (az + (bz - az) * t + scatter[i * 3 + 2] * spread) * SCALE;
      inst[o + 3] = (sa + (sb - sa) * t) * (1 - 0.3 * fly) * SCALE;
      const ca = pa ? pa[3] : pb ? pb[3] : C.white, cb = pb ? pb[3] : ca;
      inst[o + 4] = ca[0] + (cb[0] - ca[0]) * t;
      inst[o + 5] = ca[1] + (cb[1] - ca[1]) * t;
      inst[o + 6] = ca[2] + (cb[2] - ca[2]) * t;
    }

    // camera
    const radius = (A.radius + (B.radius - A.radius) * m) * SCALE + 0.4;
    const bottom = (A.bottom + (B.bottom - A.bottom) * m) * SCALE;
    const aspect = cssW / cssH;
    const fovY = (26 * Math.PI) / 180;
    const fovX = 2 * Math.atan(Math.tan(fovY / 2) * aspect);
    const dist = Math.max((radius / Math.sin(Math.min(fovY, fovX) / 2)) * 1.08, 4);
    const yaw = -0.55 + Math.sin(time * 0.22) * 0.5 + curX * 0.35 + prog * 0.6;
    const pitch = 0.32 + Math.sin(time * 0.17) * 0.05 - curY * 0.12;
    const ty = -0.15;
    const eye = [Math.sin(yaw) * Math.cos(pitch) * dist, ty + Math.sin(pitch) * dist, Math.cos(yaw) * Math.cos(pitch) * dist];
    const vp = mul(perspective(fovY, aspect, 0.1, dist * 4), lookAt(eye, [0, ty, 0], [0, 1, 0]));
    const lx = Math.sin(yaw - 0.8), lz = Math.cos(yaw - 0.8);
    const L = [lx * 0.6, 0.75, lz * 0.6], ll = Math.hypot(...L);

    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    // pedestal glow (additive, under everything)
    gl.disable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.useProgram(pad.p);
    gl.uniformMatrix4fv(pad.u.uVP, false, vp);
    gl.uniform3f(pad.u.uCenter, 0, bottom - 0.45 + bob, 0);
    gl.uniform1f(pad.u.uR, radius * 1.05);
    const ga = glowCols[ia], gb = glowCols[ib];
    gl.uniform3f(pad.u.uGlow, ga[0] + (gb[0] - ga[0]) * m, ga[1] + (gb[1] - ga[1]) * m, ga[2] + (gb[2] - ga[2]) * m);
    gl.uniform1f(pad.u.uTime, time);
    gl.bindVertexArray(vaoPad);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    // voxels
    gl.disable(gl.BLEND);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.enable(gl.CULL_FACE);
    gl.bindBuffer(gl.ARRAY_BUFFER, instBuf);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, inst);
    gl.useProgram(cube.p);
    gl.uniformMatrix4fv(cube.u.uVP, false, vp);
    gl.uniform3f(cube.u.uLight, L[0] / ll, L[1] / ll, L[2] / ll);
    gl.uniform3fv(cube.u.uEye, eye);
    gl.uniform3f(cube.u.uRim, 0.45, 0.79, 0.29);
    gl.uniform1f(cube.u.uEdge, 0);
    gl.bindVertexArray(vaoCube);
    gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, N);
    gl.disable(gl.CULL_FACE);

    // crisp outlines
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.uniform1f(cube.u.uEdge, 1);
    gl.bindVertexArray(vaoEdge);
    gl.drawArraysInstanced(gl.LINES, 0, 24, N);
    gl.bindVertexArray(null);

    const settling = Math.abs(target - prog) > 0.0004 || Math.abs(ptX - curX) > 0.001 || Math.abs(ptY - curY) > 0.001;
    if (visible && !document.hidden && (settling || !reduceMotion)) kick();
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
  const onLost = (e) => {
    e.preventDefault();
    cancelAnimationFrame(raf);
    raf = 0;
  };
  canvas.addEventListener("webglcontextlost", onLost);
  resize();

  return {
    setProgress(v) {
      target = clamp(v);
      kick();
    },
    jump(v) {
      target = prog = clamp(v);
      kick();
    },
    setPointer(x, y) {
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
      canvas.removeEventListener("webglcontextlost", onLost);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}

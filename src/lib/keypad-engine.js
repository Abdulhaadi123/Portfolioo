// A small mechanical macropad rendered with plain WebGL2 (no three.js).
// Sculpted keycaps with printed legends sit on a navy aluminium case.
// Keys react to the pointer, to the visitor's real keyboard and to clicks.
// Frames are only drawn while something is moving, so an idle hero costs no GPU time.

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

// col/row in key units (1u = 1). w = width in units. tone: "light" | "navy" | "green"
export const KEYS = [
  { id: "esc", label: "esc", col: 0, row: 0, tone: "green", small: true, match: ["Escape"] },
  { id: "a", label: "A", col: 1, row: 0, tone: "navy", match: ["a", "A"] },
  { id: "h", label: "H", col: 2, row: 0, tone: "navy", match: ["h", "H"] },
  { id: "cmd", label: "⌘", col: 3, row: 0, tone: "light", match: ["Meta", "Control"] },
  { id: "braces", label: "{ }", col: 0, row: 1, tone: "light", match: ["{", "}", "[", "]"] },
  { id: "ai", label: "AI", col: 1, row: 1, tone: "light", match: ["i", "I"] },
  { id: "tag", label: "</>", col: 2, row: 1, tone: "light", match: ["<", ">", "/"] },
  { id: "db", label: "db", col: 3, row: 1, tone: "light", small: true, match: ["d", "D"] },
  { id: "git", label: "git", col: 0, row: 2, tone: "light", small: true, match: ["g", "G"] },
  { id: "opt", label: "⌥", col: 1, row: 2, tone: "light", match: ["Alt"] },
  { id: "enter", label: "hire ↵", col: 2, row: 2, w: 2, tone: "green", small: true, match: ["Enter"] },
];

const COLS = 4, ROWS = 3, PITCH = 1.0;

/* ------------------------------------------------------------------ */
/* Math                                                                */
/* ------------------------------------------------------------------ */

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const srgb = (h) => {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => Math.pow(c / 255, 2.2));
};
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
  return { m, right: [xx, xy, xz], up: [yx, yy, yz], fwd: [-zx, -zy, -zz] };
}
function mul(a, b) {
  const o = new Float32Array(16);
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++)
    o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
  return o;
}

/* ------------------------------------------------------------------ */
/* Meshes                                                              */
/* ------------------------------------------------------------------ */

/**
 * Rounded, optionally tapered box. Built from a subdivided cube whose points are pushed
 * onto a rounded-box surface, then welded so normals are smooth.
 * Local space: x/z centred, y from 0 (bottom) to height.
 */
function roundedBox({ hx, hz, height, r, taperX = 1, taperZ = 1, dish = 0, lean = 0, seg = 10 }) {
  const hy = height / 2;
  const verts = [], index = [], map = new Map();
  const faces = [
    [[1, 0, 0], [0, 0, -1], [0, 1, 0]],
    [[-1, 0, 0], [0, 0, 1], [0, 1, 0]],
    [[0, 1, 0], [1, 0, 0], [0, 0, -1]],
    [[0, -1, 0], [1, 0, 0], [0, 0, 1]],
    [[0, 0, 1], [1, 0, 0], [0, 1, 0]],
    [[0, 0, -1], [-1, 0, 0], [0, 1, 0]],
  ];
  const h = [hx, hy, hz];
  const inner = h.map((v) => v - r);
  for (const [n, u, v] of faces) {
    const ids = [];
    for (let j = 0; j <= seg; j++) {
      for (let i = 0; i <= seg; i++) {
        const a = (i / seg) * 2 - 1, b = (j / seg) * 2 - 1;
        // ease subdivision towards the edges so the rounded corners get the vertices
        const ea = Math.sign(a) * Math.pow(Math.abs(a), 0.6), eb = Math.sign(b) * Math.pow(Math.abs(b), 0.6);
        const q = [0, 1, 2].map((k) => (n[k] + u[k] * ea + v[k] * eb) * h[k]);
        const c = q.map((x, k) => clamp(x, -inner[k], inner[k]));
        const d = q.map((x, k) => x - c[k]);
        const dl = Math.hypot(...d) || 1;
        let p = c.map((x, k) => x + (d[k] / dl) * r);
        // y to 0..height
        const t = (p[1] + hy) / height;
        p = [p[0] * (1 + (taperX - 1) * t), p[1] + hy, p[2] * (1 + (taperZ - 1) * t) + lean * t];
        if (dish && t > 0.97) {
          const dx = p[0] / (hx * taperX), dz = (p[2] - lean) / (hz * taperZ);
          p[1] -= dish * Math.max(0, 1 - dx * dx * 0.9 - dz * dz * 0.35);
        }
        const key = p.map((x) => x.toFixed(4)).join(",");
        let id = map.get(key);
        if (id === undefined) {
          id = verts.length / 3;
          map.set(key, id);
          verts.push(...p);
        }
        ids.push(id);
      }
    }
    for (let j = 0; j < seg; j++) {
      for (let i = 0; i < seg; i++) {
        const a = ids[j * (seg + 1) + i], b = ids[j * (seg + 1) + i + 1];
        const c = ids[(j + 1) * (seg + 1) + i], d = ids[(j + 1) * (seg + 1) + i + 1];
        index.push(a, b, d, a, d, c);
      }
    }
  }
  // smooth normals
  const nrm = new Float32Array(verts.length);
  for (let k = 0; k < index.length; k += 3) {
    const [a, b, c] = [index[k] * 3, index[k + 1] * 3, index[k + 2] * 3];
    const e1 = [verts[b] - verts[a], verts[b + 1] - verts[a + 1], verts[b + 2] - verts[a + 2]];
    const e2 = [verts[c] - verts[a], verts[c + 1] - verts[a + 1], verts[c + 2] - verts[a + 2]];
    const fn = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
    for (const v of [a, b, c]) { nrm[v] += fn[0]; nrm[v + 1] += fn[1]; nrm[v + 2] += fn[2]; }
  }
  // make sure normals point outward (winding differs per face orientation)
  const cy = hy;
  for (let v = 0; v < nrm.length; v += 3) {
    const l = Math.hypot(nrm[v], nrm[v + 1], nrm[v + 2]) || 1;
    let n0 = nrm[v] / l, n1 = nrm[v + 1] / l, n2 = nrm[v + 2] / l;
    const out = verts[v] * n0 + (verts[v + 1] - cy) * n1 + (verts[v + 2] - lean / 2) * n2;
    if (out < 0) { n0 = -n0; n1 = -n1; n2 = -n2; }
    nrm[v] = n0; nrm[v + 1] = n1; nrm[v + 2] = n2;
  }
  const inter = new Float32Array((verts.length / 3) * 6);
  for (let v = 0, o = 0; v < verts.length; v += 3, o += 6) {
    inter[o] = verts[v]; inter[o + 1] = verts[v + 1]; inter[o + 2] = verts[v + 2];
    inter[o + 3] = nrm[v]; inter[o + 4] = nrm[v + 1]; inter[o + 5] = nrm[v + 2];
  }
  return { data: inter, index: new Uint16Array(index), top: { hx: hx * taperX, hz: hz * taperZ, lean } };
}

/* ------------------------------------------------------------------ */
/* Shaders                                                             */
/* ------------------------------------------------------------------ */

const VS = `#version 300 es
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aN;
uniform mat4 uVP;
uniform vec3 uOffset;
out vec3 vW; out vec3 vN; out vec3 vL;
void main(){
  vec3 w = aPos + uOffset;
  vW = w; vN = aN; vL = aPos;
  gl_Position = uVP * vec4(w, 1.0);
}`;

const FS = `#version 300 es
precision highp float;
in vec3 vW; in vec3 vN; in vec3 vL;
uniform vec3 uEye;
uniform vec3 uBase;       // linear albedo
uniform vec3 uInk;        // linear legend colour
uniform float uSpec;      // specular strength
uniform float uGloss;     // shininess
uniform float uHeight;    // local height of the part
uniform vec4 uTop;        // legend half-width, half-depth, z offset (lean), has legend
uniform vec4 uCell;       // atlas rect: x, y, w, h
uniform float uHover;
uniform sampler2D uAtlas;
out vec4 o;

void main(){
  vec3 n = normalize(vN);
  vec3 v = normalize(uEye - vW);
  vec3 L1 = normalize(vec3(-0.45, 0.85, 0.35));   // key light, upper left
  vec3 L2 = normalize(vec3(0.7, 0.35, -0.2));     // cool fill from the right
  vec3 base = uBase;

  // printed legend on the top surface
  if (uTop.w > 0.5 && n.y > 0.55) {
    vec2 uv = vec2(vL.x / uTop.x, (vL.z - uTop.z) / uTop.y);
    uv = uv * 0.5 + 0.5;
    if (uv.x > 0.0 && uv.x < 1.0 && uv.y > 0.0 && uv.y < 1.0) {
      float ink = texture(uAtlas, uCell.xy + uv * uCell.zw).r;
      base = mix(base, uInk, ink);
    }
  }

  // hemisphere ambient: warm sky, navy bounce from the case/table
  vec3 sky = vec3(1.0, 0.98, 0.95), ground = vec3(0.30, 0.36, 0.42);
  vec3 amb = mix(ground, sky, n.y * 0.5 + 0.5) * 0.42;
  float d1 = max(dot(n, L1), 0.0), d2 = max(dot(n, L2), 0.0);
  // soft occlusion towards the bottom of each part
  float ao = mix(0.55, 1.0, smoothstep(0.0, uHeight * 0.75, vL.y));
  vec3 c = base * (amb * ao + vec3(1.0, 0.97, 0.92) * d1 * 0.78 + vec3(0.75, 0.85, 1.0) * d2 * 0.22);
  vec3 h = normalize(L1 + v);
  c += vec3(1.0) * pow(max(dot(n, h), 0.0), uGloss) * uSpec * (0.6 + 0.4 * d1);
  float fres = pow(1.0 - max(dot(n, v), 0.0), 4.0);
  c += vec3(0.9, 0.95, 1.0) * fres * 0.06;
  c += vec3(0.45, 0.79, 0.29) * uHover * 0.06;
  // tone map + gamma
  c = c / (1.0 + c * 0.15);
  o = vec4(pow(c, vec3(1.0 / 2.2)), 1.0);
}`;

const VS_SHADOW = `#version 300 es
layout(location=0) in vec2 aQ;
uniform mat4 uVP; uniform vec4 uRect; uniform float uY;
out vec2 vQ;
void main(){ vQ = aQ; gl_Position = uVP * vec4(uRect.x + aQ.x * uRect.z, uY, uRect.y + aQ.y * uRect.w, 1.0); }`;

const FS_SHADOW = `#version 300 es
precision mediump float;
in vec2 vQ; uniform float uAlpha; uniform float uSoft; uniform vec3 uTint; out vec4 o;
void main(){
  vec2 q = abs(vQ);
  float d = length(max(q - vec2(1.0 - uSoft), 0.0)) / uSoft;
  float a = (1.0 - smoothstep(0.0, 1.0, d)) * uAlpha;
  o = vec4(uTint * a, a);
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
 * @param {{ onActivate?: (id:string) => void, fontFamily?: string }} [opts]
 */
export function createKeypad(canvas, opts = {}) {
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: true, premultipliedAlpha: true });
  if (!gl) return null;
  let main, shadow;
  try {
    main = program(gl, VS, FS);
    shadow = program(gl, VS_SHADOW, FS_SHADOW);
  } catch (err) {
    console.warn("[keypad] WebGL setup failed:", err);
    return null;
  }
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

  /* ---------- meshes ---------- */
  const CAP_H = 0.5;
  const capSpec = { hz: 0.45, height: CAP_H, r: 0.085, taperX: 0.8, taperZ: 0.78, dish: 0.035, lean: -0.04 };
  const cap1 = roundedBox({ ...capSpec, hx: 0.45 });
  const cap2 = roundedBox({ ...capSpec, hx: 0.95, taperX: 0.9 });
  const caseW = COLS * PITCH + 0.5, caseD = ROWS * PITCH + 0.5, caseH = 0.42;
  const casing = roundedBox({ hx: caseW / 2, hz: caseD / 2, height: caseH, r: 0.16, seg: 12 });
  const plate = roundedBox({ hx: COLS * PITCH / 2 + 0.02, hz: ROWS * PITCH / 2 + 0.02, height: 0.06, r: 0.03, seg: 4 });
  // raised walls so the keys sit *inside* the case like a real macropad
  const WALL_T = 0.17, WALL_H = 0.4;
  const wallX = roundedBox({ hx: caseW / 2, hz: WALL_T / 2, height: WALL_H, r: 0.07, seg: 8 });
  const wallZ = roundedBox({ hx: WALL_T / 2, hz: caseD / 2, height: WALL_H, r: 0.07, seg: 8 });

  function upload(mesh) {
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const vb = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vb);
    gl.bufferData(gl.ARRAY_BUFFER, mesh.data, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12);
    const ib = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.index, gl.STATIC_DRAW);
    gl.bindVertexArray(null);
    return { vao, count: mesh.index.length, top: mesh.top };
  }
  const G = { cap1: upload(cap1), cap2: upload(cap2), casing: upload(casing), plate: upload(plate), wallX: upload(wallX), wallZ: upload(wallZ) };
  const quad = gl.createVertexArray();
  gl.bindVertexArray(quad);
  const qb = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, qb);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindVertexArray(null);

  /* ---------- legend atlas ---------- */
  const CELL = 256, PER_ROW = 4;
  const atlasCanvas = document.createElement("canvas");
  atlasCanvas.width = CELL * PER_ROW;
  atlasCanvas.height = CELL * Math.ceil(KEYS.length / PER_ROW);
  const tex = gl.createTexture();
  const drawAtlas = (family) => {
    const ctx = atlasCanvas.getContext("2d");
    ctx.clearRect(0, 0, atlasCanvas.width, atlasCanvas.height);
    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    KEYS.forEach((k, i) => {
      const cx = (i % PER_ROW) * CELL + CELL / 2, cy = Math.floor(i / PER_ROW) * CELL + CELL / 2;
      ctx.font = `${k.small ? 500 : 600} ${k.small ? 58 : 96}px ${family}`;
      ctx.fillText(k.label, cx, cy + 4);
    });
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlasCanvas);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    kick();
  };

  /* ---------- palette (linear) ---------- */
  const PAL = {
    light: { base: srgb("#ebe8e1"), ink: srgb("#2b2f35"), spec: 0.16, gloss: 28 },
    navy: { base: srgb("#22425f"), ink: srgb("#f1efe9"), spec: 0.22, gloss: 34 },
    green: { base: srgb("#73c94a"), ink: srgb("#16220f"), spec: 0.18, gloss: 30 },
    casing: { base: srgb("#26496a"), ink: [0, 0, 0], spec: 0.45, gloss: 55 },
    plate: { base: srgb("#142c41"), ink: [0, 0, 0], spec: 0.2, gloss: 40 },
  };

  /* ---------- key state ---------- */
  const state = KEYS.map((k, i) => {
    const w = k.w || 1;
    return {
      ...k,
      w,
      x: (k.col + w / 2 - COLS / 2) * PITCH,
      z: (k.row + 0.5 - ROWS / 2) * PITCH,
      press: 0, // current 0..1
      want: 0, // target
      hold: 0, // seconds left held down
      drop: reduceMotion ? 0 : 1.6 + i * 0.07, // intro drop height
      dropV: 0,
      atlas: [((i % PER_ROW) * CELL) / atlasCanvas.width, (Math.floor(i / PER_ROW) * CELL) / atlasCanvas.height, CELL / atlasCanvas.width, CELL / atlasCanvas.height],
    };
  });
  const byKey = new Map();
  state.forEach((s) => s.match?.forEach((m) => byKey.set(m, s)));

  /* ---------- runtime ---------- */
  let raf = 0, last = 0, dead = false, visible = true;
  let cssW = 1, cssH = 1;
  let ptX = 0, ptY = 0, curX = 0, curY = 0;
  let hover = null;
  let vpCache = null, eyeCache = [0, 0, 0], camCache = null;
  const introStart = performance.now();

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    cssW = Math.max(1, r.width);
    cssH = Math.max(1, r.height);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(cssW * dpr), h = Math.round(cssH * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    kick();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  let idle = 0;
  const startIdle = () => {
    if (reduceMotion || idle) return;
    const a = () => state.find((s) => s.id === "a"), h = () => state.find((s) => s.id === "h");
    idle = setInterval(() => {
      if (document.hidden) return;
      tap(a(), 0.1);
      setTimeout(() => !dead && tap(h(), 0.1), 180);
    }, 6000);
  };
  const stopIdle = () => {
    clearInterval(idle);
    idle = 0;
  };

  const tap = (s, holdFor = 0.12) => {
    if (!s) return;
    s.want = 1;
    s.hold = holdFor;
    kick();
  };

  function frame(now) {
    raf = 0;
    if (dead) return;
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;
    let moving = false;

    // intro: keys drop onto the plate with a little bounce
    for (const s of state) {
      if (s.drop > 0 || Math.abs(s.dropV) > 0.01) {
        const startAt = introStart + 250;
        if (now > startAt) {
          s.dropV -= 18 * dt;
          s.drop += s.dropV * dt;
          if (s.drop < 0) {
            s.drop = 0;
            s.dropV = Math.abs(s.dropV) > 1 ? -s.dropV * 0.28 : 0;
          }
        }
        moving = true;
      }
      if (s.hold > 0) {
        s.hold -= dt;
        if (s.hold <= 0) s.want = s === hover ? 0.32 : 0;
        moving = true;
      }
      const target = s.hold > 0 ? 1 : s === hover ? Math.max(s.want, 0.32) : s.want;
      const k = 1 - Math.exp(-dt * (target > s.press ? 38 : 16));
      s.press += (target - s.press) * k;
      if (Math.abs(target - s.press) > 0.002) moving = true;
    }

    const kp = 1 - Math.exp(-dt * 5);
    curX += (ptX - curX) * kp;
    curY += (ptY - curY) * kp;
    if (Math.abs(ptX - curX) > 0.0005 || Math.abs(ptY - curY) > 0.0005) moving = true;

    // camera: a three-quarter product shot, nudged by the pointer
    const aspect = cssW / cssH;
    const fovY = (28 * Math.PI) / 180;
    const fovX = 2 * Math.atan(Math.tan(fovY / 2) * aspect);
    const R = Math.hypot(caseW, caseD) / 2 + 0.25;
    const dist = (R / Math.sin(Math.min(fovY, fovX) / 2)) * 0.98;
    const yaw = -0.42 + curX * 0.1;
    const pitch = 0.86 - curY * 0.06;
    const target = [0.05, 0.1, 0.1];
    const eye = [target[0] + Math.sin(yaw) * Math.cos(pitch) * dist, target[1] + Math.sin(pitch) * dist, target[2] + Math.cos(yaw) * Math.cos(pitch) * dist];
    const cam = lookAt(eye, target, [0, 1, 0]);
    const vp = mul(perspective(fovY, aspect, 0.1, dist * 3), cam.m);
    vpCache = vp;
    eyeCache = eye;
    camCache = { ...cam, fovY, aspect };

    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    // soft table shadow under the case (multiply-ish via premultiplied alpha)
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.disable(gl.DEPTH_TEST);
    gl.useProgram(shadow.p);
    gl.uniformMatrix4fv(shadow.u.uVP, false, vp);
    gl.bindVertexArray(quad);
    gl.uniform3f(shadow.u.uTint, 0.07, 0.1, 0.14);
    gl.uniform1f(shadow.u.uY, -0.001);
    gl.uniform4f(shadow.u.uRect, 0.35, 0.25, caseW / 2 + 0.7, caseD / 2 + 0.6);
    gl.uniform1f(shadow.u.uSoft, 0.55);
    gl.uniform1f(shadow.u.uAlpha, 0.22);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    gl.uniform4f(shadow.u.uRect, 0.08, 0.06, caseW / 2 + 0.12, caseD / 2 + 0.12);
    gl.uniform1f(shadow.u.uSoft, 0.35);
    gl.uniform1f(shadow.u.uAlpha, 0.35);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    // solids
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.disable(gl.BLEND);
    gl.enable(gl.CULL_FACE);
    gl.cullFace(gl.BACK);
    gl.useProgram(main.p);
    gl.uniformMatrix4fv(main.u.uVP, false, vp);
    gl.uniform3fv(main.u.uEye, eye);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.uniform1i(main.u.uAtlas, 0);

    const draw = (g, pal, off, height, legend = null, hov = 0) => {
      gl.uniform3fv(main.u.uBase, pal.base);
      gl.uniform3fv(main.u.uInk, pal.ink);
      gl.uniform1f(main.u.uSpec, pal.spec);
      gl.uniform1f(main.u.uGloss, pal.gloss);
      gl.uniform1f(main.u.uHeight, height);
      gl.uniform3fv(main.u.uOffset, off);
      gl.uniform1f(main.u.uHover, hov);
      if (legend) {
        // legends share one scale (the 1u top) so wide keys don't stretch the text
        gl.uniform4f(main.u.uTop, G.cap1.top.hx * 0.92, G.cap1.top.hz * 0.92, g.top.lean, 1);
        gl.uniform4fv(main.u.uCell, legend);
      } else gl.uniform4f(main.u.uTop, 1, 1, 0, 0);
      gl.bindVertexArray(g.vao);
      gl.drawElements(gl.TRIANGLES, g.count, gl.UNSIGNED_SHORT, 0);
    };

    // face culling is unreliable for the welded mesh winding; draw double-sided
    gl.disable(gl.CULL_FACE);
    draw(G.casing, PAL.casing, [0, 0, 0], caseH);
    draw(G.plate, PAL.plate, [0, caseH - 0.04, 0], 0.06);
    const wy = caseH - 0.17; // overlaps the base so case and walls read as one body
    draw(G.wallX, PAL.casing, [0, wy, -(caseD - WALL_T) / 2], WALL_H);
    draw(G.wallX, PAL.casing, [0, wy, (caseD - WALL_T) / 2], WALL_H);
    draw(G.wallZ, PAL.casing, [-(caseW - WALL_T) / 2, wy, 0], WALL_H);
    draw(G.wallZ, PAL.casing, [(caseW - WALL_T) / 2, wy, 0], WALL_H);
    const keyBase = caseH + 0.03;
    for (const s of state) {
      const y = keyBase - s.press * 0.13 + s.drop;
      const g = s.w > 1 ? G.cap2 : G.cap1;
      draw(g, PAL[s.tone], [s.x, y, s.z], CAP_H, s.atlas, s === hover ? 1 : 0);
    }
    gl.bindVertexArray(null);

    if (visible && !document.hidden && moving) kick();
  }

  function kick() {
    if (!raf && !dead) raf = requestAnimationFrame(frame);
  }

  /* ---------- picking ---------- */
  const pick = (clientX, clientY) => {
    if (!camCache) return null;
    const r = canvas.getBoundingClientRect();
    const nx = ((clientX - r.left) / r.width) * 2 - 1, ny = 1 - ((clientY - r.top) / r.height) * 2;
    const t = Math.tan(camCache.fovY / 2);
    const d = [0, 1, 2].map((k) => camCache.fwd[k] + camCache.right[k] * nx * t * camCache.aspect + camCache.up[k] * ny * t);
    const o = eyeCache;
    let best = null, bestT = Infinity;
    const top = caseH + 0.03 + CAP_H;
    for (const s of state) {
      const hw = (s.w * PITCH) / 2 - 0.04;
      const min = [s.x - hw, caseH, s.z - 0.46], max = [s.x + hw, top, s.z + 0.46];
      let t0 = -Infinity, t1 = Infinity;
      for (let k = 0; k < 3; k++) {
        const inv = 1 / d[k];
        let a = (min[k] - o[k]) * inv, b = (max[k] - o[k]) * inv;
        if (a > b) [a, b] = [b, a];
        t0 = Math.max(t0, a);
        t1 = Math.min(t1, b);
      }
      if (t1 >= t0 && t0 > 0 && t0 < bestT) {
        bestT = t0;
        best = s;
      }
    }
    return best;
  };

  const onMove = (e) => {
    if (!visible) return;
    const r = canvas.getBoundingClientRect();
    ptX = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1.5, 1.5);
    ptY = clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1.5, 1.5);
    const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    const h = inside ? pick(e.clientX, e.clientY) : null;
    if (h !== hover) {
      hover = h;
      canvas.style.cursor = h ? "pointer" : "";
    }
    kick();
  };
  const onLeave = () => {
    hover = null;
    canvas.style.cursor = "";
    kick();
  };
  const onDown = (e) => {
    const s = pick(e.clientX, e.clientY);
    if (!s) return;
    tap(s, 0.16);
    opts.onActivate?.(s.id);
  };
  const onKey = (e) => {
    if (!visible || e.repeat) return;
    const el = document.activeElement;
    if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable)) return;
    const s = byKey.get(e.key);
    if (s) tap(s, 0.14);
  };
  const fine = window.matchMedia("(pointer: fine)").matches;
  if (fine) window.addEventListener("pointermove", onMove, { passive: true });
  canvas.addEventListener("pointerleave", onLeave);
  canvas.addEventListener("pointerdown", onDown);
  window.addEventListener("keydown", onKey);
  const onVis = () => {
    if (!document.hidden) {
      last = 0;
      kick();
    }
  };
  document.addEventListener("visibilitychange", onVis);

  // draw the legends now with a fallback, again once the page font is ready
  const family = opts.fontFamily || "ui-sans-serif, system-ui, sans-serif";
  drawAtlas(family);
  document.fonts?.ready.then(() => !dead && drawAtlas(family));
  resize();
  startIdle();

  return {
    setVisible(v) {
      visible = v;
      if (v) {
        last = 0;
        startIdle();
        kick();
      } else stopIdle();
    },
    press(id) {
      tap(state.find((s) => s.id === id), 0.14);
    },
    destroy() {
      dead = true;
      stopIdle();
      cancelAnimationFrame(raf);
      ro.disconnect();
      if (fine) window.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("visibilitychange", onVis);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}

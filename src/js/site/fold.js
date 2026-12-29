// A piece cut from blue paper that folds up off the page once, as the page opens, and then floats: it rises and settles
// over its own shadow, sways and turns a little as paper does in moving air, and leans to the pointer (29 December 2026;
// DESIGN.md, "The cut piece"). The home page has slides of solid
// objects instead (hero.js).
//
//   <div class="cut" data-fold="sickle"><img src="/assets/paper/cut-sickle-900.webp" …></div>
//
// The picture inside is the finished piece, drawn by this same file (scripts/paper-stills.mjs), and it is what stays for a
// reader who has asked for less motion or to save data, and wherever WebGL2 is missing, slow or lost. Nothing
// follows the scroll, and nothing is drawn while the piece is out of view.
//
// How it is drawn: one grid of points covers the piece's square. Each shape below gives, for a point, how far it is
// from the cut (negative inside) and how high the paper stands there. The shadow is the same grid laid on the page
// once for each of a few points on the sun, so it is sharp where the paper touches and soft where it is high.

const SHAPES = `
uniform int uShape; uniform float uLift, uFloat, uTurn; uniform vec2 uLean;
float seg(vec2 p, vec2 a, vec2 b, float ra, float rb){ vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0., 1.); return length(pa - ba * h) - mix(ra, rb, h); }
float join(float a, float b, float k){ float h = max(k - abs(a - b), 0.) / k; return min(a, b) - h * h * k * .25; }
vec2 turn(vec2 p, float a){ float c = cos(a), s = sin(a); return vec2(c * p.x + s * p.y, c * p.y - s * p.x); }
float flap(vec2 q){ return (q.y - .25 + .8 * abs(q.x)) * .78; } // the envelope's: negative on it
// x: distance from the cut; y: height, at full lift.
vec2 piece(vec2 p){
  p = turn(p, uTurn);
  if (uShape == 0) { // a sickled cell: a crescent folded along its spine, both points up
    vec2 q = turn(p + vec2(1.62, -.3), -.2); float a = 1.08, th = atan(q.y, q.x), t = clamp(th, -a, a), s = t / a;
    float w = .56 * pow(max(1. - s * s, 0.), .72) + .02, d = length(q - 2.38 * vec2(cos(t), sin(t))) - w;
    float e = clamp(th / a, -1.25, 1.25), v = (length(q) - 2.38) / .56, b = 1. - min(abs(e), 1.);
    return vec2(d, .4 + (e < 0. ? 1.15 : 1.05) * pow(abs(e), 2.4) + .06 * (1. - v * v) * smoothstep(0., .75, b + .15) + .2 * (1. - abs(v)) * smoothstep(0., .6, b));
  }
  if (uShape == 1) { // a pale cell: all rim, tipped up on one side
    float an = atan(p.y, p.x), r = length(p) / (1. + .03 * sin(an * 2. + .6) + .02 * sin(an * 3. + 2.)), v = (r - 1.42) / .5;
    return vec2(max(r - 1.92, .92 - r), .22 + .62 * smoothstep(-1.9, 1.9, dot(p, vec2(.82, -.57))) + .24 * max(1. - v * v, 0.));
  }
  if (uShape == 2) { // a nerve cell and its long arm
    float d = length(p - vec2(-.55, -.75)) - .52;
    d = join(d, seg(p, vec2(-.55, -.75), vec2(-1.75, -1.55), .24, .05), .34); d = join(d, seg(p, vec2(-.55, -.75), vec2(-.35, -2.05), .24, .05), .34);
    d = join(d, seg(p, vec2(-.55, -.75), vec2(.85, -1.6), .24, .05), .34); d = join(d, seg(p, vec2(-.55, -.75), vec2(-1.95, -.2), .24, .05), .34);
    d = join(d, seg(p, vec2(-.55, -.75), vec2(.3, .65), .27, .15), .4); d = join(d, seg(p, vec2(.3, .65), vec2(1.05, 1.35), .15, .13), .12);
    d = join(d, seg(p, vec2(1.05, 1.35), vec2(1.95, 1.4), .12, .05), .22); d = join(d, seg(p, vec2(1.05, 1.35), vec2(1.2, 2.1), .12, .05), .22);
    float r = length(p - vec2(-.2, -.1)), m = clamp(-d / .5, 0., 1.); return vec2(d, .26 + .15 * r * r + .3 * m * (2. - m));
  }
  if (uShape == 3) { // a sample card, four circles cut out of it, its corner curling up
    vec2 q = turn(p, .16), b = abs(q) - vec2(1.98, 1.28); float d = length(max(b, 0.)) + min(max(b.x, b.y), 0.) - .12;
    for (int i = 0; i < 4; i++) d = max(d, .3 - length(q - vec2(-1.44 + .96 * float(i), .42)));
    float c = max(dot(q - vec2(.25, -.1), vec2(.77, -.64)), 0.), k = max(dot(q + vec2(1.1, -.4), vec2(-.8, .6)), 0.); return vec2(d, .14 + .27 * c * c + .22 * k * k);
  }
  if (uShape == 4) { // three petals on one centre, each folded down its middle
    float d = 9., z = 0.; for (int i = 0; i < 3; i++) { vec2 q = turn(p - vec2(0., .42), -1.5708 + 2.0944 * float(i)); float s = clamp(q.x / 2.05, 0., 1.), w = .86 * pow(max(1. - pow(abs(s - .62) / (s < .62 ? .62 : .38), 2.2), 0.), .55) + .02, e = max(abs(q.y) - w, max(-q.x, q.x - 2.05)); if (e < d) { d = e; z = .2 + .95 * pow(s, 1.9) + .3 * abs(q.y); } }
    return vec2(min(d, length(p - vec2(0., .42)) - .17), z);
  }
  // an envelope, its flap not yet pressed down
  vec2 q = turn(p, -.1), b = abs(q) - vec2(1.98, 1.3); float d = length(max(b, 0.)) + min(max(b.x, b.y), 0.) - .07;
  float t = clamp((q.y + 1.37) / 1.62, 0., 1.); return vec2(d, .12 + .07 * q.x * q.x + .2 * smoothstep(.05, -.3, flap(q)) * t);
}
const vec2 OFF = vec2(.6, .5); // how far the piece stands from the middle of its square
const float VIEW = .14;               // the page is seen from a little below, as a sheet on a table is
float high(vec2 p){ return max((piece(p).y + dot(p, uLean) + uFloat) * uLift, .004); } // uFloat: how far the whole piece has risen off the sheet
`;
const GRID = `#version 300 es
precision highp float; precision highp int;
in vec2 aAt; uniform float uSpan; uniform vec3 uSun; uniform bool uFlat; out vec2 vP; out float vZ;
${SHAPES}
void main(){ vec2 p = aAt * uSpan * .5 * .94; float z = high(p); vP = p; vZ = z; vec2 s = (uFlat ? p - uSun.xy / uSun.z * z : p + vec2(0., -VIEW * z)) - OFF; gl_Position = vec4(s.x, -s.y, 0., uSpan * .5); }`;
const SHADOW = `#version 300 es
precision highp float; precision highp int;
in vec2 vP; uniform float uPart; out vec4 o;
${SHAPES}
void main(){ o = vec4(uPart * (1. - smoothstep(-.02, .02, piece(vP).x))); }`;
const PAPER = `#version 300 es
precision highp float; precision highp int;
in vec2 vP; in float vZ; uniform vec3 uSun, uColour; uniform float uPx; out vec4 o;
${SHAPES}
float h21(vec2 p){ uvec2 q = uvec2(ivec2(p) + 4096) * uvec2(1597334677u, 3812015801u); uint n = (q.x ^ q.y) * 1597334677u; n ^= n >> 15u; n *= 2246822519u; n ^= n >> 13u; return float(n) / 4294967296.; }
float vn(vec2 p){ vec2 i = floor(p), f = p - i; f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float grain(vec2 p){ return vn(p * 38.) * .5 + vn(p * 77. + 9.) * .3 + vn(p * 9. + 31.) * .35; }
void main(){
  float d = piece(vP).x, a = 1. - smoothstep(-uPx, uPx, d); if (a <= 0.) discard;
  const vec2 e = vec2(.012, 0.); vec2 g = vec2(high(vP + e.xy) - high(vP - e.xy), high(vP + e.yx) - high(vP - e.yx)) / (2. * e.x);
  const vec2 f = vec2(.01, 0.); float c = grain(vP); g += vec2(grain(vP + f.xy) - c, grain(vP + f.yx) - c) / f.x * .0042;
  vec3 n = normalize(vec3(-g, 1.)); const vec3 amb = vec3(.65, .535, .455);
  float sun = max(dot(n, uSun), 0.) / uSun.z; vec3 light = (1. - amb) * min(sun, 1.55) + amb * (.8 + .2 * n.z + .16 * dot(n.xy, normalize(uSun.xy)));
  vec3 base = mix(uColour, vec3(.47, .66, .89), .55 * smoothstep(-.045, -.008, d)); base = pow(base, vec3(2.2)) * (1. + .13 * (c - .57));
  if (uShape == 5) { float v = flap(turn(vP, uTurn - .1)); light *= 1. - .42 * uLift * exp(-max(v, 0.) / .16) * step(0., v); base = mix(base, base * 1.35 + .05, .5 * smoothstep(-.05, -.02, v) * step(v, 0.)); } // the flap's shade on what is under it, and its cut edge
  o = vec4(pow(min(base * light * 1.04, vec3(1.)), vec3(1. / 2.2)) * a, a);
}`;
const LAY = `#version 300 es
void main(){ vec2 v = vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.); gl_Position = vec4(v, 0., 1.); }`;
// Shade on paper is the paper's own colour with the sun taken out of it: a warm brown, laid over it.
const SHADE = `#version 300 es
precision highp float; uniform sampler2D uMap; uniform vec2 uRes; out vec4 o;
void main(){ vec2 u = gl_FragCoord.xy / uRes, t = 1.1 / vec2(textureSize(uMap, 0)); float s = 0.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) s += texture(uMap, u + vec2(x, y) * t).r; float a = min(s / 9., 1.) * .47; o = vec4(vec3(.49, .27, .13) * a, a); }`;

export const KINDS = ['sickle', 'cell', 'nerve', 'card', 'petals', 'envelope'];
const SPAN = 7; // the square's side, in the shapes' own units; the piece stands up and to the left of its middle, for its shadow falls down and to the right
const CELLS = 72; // the grid, to a side
const SUNS = 28; // points on the sun
const SUN = (() => { const el = 33 * Math.PI / 180; const az = -136 * Math.PI / 180; return [Math.cos(el) * Math.cos(az), Math.cos(el) * Math.sin(az), Math.sin(el)]; })();
const BLUE = [0x3c / 255, 0x78 / 255, 0xbe / 255];

// Draws one shape on a canvas: draw(lift, leanX, leanY, float, turn). Null where WebGL2 is missing or a shader does not build.
export function paper(canvas, kind, options = {}) {
  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: true, depth: true, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true, ...options });
  if (!gl) return null;
  const program = (vertex, fragment) => {
    const p = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) { const s = gl.createShader(type); gl.shaderSource(s, source); gl.compileShader(s); gl.attachShader(p, s); }
    gl.bindAttribLocation(p, 0, 'aAt'); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
    const at = {}; return { p, at: (name) => (at[name] ??= gl.getUniformLocation(p, name)) };
  };
  const shadow = program(GRID, SHADOW); const sheet = program(GRID, PAPER); const shade = program(LAY, SHADE);
  if (!shadow || !sheet || !shade) return null;

  const points = []; const faces = []; const row = CELLS + 1;
  for (let y = 0; y <= CELLS; y += 1) for (let x = 0; x <= CELLS; x += 1) points.push((x / CELLS) * 2 - 1, (y / CELLS) * 2 - 1);
  for (let y = 0; y < CELLS; y += 1) for (let x = 0; x < CELLS; x += 1) { const i = y * row + x; faces.push(i, i + 1, i + row, i + 1, i + row + 1, i + row); }
  const grid = gl.createVertexArray(); const none = gl.createVertexArray();
  gl.bindVertexArray(grid);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(faces), gl.STATIC_DRAW);
  gl.bindVertexArray(none);

  // The shadow is gathered at a third of the size: it is soft, and it is read back smoothed.
  const map = gl.createTexture(); const frame = gl.createFramebuffer(); let side = 0;
  const suns = Array.from({ length: SUNS }, (_, i) => { const r = 0.15 * Math.sqrt((i + 0.5) / SUNS); const a = i * 2.39996; return [SUN[0] + r * Math.cos(a), SUN[1] + r * Math.sin(a), SUN[2]]; });

  return {
    gl,
    size(px) {
      if (canvas.width !== px) { canvas.width = px; canvas.height = px; }
      side = Math.max(96, Math.round(px / 3));
      gl.bindTexture(gl.TEXTURE_2D, map); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, side, side, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      gl.bindFramebuffer(gl.FRAMEBUFFER, frame); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, map, 0);
    },
    draw(lift, leanX = 0, leanY = 0, float = 0, turn = 0) {
      const set = (prog) => { gl.useProgram(prog.p); gl.uniform1i(prog.at('uShape'), KINDS.indexOf(kind)); gl.uniform1f(prog.at('uLift'), lift); gl.uniform1f(prog.at('uFloat'), float); gl.uniform1f(prog.at('uTurn'), turn); gl.uniform2f(prog.at('uLean'), leanX, leanY); gl.uniform1f(prog.at('uSpan'), SPAN); };
      gl.clearColor(0, 0, 0, 0); gl.enable(gl.BLEND);
      gl.bindFramebuffer(gl.FRAMEBUFFER, frame); gl.viewport(0, 0, side, side); gl.disable(gl.DEPTH_TEST); gl.clear(gl.COLOR_BUFFER_BIT); gl.blendFunc(gl.ONE, gl.ONE);
      gl.bindVertexArray(grid); set(shadow); gl.uniform1i(shadow.at('uFlat'), 1); gl.uniform1f(shadow.at('uPart'), 1 / SUNS);
      for (const s of suns) { gl.uniform3fv(shadow.at('uSun'), s); gl.drawElements(gl.TRIANGLES, faces.length, gl.UNSIGNED_SHORT, 0); }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, canvas.width, canvas.height); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.bindVertexArray(none); gl.useProgram(shade.p); gl.bindTexture(gl.TEXTURE_2D, map); gl.uniform2f(shade.at('uRes'), canvas.width, canvas.height); gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.bindVertexArray(grid); set(sheet); gl.uniform1i(sheet.at('uFlat'), 0); gl.uniform3fv(sheet.at('uSun'), SUN); gl.uniform3fv(sheet.at('uColour'), BLUE); gl.uniform1f(sheet.at('uPx'), SPAN / canvas.width);
      gl.enable(gl.DEPTH_TEST); gl.drawElements(gl.TRIANGLES, faces.length, gl.UNSIGNED_SHORT, 0);
    },
  };
}

// How a piece floats: how high it rises (in the shapes' units), and how far it sways and turns.
const FLOAT = { rise: 0.3, sway: 0.05, turn: 0.045 };

// The pieces on the page. layout.njk's head script has already set .folds where a piece may move, which hides its picture.
export function initFold() {
  const root = document.documentElement;
  if (!root.classList.contains('folds')) return;
  for (const host of document.querySelectorAll('[data-fold]')) {
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    let piece = null;
    try { piece = paper(canvas, host.dataset.fold); } catch { /* the picture stays */ }
    if (piece) live(host, canvas, piece); else host.classList.add('is-still');
  }
}

function live(host, canvas, piece) {
  const lift = { at: 0, by: 0, to: 0 }; const x = { at: 0, by: 0, to: 0 }; const y = { at: 0, by: 0, to: 0 };
  const up = { at: 0, by: 0, to: 0 }; const turn = { at: 0, by: 0, to: 0 }; const point = { x: 0, y: 0 };
  const spring = (s, stiff, damp, dt) => { s.by += ((s.to - s.at) * stiff - s.by * damp) * dt; s.at += s.by * dt; return Math.abs(s.to - s.at) + Math.abs(s.by) > 0.0015; };
  let raf = 0; let last = 0; let seen = false; let slow = 0; let heavy = 0; let weak = false; let done = false; let clock = 0;
  // The finished picture, and nothing more to draw.
  const still = () => { done = true; cancelAnimationFrame(raf); canvas.remove(); host.classList.add('is-still'); };
  const drifting = () => !weak && lift.to === 1;
  function frame(now) {
    raf = 0;
    if (done || !seen) { last = 0; return; }
    const gap = last ? now - last : 16; last = now;
    if (gap > 50 && gap < 400 && lift.at < 1 && (slow += 1) > 8) { still(); return; } // too much for this device
    if (lift.at >= 1) { heavy = gap > 42 && gap < 400 ? heavy + 1 : Math.max(heavy - 1, 0); if (heavy > 45) weak = true; } // it folds, but floating is too much: it rests
    const float = drifting();
    if (float) clock += Math.min(gap, 50);
    const t = clock / 1000;
    up.to = float ? FLOAT.rise * (0.55 + 0.45 * Math.sin(t * 0.62)) : 0;
    turn.to = float ? FLOAT.turn * Math.sin(t * 0.29 + 0.7) : 0;
    x.to = point.x + (float ? FLOAT.sway * Math.sin(t * 0.41 + 1.3) : 0); y.to = point.y + (float ? FLOAT.sway * 0.8 * Math.sin(t * 0.53) : 0);
    let busy = false;
    for (let left = Math.min(gap, 50) / 1000; left > 0; left -= 0.008) { const dt = Math.min(left, 0.008); busy = [spring(lift, 34, 7.4, dt), spring(x, 30, 9, dt), spring(y, 30, 9, dt), spring(up, 9, 5.5, dt), spring(turn, 9, 5.5, dt)].some(Boolean); }
    piece.draw(Math.max(lift.at, 0), x.at, y.at, Math.max(up.at, 0), turn.at);
    if (busy || float) wake(); else last = 0;
  }
  function wake() { if (!raf && !done) raf = requestAnimationFrame(frame); }
  const measure = () => { const px = Math.round(Math.min(host.clientWidth * Math.min(window.devicePixelRatio || 1, 2), 1500)); if (!px || done) return; if (px !== canvas.width) piece.size(px); piece.draw(Math.max(lift.at, 0), x.at, y.at, Math.max(up.at, 0), turn.at); };
  canvas.addEventListener('webglcontextlost', (event) => { event.preventDefault(); still(); });
  host.append(canvas); host.classList.add('is-live');
  measure();
  new ResizeObserver(measure).observe(host);
  new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting;
    if (!seen) return;
    if (!lift.to) setTimeout(() => { lift.to = 1; wake(); }, 350); else wake();
  }, { threshold: 0.2 }).observe(host);
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    window.addEventListener('pointermove', (event) => { if (!seen || !lift.to) return; point.x = (event.clientX / window.innerWidth - 0.5) * 0.16; point.y = (event.clientY / window.innerHeight - 0.5) * 0.14; wake(); }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => { point.x = 0; point.y = 0; wake(); });
  }
}

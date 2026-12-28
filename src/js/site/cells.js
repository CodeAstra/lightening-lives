// The home opening's scene of red cells (28 December 2026). The stylesheet drifts them in once; after
// that they answer the reader: they lean a little away from the mouse, the near ones more than the far
// ones, and part as the page is scrolled past them. Nothing moves by itself once it has settled (WCAG
// 2.2.2), and a reader who has asked for less motion gets the scene still.

const clamp = (n, low, high) => Math.min(high, Math.max(low, n));

// Where the pointer is from the middle of the box: -1 to 1 each way.
export const lean = (box, x, y) => [
  clamp(((x - box.left) / box.width) * 2 - 1, -1, 1),
  clamp(((y - box.top) / box.height) * 2 - 1, -1, 1),
];

// One frame nearer to where it is going; there once the rest is too small to see.
export const ease = (at, to) => (Math.abs(to - at) < 0.002 ? to : at + (to - at) * 0.07);

// The share of the opening that has been scrolled past.
export const passed = (y, height) => clamp(y / height, 0, 1);

export function initCells(doc = document) {
  const scene = doc.querySelector('[data-cells]');
  if (!scene) return;
  const win = doc.defaultView;
  const stage = scene.parentElement;
  const still = win.matchMedia('(prefers-reduced-motion: reduce)');
  const at = { x: 0, y: 0, past: 0 };
  const to = { x: 0, y: 0, past: 0 };
  let frame = 0;

  const draw = () => {
    frame = 0;
    for (const key of Object.keys(at)) {
      at[key] = ease(at[key], to[key]);
      scene.style.setProperty(`--lean-${key}`, at[key].toFixed(4));
    }
    if (Object.keys(at).some((key) => at[key] !== to[key])) frame = win.requestAnimationFrame(draw);
  };
  const go = (next) => {
    Object.assign(to, still.matches ? { x: 0, y: 0, past: 0 } : next);
    if (!frame) frame = win.requestAnimationFrame(draw);
  };

  stage.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    const [x, y] = lean(stage.getBoundingClientRect(), event.clientX, event.clientY);
    go({ x, y });
  }, { passive: true });
  stage.addEventListener('pointerleave', () => go({ x: 0, y: 0 }));
  win.addEventListener('scroll', () => {
    const past = passed(win.scrollY, stage.offsetHeight);
    if (past !== to.past) go({ past });
  }, { passive: true });
  still.addEventListener('change', () => go({ x: 0, y: 0, past: 0 }));
}

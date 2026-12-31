// A person's story on About opens in a panel at the side, a native popover: the browser opens and closes it, and no script is needed.
// An iPhone or iPad on iOS 16, and other browsers of before 2024, have no popovers, and there the buttons did nothing (31 December 2026).
// For those alone this opens the same panel (pages.css, "without popovers"): the button, the cross, Escape and a touch outside it.
export function initStories() {
  const buttons = [...document.querySelectorAll('[popovertarget]')];
  if (!buttons.length || 'popover' in HTMLElement.prototype) return;
  let open = null; let from = null;
  const shut = () => { if (!open) return; open.classList.remove('is-open'); open = null; from?.focus({ preventScroll: true }); };
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[popovertarget]');
    if (!button) { if (open && !open.contains(event.target)) shut(); return; }
    if (button.getAttribute('popovertargetaction') === 'hide') { shut(); return; }
    const panel = document.getElementById(button.getAttribute('popovertarget'));
    if (open || !panel) { shut(); return; }
    document.body.append(panel); // out of its card, so that it is laid over the whole window
    open = panel; from = button; panel.classList.add('is-open'); panel.scrollTop = 0; panel.querySelector('button')?.focus({ preventScroll: true });
  });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') shut(); });
}

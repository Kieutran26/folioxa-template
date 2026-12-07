(() => {
  if (window.__folioxaPersonalGalleryInit) return;
  window.__folioxaPersonalGalleryInit = true;

  function activatePanel(root, idx) {
    root.querySelectorAll('.pp5-panel').forEach((panel, i) => {
      const active = i === idx;
      panel.classList.toggle('is-active', active);
      panel.setAttribute('aria-expanded', active ? 'true' : 'false');
    });
  }

  document.addEventListener('click', (e) => {
    const panel = e.target.closest('.pp5-panel');
    if (!panel) return;
    if (e.target.closest('.pp5-open-link')) return;
    const root = panel.closest('.personal-projects');
    const idx = Number(panel.getAttribute('data-pp5-idx'));
    if (root && !Number.isNaN(idx)) activatePanel(root, idx);
  });

  document.addEventListener('pointerenter', (e) => {
    if (e.pointerType !== 'mouse') return;
    const panel = e.target.closest?.('.pp5-panel');
    if (!panel) return;
    const root = panel.closest('.personal-projects');
    const idx = Number(panel.getAttribute('data-pp5-idx'));
    if (root && !Number.isNaN(idx)) activatePanel(root, idx);
  }, true);
})();

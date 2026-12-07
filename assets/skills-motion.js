(() => {
  if (window.__folioxaSkillsIconInit) return;
  window.__folioxaSkillsIconInit = true;

  function applyFilter(root, filter) {
    const buttons = root.querySelectorAll('.ski-filter');
    buttons.forEach((btn) => {
      const active = btn.getAttribute('data-ski-filter') === filter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    const tiles = root.querySelectorAll('.ski-tile');
    let visibleIdx = 0;
    tiles.forEach((tile) => {
      const cat = tile.getAttribute('data-ski-cat');
      const match = filter === 'all' || cat === filter;
      if (match) {
        tile.classList.remove('is-hidden');
        tile.style.setProperty('--d', `${visibleIdx * 45}ms`);
        visibleIdx++;
        requestAnimationFrame(() => tile.classList.add('is-in'));
      } else {
        tile.classList.remove('is-in');
        tile.classList.add('is-hidden');
      }
    });
  }

  function initSection(root) {
    if (!root || root.dataset.skiBound === '1') return;
    root.dataset.skiBound = '1';

    const reveal = () => {
      root.querySelectorAll('.ski-tile').forEach((tile, i) => {
        tile.style.setProperty('--d', `${i * 45}ms`);
        tile.classList.add('is-in');
      });
    };

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              reveal();
              io.disconnect();
              break;
            }
          }
        },
        { threshold: 0.12 }
      );
      io.observe(root);
    } else {
      reveal();
    }
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.ski-filter');
    if (!btn) return;
    const root = btn.closest('.skills-section');
    const filter = btn.getAttribute('data-ski-filter');
    if (root && filter) applyFilter(root, filter);
  });

  document.addEventListener('pointermove', (e) => {
    const tile = e.target.closest('.ski-tile');
    if (!tile) return;
    const r = tile.getBoundingClientRect();
    tile.style.setProperty('--mx', `${e.clientX - r.left}px`);
    tile.style.setProperty('--my', `${e.clientY - r.top}px`);
  });

  const boot = () => {
    const root = document.querySelector('#skills .skills-section');
    if (root) initSection(root);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  new MutationObserver(boot).observe(document.documentElement, { childList: true, subtree: true });
})();

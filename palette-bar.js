(function () {
  'use strict';

  const PALETTES = [
    { id: 'mist', name: 'Nordic Mist', swatch: '#9ec2cd' },
    { id: 'sage', name: 'Sage Stone', swatch: '#9eb59c' },
    { id: 'sand', name: 'Warm Sand', swatch: '#cdbba6' },
    { id: 'slate', name: 'Coastal Slate', swatch: '#97afc7' },
    { id: 'mono', name: 'Monochrome', swatch: '#6b7280' },
    { id: 'clay', name: 'Soft Clay', swatch: '#c9a390' }
  ];

  const PALETTE_KEY = 'hypereyz_suite_palette';
  const validIds = new Set(PALETTES.map((p) => p.id));

  function getSavedPalette() {
    try {
      const p = localStorage.getItem(PALETTE_KEY);
      return validIds.has(p) ? p : 'mist';
    } catch (e) {
      return 'mist';
    }
  }

  function applyPalette(id) {
    const p = validIds.has(id) ? id : 'mist';
    document.documentElement.dataset.palette = p;
    document.body.dataset.palette = p;
    try { localStorage.setItem(PALETTE_KEY, p); } catch (e) {}
    document.querySelectorAll('.ed-palette-swatch').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.palette === p);
    });
  }

  function syncThemeLabel(btn) {
    const isDark =
      document.documentElement.getAttribute('data-theme') === 'dark' ||
      document.body.classList.contains('theme-dark');
    document.body.classList.toggle('theme-dark', isDark);
    if (btn) btn.textContent = isDark ? 'Light' : 'Dark';
  }

  function mountBar() {
    if (document.getElementById('edUtilityStrip')) return;

    const bar = document.createElement('div');
    bar.id = 'edUtilityStrip';
    bar.className = 'ed-utility-strip';
    bar.innerHTML = `
      <div class="ed-utility-inner">
        <span class="ed-utility-label">SubTracker · Family Subscription Manager</span>
        <div class="ed-utility-controls">
          <div class="ed-palette-swatches" aria-label="Color theme">
            ${PALETTES.map(
              (p) =>
                `<button type="button" class="ed-palette-swatch" data-palette="${p.id}" style="--sw:${p.swatch}" title="${p.name}"></button>`
            ).join('')}
          </div>
          <span class="ed-utility-sep"></span>
          <button type="button" class="ed-utility-btn" id="edThemeToggleBtn">Dark</button>
        </div>
      </div>
    `;
    document.body.insertBefore(bar, document.body.firstChild);

    bar.querySelectorAll('.ed-palette-swatch').forEach((btn) => {
      btn.addEventListener('click', () => applyPalette(btn.dataset.palette));
    });

    const toggleBtn = document.getElementById('edThemeToggleBtn');
    toggleBtn.addEventListener('click', () => {
      const nativeBtn = document.getElementById('themeToggleBtn');
      if (nativeBtn) {
        nativeBtn.click();
      } else {
        const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
      }
      setTimeout(() => syncThemeLabel(toggleBtn), 30);
    });

    const obs = new MutationObserver(() => syncThemeLabel(toggleBtn));
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    applyPalette(getSavedPalette());
    syncThemeLabel(toggleBtn);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountBar);
  } else {
    mountBar();
  }
})();

(() => {
  const yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const tricityTabs = document.querySelectorAll('[data-tricity-tab]');
  if (tricityTabs.length) {
    const tricityPanels = document.querySelectorAll('[data-tricity-panel]');

    const setActive = (key) => {
      tricityTabs.forEach((t) => {
        const active = t.getAttribute('data-tricity-tab') === key;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      tricityPanels.forEach((p) => {
        const active = p.getAttribute('data-tricity-panel') === key;
        p.classList.toggle('is-active', active);
      });
    };

    tricityTabs.forEach((tab) => {
      tab.addEventListener('click', (e) => {
        e.preventDefault();
        const key = tab.getAttribute('data-tricity-tab');
        if (!key) return;
        setActive(key);
      });
    });
  }

  const themeToggle = document.querySelector('[data-theme-toggle]');
  if (!themeToggle) return;

  const root = document.documentElement;
  const stored = localStorage.getItem('im-theme');
  if (stored === 'light' || stored === 'dark') {
    root.dataset.theme = stored;
    themeToggle.setAttribute('aria-pressed', stored === 'light' ? 'true' : 'false');
  }

  themeToggle.addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    localStorage.setItem('im-theme', next);
    themeToggle.setAttribute('aria-pressed', next === 'light' ? 'true' : 'false');
  });
})();

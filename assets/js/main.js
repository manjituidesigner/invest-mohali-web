(() => {
  const yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const currentPath = (() => {
    try {
      const path = window.location.pathname || '';
      const last = path.split('/').filter(Boolean).pop();
      return (last || '').toLowerCase();
    } catch {
      return '';
    }
  })();

  if (currentPath) {
    const dropdownLinks = document.querySelectorAll('.navbar-nav .dropdown-menu a.dropdown-item[href]');
    dropdownLinks.forEach((link) => {
      let linkPath = '';
      try {
        const url = new URL(link.getAttribute('href') || '', window.location.href);
        linkPath = (url.pathname.split('/').filter(Boolean).pop() || '').toLowerCase();
      } catch {
        linkPath = '';
      }

      if (!linkPath) return;
      if (linkPath !== currentPath) return;

      link.classList.add('is-active');

      const dropdownLi = link.closest('li.nav-item.dropdown');
      const toggle = dropdownLi?.querySelector(':scope > a.nav-link.dropdown-toggle');
      if (toggle) toggle.classList.add('is-active');
    });
  }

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

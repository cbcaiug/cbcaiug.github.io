(function () {
  'use strict';

  const KEY = 'cbc_theme_preference';
  const button = document.getElementById('themeToggle');
  const media = window.matchMedia('(prefers-color-scheme: dark)');

  function choice() {
    try { return localStorage.getItem(KEY) || 'system'; } catch (_) { return 'system'; }
  }

  function applyTheme() {
    const selected = choice();
    const dark = selected === 'dark' || (selected === 'system' && media.matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.documentElement.dataset.themeChoice = selected;
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute('content', dark ? '#111214' : '#fafaf8');
    if (button) {
      button.title = `Theme: ${selected.charAt(0).toUpperCase() + selected.slice(1)}`;
      button.setAttribute('aria-label', `Theme preference: ${selected}. Activate to change.`);
      button.innerHTML = `<i class="fas ${selected === 'dark' ? 'fa-moon' : (selected === 'light' ? 'fa-sun' : 'fa-circle-half-stroke')}" aria-hidden="true"></i>`;
    }
  }

  if (button) {
    button.addEventListener('click', () => {
      const order = ['system', 'light', 'dark'];
      const next = order[(order.indexOf(choice()) + 1) % order.length];
      try { localStorage.setItem(KEY, next); } catch (_) {}
      applyTheme();
    });
  }
  if (typeof media.addEventListener === 'function') media.addEventListener('change', () => {
    if (choice() === 'system') applyTheme();
  });
  applyTheme();
})();

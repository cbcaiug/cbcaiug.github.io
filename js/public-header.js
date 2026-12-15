(function () {
  'use strict';

  function currentPage() {
    const path = location.pathname.replace(/\/+$/, '') || '/';
    if (/\/projects(?:\.html)?$/.test(path)) return 'projects';
    if (/\/admin(?:\.html)?$/.test(path)) return 'admin';
    return 'home';
  }

  function buildHeader() {
    const page = currentPage();
    const header = document.createElement('header');
    header.className = `fd-header${page !== 'admin' ? ' fd-header-with-install' : ''}`;
    header.dataset.publicHeader = 'true';
    header.innerHTML = `
      <div class="fd-container fd-header-inner">
        <a href="/" class="fd-brand" aria-label="CBC AI Tool home">
          <img src="/android-chrome-192x192.png" alt="" width="36" height="36">
          <span>The CBC AI Tool</span>
        </a>
        ${page !== 'admin' ? '<button type="button" id="installShortcut" class="fd-header-install" aria-label="Install CBC AI Tool" title="Install"><i class="fas fa-download" aria-hidden="true"></i><span>Install</span></button>' : ''}
        <button type="button" class="fd-mobile-menu" aria-expanded="false" aria-controls="public-primary-nav" aria-label="Open navigation">
          <i class="fas fa-bars" aria-hidden="true"></i>
        </button>
        <nav id="public-primary-nav" class="fd-nav" aria-label="Primary">
          <a href="/" ${page === 'home' ? 'aria-current="page"' : ''}><span class="fd-nav-text">Home</span></a>
          <a href="/#assistants"><span class="fd-nav-text">Assistants</span></a>
          <a href="/projects.html" ${page === 'projects' ? 'aria-current="page"' : ''}><span class="fd-nav-text">Projects</span></a>
          <a href="${page === 'projects' ? '#connect' : '/#connect'}"><span class="fd-nav-text">Contact</span></a>
          <a href="/admin.html" ${page === 'admin' ? 'aria-current="page"' : ''}><span class="fd-nav-text">Admin</span></a>
          <button type="button" id="themeToggle" class="fd-icon-btn" aria-label="Change theme" title="Theme: System">
            <i class="fas fa-circle-half-stroke" aria-hidden="true"></i>
            <span class="fd-nav-control-label">Theme</span>
          </button>
          ${page !== 'admin' ? '<button type="button" class="fd-btn fd-btn-primary" data-cbc-signin>Sign In</button><button type="button" class="fd-btn fd-btn-secondary" data-cbc-signup>Create Account</button>' : ''}
        </nav>
      </div>`;
    return header;
  }

  const existing = document.querySelector('.fd-header, .site-header');
  const header = buildHeader();
  if (existing) existing.replaceWith(header);
  else document.body.insertBefore(header, document.body.firstChild);

  const menu = header.querySelector('.fd-mobile-menu');
  const nav = header.querySelector('#public-primary-nav');
  if (menu && nav) {
    menu.addEventListener('click', () => {
      const open = menu.getAttribute('aria-expanded') === 'true';
      menu.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
      menu.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
    });
  }

  document.querySelectorAll('.fd-header a[href^="#"], .fd-header a[href*="/#"]').forEach((link) => {
    link.addEventListener('click', () => {
      if (menu && nav) {
        menu.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
      }
    });
  });
})();

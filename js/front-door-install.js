(function () {
  'use strict';

  const DISMISS_KEY = 'cbc_install_invitation_dismissed_v2';
  const INSTALLED_KEY = 'cbc_pwa_installed';
  const DISMISS_INTERVAL_MS = 14 * 24 * 60 * 60 * 1000;
  const button = document.getElementById('installShortcut');
  let promptEvent = null;
  let modal = null;

  function isStandalone() {
    return window.matchMedia('(display-mode: standalone)').matches ||
      window.matchMedia('(display-mode: fullscreen)').matches ||
      window.matchMedia('(display-mode: minimal-ui)').matches ||
      (typeof navigator.standalone === 'boolean' && navigator.standalone);
  }

  function recentlyDismissed() {
    try {
      const dismissedAt = Number(localStorage.getItem(DISMISS_KEY) || 0);
      return dismissedAt > 0 && Date.now() - dismissedAt < DISMISS_INTERVAL_MS;
    } catch (_) {
      return false;
    }
  }

  function markerSaysInstalled() {
    try { return localStorage.getItem(INSTALLED_KEY) === 'true'; } catch (_) { return false; }
  }

  function markDismissed() {
    try { localStorage.setItem(DISMISS_KEY, String(Date.now())); } catch (_) {}
  }

  function markInstalled() {
    try { localStorage.setItem(INSTALLED_KEY, 'true'); } catch (_) {}
  }

  function browserKind() {
    const ua = navigator.userAgent || '';
    if (/iPad|iPhone|iPod/.test(ua) && !window.MSStream) return 'ios';
    if (/iPad/.test(navigator.platform || '') && navigator.maxTouchPoints > 1) return 'ios';
    if (/Firefox|FxiOS/i.test(ua)) {
      if (/Android/i.test(ua)) return 'firefox-android';
      return 'firefox-desktop';
    }
    if (/Chrome|Chromium|EdgA|Edg/i.test(ua)) return 'chromium';
    return 'other';
  }

  function instructions() {
    switch (browserKind()) {
      case 'ios':
        return 'Tap the browser Share button, then choose <strong>Add to Home Screen</strong>. If you use another browser, use its menu and look for Add to Home Screen or Install.';
      case 'firefox-desktop':
        return 'Firefox desktop does not provide a universal native install action for this public page. Use Firefox Menu &gt; <strong>Pin Tab</strong>, or bookmark the page. If a site-install icon appears in the address bar, Firefox is offering a browser-specific option.';
      case 'firefox-android':
        return 'Open the Firefox <strong>three-dot menu</strong>, then choose <strong>Add to Home screen</strong>. Confirm the shortcut name and tap <strong>Add</strong>.';
      case 'chromium':
        return 'Use <strong>Install</strong> if it is enabled. Chrome will show the native Add to Home Screen prompt.';
      default:
        return 'Use your browser menu and look for <strong>Install</strong>, <strong>Add to Home Screen</strong>, or <strong>Create Shortcut</strong>.';
    }
  }

  function createModal() {
    if (modal) return modal;
    modal = document.createElement('div');
    modal.className = 'fd-install-modal';
    modal.setAttribute('role', 'presentation');
    modal.innerHTML = `
      <div class="fd-install-dialog" role="dialog" aria-modal="true" aria-labelledby="fd-install-title" aria-describedby="fd-install-description">
        <div class="fd-install-brand">
          <img src="/android-chrome-192x192.png" alt="">
          <div>
            <h2 id="fd-install-title">Install The CBC AI Tool</h2>
            <p id="fd-install-description">Add a home-screen shortcut or get the Android app.</p>
          </div>
        </div>
        <a class="fd-install-android" data-fd-android-download href="https://cbc-ai-tool.en.uptodown.com/android" target="_blank" rel="noopener noreferrer" aria-label="Get the Android app from Uptodown">
          <span class="fd-install-android-icon" aria-hidden="true">
            <svg viewBox="0 0 32 32" focusable="false" xmlns="http://www.w3.org/2000/svg">
              <g stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
                <path d="M9.5 7.5 7.3 4M22.5 7.5 24.7 4"/>
              </g>
              <g fill="currentColor">
                <path d="M8 14a8 8 0 0 1 16 0v1H8z"/>
                <rect x="7" y="15" width="18" height="9" rx="2"/>
                <rect x="3.5" y="15.5" width="2.5" height="7" rx="1.25"/>
                <rect x="26" y="15.5" width="2.5" height="7" rx="1.25"/>
                <rect x="10" y="23" width="4" height="7" rx="2"/>
                <rect x="18" y="23" width="4" height="7" rx="2"/>
              </g>
              <g fill="#ffffff">
                <circle cx="12" cy="11" r="1"/>
                <circle cx="20" cy="11" r="1"/>
              </g>
            </svg>
          </span>
          <span class="fd-install-android-copy">
            <strong>Android app</strong>
            <small>Get it from Uptodown</small>
          </span>
          <span class="fd-install-android-cta">Get app <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i></span>
        </a>
        <div class="fd-install-instructions">${instructions()}</div>
        <div class="fd-install-actions">
          <button type="button" class="fd-btn fd-btn-secondary" data-fd-install-dismiss>Not now</button>
          <button type="button" class="fd-btn fd-btn-primary" data-fd-install-action>${promptEvent ? 'Install' : 'Show Me How'}</button>
        </div>
      </div>`;
    document.body.appendChild(modal);

    modal.querySelector('[data-fd-install-dismiss]').addEventListener('click', dismiss);
    modal.querySelector('[data-fd-android-download]').addEventListener('click', () => dismiss());
    modal.querySelector('[data-fd-install-action]').addEventListener('click', async () => {
      if (promptEvent) {
        try {
          await promptEvent.prompt();
          const choice = await promptEvent.userChoice;
          if (choice.outcome === 'accepted') markInstalled();
          else markDismissed();
        } catch (_) {
          markDismissed();
        }
        dismiss(false);
        return;
      }
      showInstructionsInModal();
    });
    modal.addEventListener('click', (event) => {
      if (event.target === modal) dismiss();
    });
    return modal;
  }

  function showInstructionsInModal() {
    if (!modal) return;
    const instructionsNode = modal.querySelector('.fd-install-instructions');
    const actions = modal.querySelector('.fd-install-actions');
    if (instructionsNode) {
      instructionsNode.innerHTML = instructions();
      instructionsNode.setAttribute('aria-live', 'polite');
    }
    if (actions) {
      actions.innerHTML = `
        <button type="button" class="fd-btn fd-btn-secondary" data-fd-install-back>Back</button>
        <button type="button" class="fd-btn fd-btn-primary" data-fd-install-close>Close</button>`;
      actions.querySelector('[data-fd-install-back]').addEventListener('click', restoreModal);
      actions.querySelector('[data-fd-install-close]').addEventListener('click', () => dismiss());
      actions.querySelector('[data-fd-install-close]').focus();
    }
  }

  function restoreModal() {
    if (!modal) return;
    const instructionsNode = modal.querySelector('.fd-install-instructions');
    const actions = modal.querySelector('.fd-install-actions');
    if (instructionsNode) instructionsNode.innerHTML = instructions();
    if (actions) {
      actions.innerHTML = `
        <button type="button" class="fd-btn fd-btn-secondary" data-fd-install-dismiss>Not now</button>
        <button type="button" class="fd-btn fd-btn-primary" data-fd-install-action>${promptEvent ? 'Install' : 'Show Me How'}</button>`;
      actions.querySelector('[data-fd-install-dismiss]').addEventListener('click', () => dismiss());
      actions.querySelector('[data-fd-install-action]').addEventListener('click', async () => {
        if (promptEvent) {
          try {
            await promptEvent.prompt();
            const choice = await promptEvent.userChoice;
            if (choice.outcome === 'accepted') markInstalled();
            else markDismissed();
          } catch (_) {
            markDismissed();
          }
          dismiss(false);
        } else {
          showInstructionsInModal();
        }
      });
      actions.querySelector('[data-fd-install-action]').focus();
    }
  }

  function openModal(force = false) {
    if (!force && (isStandalone() || markerSaysInstalled() || recentlyDismissed())) return;
    const kind = browserKind();
    if (!force && kind === 'chromium' && !promptEvent) return;
    const dialog = createModal();
    dialog.classList.add('is-visible');
    const close = dialog.querySelector('[data-fd-install-dismiss]');
    if (close) close.focus();
  }

  function dismiss(mark = true) {
    if (!modal) return;
    if (mark) markDismissed();
    modal.classList.remove('is-visible');
  }

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    promptEvent = event;
  });

  window.addEventListener('appinstalled', () => {
    markInstalled();
    if (modal) dismiss(false);
  });

  if (button) {
    button.addEventListener('click', () => openModal(true));
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal && modal.classList.contains('is-visible')) dismiss();
  });

  window.setTimeout(openModal, 2800);

  if (navigator.getInstalledRelatedApps) {
    navigator.getInstalledRelatedApps().then((apps) => {
      if (Array.isArray(apps) && apps.length) markInstalled();
    }).catch(() => {});
  }
})();

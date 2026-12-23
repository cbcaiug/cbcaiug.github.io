(function () {
  'use strict';

  const DISMISS_KEY = 'cbc_install_invitation_dismissed_v2';
  const INSTALLED_KEY = 'cbc_pwa_installed';
  const DISMISS_INTERVAL_MS = 14 * 24 * 60 * 60 * 1000;
  const button = document.getElementById('installShortcut');
  let promptEvent = null;
  let modal = null;
  let androidAppUrl = 'https://cbc-ai-tool.en.uptodown.com/android';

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
        return 'Open the browser menu and choose <strong>Install</strong> or <strong>Add to Home Screen</strong>.';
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
        <a class="fd-install-android" data-fd-android-download href="${androidAppUrl}" target="_blank" rel="noopener noreferrer" aria-label="Get the Android app">
          <span class="fd-install-android-icon" aria-hidden="true">
            <img src="/android-install-icon.png" width="32" height="32" alt="">

          </span>
          <span class="fd-install-android-copy">
            <strong>Android app</strong>
            <small>Download for Android</small>
          </span>
          <span class="fd-install-android-cta">Get app <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i></span>
        </a>
        <button type="button" class="fd-install-shortcut" data-fd-install-action>
          <span><strong>Install shortcut</strong><small>Add this site to your home screen</small></span>
          <i class="fas fa-arrow-right" aria-hidden="true"></i>
        </button>
        <div class="fd-install-instructions" hidden>${instructions()}</div>
        <div class="fd-install-actions">
          <button type="button" class="fd-btn fd-btn-secondary" data-fd-install-dismiss>Not now</button>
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
    const shortcut = modal.querySelector('.fd-install-shortcut');
    if (shortcut) shortcut.hidden = true;
    const instructionsNode = modal.querySelector('.fd-install-instructions');
    const actions = modal.querySelector('.fd-install-actions');
    if (instructionsNode) {
      instructionsNode.innerHTML = instructions();
      instructionsNode.hidden = false;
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
    const shortcut = modal.querySelector('.fd-install-shortcut');
    if (shortcut) shortcut.hidden = false;
    const instructionsNode = modal.querySelector('.fd-install-instructions');
    const actions = modal.querySelector('.fd-install-actions');
    if (instructionsNode) {
      instructionsNode.innerHTML = instructions();
      instructionsNode.hidden = true;
    }
    if (actions) {
      actions.innerHTML = `
        <button type="button" class="fd-btn fd-btn-secondary" data-fd-install-dismiss>Not now</button>`;
      actions.querySelector('[data-fd-install-dismiss]').addEventListener('click', () => dismiss());
      actions.querySelector('[data-fd-install-dismiss]').focus();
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

  fetch('https://firestore.googleapis.com/v1/projects/cbcaiug-auth/databases/(default)/documents/settings/app_links', { headers: { Accept: 'application/json' } })
    .then((response) => response.ok ? response.json() : null)
    .then((doc) => {
      const raw = doc && doc.fields && doc.fields.configJson && doc.fields.configJson.stringValue;
      if (!raw) return;
      const config = JSON.parse(raw);
      const candidate = new URL(config.androidAppUrl || '');
      if (candidate.protocol !== 'https:' || candidate.username || candidate.password) return;
      androidAppUrl = candidate.href;
      const link = document.querySelector('[data-fd-android-download]');
      if (link) link.href = androidAppUrl;
    })
    .catch(() => {});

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

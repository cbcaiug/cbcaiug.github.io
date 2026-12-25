/**
 * The CBC AI Projects — Shared Announcement Modal
 *
 * Displays the admin-configured announcement (enabled, badge, text, url)
 * as a clean, accessible modal on page load across both index.html and projects.html.
 *
 * Zero extra Firestore reads when cache is fresh:
 * 1. Reads localStorage ('cbc_ecosystem_config') immediately so "Save Locally"
 *    in admin.html works right away on both pages.
 * 2. Only fetches Firestore settings/app_links when 'cbc_config_fetch_time' is stale
 *    (older than 2 minutes) or missing.
 */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'cbc_ecosystem_config';
  var CACHE_TIME_KEY = 'cbc_config_fetch_time';
  var DISMISS_KEY = 'cbc_announcement_dismissed_sig';
  var CACHE_TTL_MS = 2 * 60 * 1000;
  var APP_LINKS_URL = 'https://firestore.googleapis.com/v1/projects/cbcaiug-auth/databases/(default)/documents/settings/app_links';
  var STYLE_ID = 'cbc-announcement-modal-styles';
  var BACKDROP_ID = 'cbcAnnouncementBackdrop';

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      '.cbc-ann-backdrop {',
      '  position: fixed; inset: 0; z-index: 9999;',
      '  display: flex; align-items: center; justify-content: center;',
      '  padding: 18px;',
      '  background: rgba(15, 23, 30, 0.56);',
      '  backdrop-filter: blur(6px);',
      '  opacity: 0; transition: opacity 0.2s ease;',
      '}',
      '.cbc-ann-backdrop.is-open { opacity: 1; }',
      '.cbc-ann-dialog {',
      '  position: relative; width: min(440px, 100%);',
      '  background: var(--fd-surface, #ffffff);',
      '  color: var(--fd-text, #1f2933);',
      '  border: 1px solid var(--fd-border, #e5e7eb);',
      '  border-radius: 20px;',
      '  padding: 26px 24px 22px;',
      '  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.28);',
      '  transform: translateY(10px) scale(0.98);',
      '  transition: transform 0.2s ease;',
      '  font-family: inherit;',
      '  text-align: left;',
      '}',
      '.cbc-ann-backdrop.is-open .cbc-ann-dialog { transform: translateY(0) scale(1); }',
      '.cbc-ann-close {',
      '  position: absolute; top: 14px; right: 14px;',
      '  width: 34px; height: 34px; border-radius: 999px;',
      '  border: 1px solid var(--fd-border, #e5e7eb);',
      '  background: var(--fd-surface-subtle, #f7f7f4);',
      '  color: var(--fd-text-secondary, #667085);',
      '  font-size: 20px; line-height: 1;',
      '  display: inline-flex; align-items: center; justify-content: center;',
      '  cursor: pointer;',
      '}',
      '.cbc-ann-close:hover { border-color: var(--fd-brand, #c8762a); color: var(--fd-text, #1f2933); }',
      '.cbc-ann-badge {',
      '  display: inline-flex; align-items: center; gap: 6px;',
      '  padding: 5px 12px; border-radius: 999px;',
      '  background: var(--fd-brand-light, #fdf0e0);',
      '  color: var(--fd-brand-dark, #8b4f0f);',
      '  font-size: 12px; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase;',
      '}',
      '.cbc-ann-text {',
      '  margin: 14px 0 20px;',
      '  font-size: 16px; line-height: 1.6;',
      '  color: var(--fd-text, #1f2933);',
      '  white-space: pre-line;',
      '}',
      '.cbc-ann-actions {',
      '  display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-end;',
      '}',
      '.cbc-ann-btn {',
      '  display: inline-flex; align-items: center; justify-content: center;',
      '  min-height: 42px; padding: 9px 18px; border-radius: 11px;',
      '  font: inherit; font-size: 14px; font-weight: 800;',
      '  text-decoration: none; cursor: pointer; border: 1px solid transparent;',
      '}',
      '.cbc-ann-btn-primary {',
      '  background: var(--fd-brand, #c8762a); color: #ffffff;',
      '}',
      '.cbc-ann-btn-primary:hover { background: var(--fd-brand-hover, #ad6220); }',
      '.cbc-ann-btn-secondary {',
      '  background: var(--fd-surface-subtle, #f7f7f4);',
      '  color: var(--fd-text-secondary, #667085);',
      '  border-color: var(--fd-border, #e5e7eb);',
      '}',
      '.cbc-ann-btn-secondary:hover { color: var(--fd-text, #1f2933); border-color: var(--fd-border-strong, #d4d7dc); }',
      ':root[data-theme="dark"] .cbc-ann-dialog {',
      '  background: var(--fd-surface, #1a1b1e);',
      '  color: var(--fd-text, #f7f7f5);',
      '  border-color: var(--fd-border, #34363b);',
      '}',
      ':root[data-theme="dark"] .cbc-ann-text { color: var(--fd-text, #f7f7f5); }',
      ':root[data-theme="dark"] .cbc-ann-close,',
      ':root[data-theme="dark"] .cbc-ann-btn-secondary {',
      '  background: var(--fd-surface-subtle, #202125);',
      '  border-color: var(--fd-border, #34363b);',
      '  color: var(--fd-text-secondary, #b8bbc2);',
      '}',
      '@media (max-width: 480px) {',
      '  .cbc-ann-actions { flex-direction: column-reverse; }',
      '  .cbc-ann-btn { width: 100%; }',
      '}'
    ].join('\n');
    document.head.appendChild(style);
  }

  function sanitizeUrl(raw) {
    if (typeof raw !== 'string') return '';
    var trimmed = raw.trim();
    if (!trimmed) return '';
    if (trimmed.charAt(0) === '/' || trimmed.charAt(0) === '#' || trimmed.indexOf('./') === 0) {
      return trimmed;
    }
    try {
      var parsed = new URL(trimmed);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') return parsed.href;
    } catch (_) {}
    return '';
  }

  function getSignature(ann) {
    return [ann.badge || '', ann.text || '', ann.url || ''].join('|');
  }

  function isDismissed(ann) {
    try {
      return sessionStorage.getItem(DISMISS_KEY) === getSignature(ann);
    } catch (_) {
      return false;
    }
  }

  function markDismissed(ann) {
    try {
      sessionStorage.setItem(DISMISS_KEY, getSignature(ann));
    } catch (_) {}
  }

  function readLocalAnnouncement() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      return parsed && parsed.announcement ? parsed.announcement : null;
    } catch (_) {
      return null;
    }
  }

  function parseRemoteAnnouncement(doc) {
    if (!doc || !doc.fields) return null;
    if (doc.fields.announcementJson && doc.fields.announcementJson.stringValue) {
      try { return JSON.parse(doc.fields.announcementJson.stringValue); } catch (_) {}
    }
    if (doc.fields.configJson && doc.fields.configJson.stringValue) {
      try {
        var cfg = JSON.parse(doc.fields.configJson.stringValue);
        return cfg && cfg.announcement ? cfg.announcement : null;
      } catch (_) {}
    }
    return null;
  }

  function closeModal(ann) {
    var backdrop = document.getElementById(BACKDROP_ID);
    if (ann) markDismissed(ann);
    if (!backdrop) return;
    backdrop.classList.remove('is-open');
    setTimeout(function () {
      if (backdrop.parentNode) backdrop.parentNode.removeChild(backdrop);
    }, 180);
  }

  function show(announcement, options) {
    var force = options && options.force === true;
    if (!announcement || !announcement.enabled || !String(announcement.text || '').trim()) {
      return false;
    }
    if (!force && isDismissed(announcement)) {
      return false;
    }
    if (document.getElementById(BACKDROP_ID)) {
      return true;
    }

    injectStyles();

    var backdrop = document.createElement('div');
    backdrop.id = BACKDROP_ID;
    backdrop.className = 'cbc-ann-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-label', announcement.badge || 'Announcement');

    var dialog = document.createElement('div');
    dialog.className = 'cbc-ann-dialog';

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'cbc-ann-close';
    closeBtn.setAttribute('aria-label', 'Close announcement');
    closeBtn.textContent = '\u00d7';

    var badge = document.createElement('span');
    badge.className = 'cbc-ann-badge';
    badge.textContent = String(announcement.badge || 'Announcement').trim();

    var text = document.createElement('p');
    text.className = 'cbc-ann-text';
    text.textContent = String(announcement.text).trim();

    var actions = document.createElement('div');
    actions.className = 'cbc-ann-actions';

    var dismissBtn = document.createElement('button');
    dismissBtn.type = 'button';
    dismissBtn.className = 'cbc-ann-btn cbc-ann-btn-secondary';
    dismissBtn.textContent = 'Close';
    actions.appendChild(dismissBtn);

    var safeUrl = sanitizeUrl(announcement.url);
    if (safeUrl) {
      var cta = document.createElement('a');
      cta.className = 'cbc-ann-btn cbc-ann-btn-primary';
      cta.href = safeUrl;
      cta.textContent = 'Open \u2192';
      cta.addEventListener('click', function () {
        markDismissed(announcement);
      });
      actions.appendChild(cta);
    }

    dialog.appendChild(closeBtn);
    dialog.appendChild(badge);
    dialog.appendChild(text);
    dialog.appendChild(actions);
    backdrop.appendChild(dialog);
    document.body.appendChild(backdrop);

    function handleClose() {
      document.removeEventListener('keydown', onKeyDown);
      closeModal(announcement);
    }

    function onKeyDown(e) {
      if (e.key === 'Escape') handleClose();
    }

    closeBtn.addEventListener('click', handleClose);
    dismissBtn.addEventListener('click', handleClose);
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) handleClose();
    });
    document.addEventListener('keydown', onKeyDown);

    requestAnimationFrame(function () {
      backdrop.classList.add('is-open');
    });

    return true;
  }

  async function init() {
    var localAnn = readLocalAnnouncement();
    if (localAnn) {
      show(localAnn);
    }

    var isCacheFresh = false;
    try {
      var lastFetch = localStorage.getItem(CACHE_TIME_KEY);
      if (lastFetch && localAnn && (Date.now() - parseInt(lastFetch, 10)) < CACHE_TTL_MS) {
        isCacheFresh = true;
      }
    } catch (_) {}

    if (isCacheFresh) return;

    try {
      var res = await fetch(APP_LINKS_URL, { headers: { Accept: 'application/json' } });
      if (!res.ok) return;
      var remoteAnn = parseRemoteAnnouncement(await res.json());
      if (!remoteAnn) return;

      try {
        var existing = {};
        var raw = localStorage.getItem(STORAGE_KEY);
        if (raw) existing = JSON.parse(raw) || {};
        existing.announcement = remoteAnn;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
        localStorage.setItem(CACHE_TIME_KEY, String(Date.now()));
      } catch (_) {}

      if (!localAnn) {
        show(remoteAnn);
      }
    } catch (_) {}
  }

  global.CBCAnnouncementModal = Object.freeze({ show: show, close: closeModal, init: init });

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);

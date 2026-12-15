(function (global) {
  'strict';

  const PAGES_ORIGIN = 'https://cbcaiug.github.io';
  const DEFAULT_DESTINATION = 'https://cbcaiug.web.app/';
  const STORAGE_KEY = 'cbc_ecosystem_config';
  const CACHE_TIME_KEY = 'cbc_config_fetch_time';
  const CACHE_TTL_MS = 2 * 60 * 1000;
  const FIRESTORE_URL = 'https://firestore.googleapis.com/v1/projects/cbcaiug-auth/databases/(default)/documents/settings/app_links';

  function parseDestination(value) {
    if (typeof value !== 'string') return null;
    try {
      const url = new URL(value.trim());
      if (url.protocol !== 'https:' || url.username || url.password) return null;
      return url.origin === 'https://cbcaiug.github.io' ? null : `${url.origin}/`;
    } catch (_) {
      return null;
    }
  }

  function readCachedConfig() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function getDestination() {
    const config = readCachedConfig();
    return parseDestination(config && config.appLaunch && config.appLaunch.destination);
  }

  function parseFirestoreDestination(doc) {
    if (!doc || !doc.fields) return null;
    if (doc.fields.appLaunchJson && doc.fields.appLaunchJson.stringValue) {
      try {
        const appLaunch = JSON.parse(doc.fields.appLaunchJson.stringValue);
        return parseDestination(appLaunch.destination);
      } catch (_) {}
    }
    if (doc.fields.configJson && doc.fields.configJson.stringValue) {
      try {
        const config = JSON.parse(doc.fields.configJson.stringValue);
        return parseDestination(config.appLaunch && config.appLaunch.destination);
      } catch (_) {}
    }
    return null;
  }

  async function loadDestination() {
    const cached = getDestination();
    try {
      const response = await fetch(FIRESTORE_URL, { headers: { Accept: 'application/json' } });
      if (response.ok) {
        const remote = parseFirestoreDestination(await response.json());
        if (remote) {
          const config = readCachedConfig() || {};
          config.appLaunch = { ...(config.appLaunch || {}), destination: remote };
          localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
          localStorage.setItem(CACHE_TIME_KEY, String(Date.now()));
          return remote;
        }
      }
    } catch (_) {}
    return cached;
  }

  function buildIntentUrl(destination, intent) {
    const parsed = parseDestination(destination);
    if (!parsed) return null;
    const url = new URL(parsed);
    url.searchParams.set('cbc_entry', intent.entry === 'passive' ? 'passive' : 'explicit');
    url.searchParams.set('cbc_state', `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`);
    if (intent.intent) url.searchParams.set('cbc_intent', intent.intent);
    if (intent.assistantId) url.searchParams.set('cbc_assistant', intent.assistantId);
    if (intent.action) url.searchParams.set('cbc_action', intent.action);
    return url.toString();
  }

  function navigateToDestination(destination, intent) {
    const url = buildIntentUrl(destination, intent);
    if (!url) {
      global.dispatchEvent && global.dispatchEvent(new CustomEvent('cbc-destination-unavailable'));
      return false;
    }
    global.location.assign(url);
    return true;
  }

  function showUnavailable() {
    const node = document.getElementById('destinationUnavailable');
    if (node) node.hidden = false;
  }

  async function init() {
    const destination = await loadDestination();
    const passiveCheck = document.querySelector('[data-cbc-passive-check]');
    if (passiveCheck) {
      passiveCheck.addEventListener('click', async () => {
        const target = getDestination() || await loadDestination();
        if (!navigateToDestination(target, { entry: 'explicit', intent: 'login' })) showUnavailable();
      });
    }


    document.querySelectorAll('[data-cbc-action]').forEach((button) => {
      button.addEventListener('click', async (event) => {
        event.preventDefault();
        const target = getDestination() || await loadDestination();
        const action = button.getAttribute('data-cbc-action');
        if (!navigateToDestination(target, { entry: 'explicit', intent: 'action', action })) showUnavailable();
      });
    });

    document.querySelectorAll('[data-cbc-signup]').forEach((button) => {
      button.addEventListener('click', async (event) => {
        event.preventDefault();
        const target = getDestination() || await loadDestination();
        if (!navigateToDestination(target, { entry: 'explicit', intent: 'signup' })) showUnavailable();
      });
    });

    global.CBCFrontDoor = Object.freeze({
      defaultDestination: DEFAULT_DESTINATION,
      pagesOrigin: PAGES_ORIGIN,
      getDestination,
      loadDestination,
      buildIntentUrl,
      navigateToDestination
    });

    if (!destination) showUnavailable();
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseDestination, parseFirestoreDestination, buildIntentUrl };
  } else if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', init);
  }
})(typeof window !== 'undefined' ? window : globalThis);

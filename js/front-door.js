(function (global) {
  'use strict';

  const PAGES_ORIGIN = 'https://cbcaiug.github.io';
  const DEFAULT_DESTINATION = 'https://cbcaiug.web.app/';
  const STORAGE_KEY = 'cbc_ecosystem_config';
  const CACHE_TIME_KEY = 'cbc_config_fetch_time';
  const APP_LINKS_URL = 'https://firestore.googleapis.com/v1/projects/cbcaiug-auth/databases/(default)/documents/settings/app_links';

  function parseDestination(value) {
    if (typeof value !== 'string') return null;
    try {
      const url = new URL(value.trim());
      if (url.protocol !== 'https:' || url.username || url.password) return null;
      if (url.hostname === 'cbcaiug.github.io') return null;
      return `${url.origin}/`;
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
      try { return parseDestination(JSON.parse(doc.fields.appLaunchJson.stringValue).destination); } catch (_) {}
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
      const response = await fetch(APP_LINKS_URL, { headers: { Accept: 'application/json' } });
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
    return cached || DEFAULT_DESTINATION;
  }

  function buildIntentUrl(destination, intent) {
    const parsed = parseDestination(destination);
    if (!parsed) return null;
    const url = new URL(parsed);
    url.searchParams.set('cbc_entry', intent.entry === 'passive' ? 'passive' : 'explicit');
    url.searchParams.set('cbc_state', `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`);
    if (intent.intent) url.searchParams.set('cbc_intent', intent.intent);
    if (intent.assistantName) url.searchParams.set('cbc_assistant', intent.assistantName);
    if (intent.action) url.searchParams.set('cbc_action', intent.action);
    return url.toString();
  }

  function parseIncomingIntent(search) {
    const params = new URLSearchParams(typeof search === 'string' ? search : '');
    const entry = params.get('cbc_entry');
    const intentName = params.get('cbc_intent');
    const state = (params.get('cbc_state') || '').trim();
    if (entry !== 'explicit' || !state || state.length > 80) return null;
    if (intentName === 'login' || intentName === 'signup') return { entry, intent: intentName };
    if (intentName === 'assistant') {
      const assistantName = (params.get('cbc_assistant') || '').trim();
      return assistantName && assistantName.length <= 120
        ? { entry, intent: 'assistant', assistantName }
        : null;
    }
    if (intentName === 'action') {
      const action = params.get('cbc_action');
      return ['home', 'billing', 'settings', 'samples', 'tutorials'].includes(action)
        ? { entry, intent: 'action', action }
        : null;
    }
    return null;
  }

  async function forwardIncomingIntent() {
    const intent = parseIncomingIntent(global.location && global.location.search);
    if (!intent) return false;
    const destination = await loadDestination();
    const url = buildIntentUrl(destination, intent);
    if (!url) {
      showUnavailable();
      return false;
    }
    global.location.replace(url);
    return true;
  }

  function navigateToDestination(destination, intent) {
    const url = buildIntentUrl(destination, intent);
    if (!url) {
      showUnavailable();
      return false;
    }
    global.location.assign(url);
    return true;
  }

  async function launchAssistant(name) {
    if (!name) return false;
    const target = await loadDestination();
    return navigateToDestination(target, { entry: 'explicit', intent: 'assistant', assistantName: name });
  }

  async function launchSignIn() {
    const target = await loadDestination();
    return navigateToDestination(target, { entry: 'explicit', intent: 'login' });
  }

  async function launchSignUp() {
    const target = await loadDestination();
    return navigateToDestination(target, { entry: 'explicit', intent: 'signup' });
  }

  function showUnavailable() {
    const alert = document.getElementById('destinationAlert');
    if (alert) alert.classList.add('is-visible');
  }

  function init() {
    // Document links can use the stable Pages address and still request a
    // specific app action. Forward only the allowlisted intent to the current
    // Admin-configured destination; never accept a destination from the URL.
    void forwardIncomingIntent();

    document.addEventListener('click', async (event) => {
      const signIn = event.target.closest('[data-cbc-signin]');
      if (signIn) {
        event.preventDefault();
        await launchSignIn();
        return;
      }
      const signUp = event.target.closest('[data-cbc-signup]');
      if (signUp) {
        event.preventDefault();
        await launchSignUp();
      }
    });

    global.CBCFrontDoor = Object.freeze({
      defaultDestination: DEFAULT_DESTINATION,
      pagesOrigin: PAGES_ORIGIN,
      getDestination,
      loadDestination,
      parseDestination,
      buildIntentUrl,
      parseIncomingIntent,
      forwardIncomingIntent,
      navigateToDestination,
      launchAssistant,
      launchSignIn,
      launchSignUp
    });
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseDestination, parseFirestoreDestination, buildIntentUrl, parseIncomingIntent };
  }
})(typeof window !== 'undefined' ? window : globalThis);

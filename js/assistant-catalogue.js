(function (global) {
  'use strict';

  const ASSISTANTS_URL = 'https://firestore.googleapis.com/v1/projects/cbcaiug-auth/databases/(default)/documents/settings/assistants_config';
  const CACHE_KEY = 'cbc_public_assistants_cache';

  function scalar(value) {
    if (!value || typeof value !== 'object') return null;
    if ('stringValue' in value) return value.stringValue;
    if ('booleanValue' in value) return value.booleanValue;
    if ('integerValue' in value) return Number(value.integerValue);
    if ('doubleValue' in value) return Number(value.doubleValue);
    if ('nullValue' in value) return null;
    if ('arrayValue' in value) return (value.arrayValue.values || []).map(scalar);
    if ('mapValue' in value) {
      return Object.fromEntries(Object.entries(value.mapValue.fields || {}).map(([key, field]) => [key, scalar(field)]));
    }
    return null;
  }

  function parseAssistantDocument(doc) {
    if (!doc || !doc.fields || typeof doc.fields !== 'object') return null;
    const assistants = [];
    for (const [name, field] of Object.entries(doc.fields)) {
      const config = scalar(field);
      if (!config || typeof config !== 'object') continue;
      if (config.hidden === true || config.status === 'disabled') continue;
      if (String(config.countryId || 'uganda').toLowerCase() !== 'uganda') continue;
      if (name === 'Image Generator' && doc.fields['Educational Material Illustrator']) continue;
      if (/^UACE\b/i.test(name) && !/EXAM BUILDER/i.test(name)) continue;
      assistants.push({
        name,
        displayName: String(config.displayName || name).trim() || name,
        description: String(config.description || '').trim(),
        icon: String(config.icon || 'fa-magic').replace(/^fas?\s+/, ''),
        categories: Array.isArray(config.categories) ? config.categories.filter(Boolean) : [],
        displayOrder: Number.isFinite(Number(config.displayOrder)) ? Number(config.displayOrder) : 999,
        status: String(config.status || 'active').toLowerCase() || 'active',
        statusMessage: String(config.statusMessage || '').trim(),
        maintenance: String(config.status || '').toLowerCase() === 'maintenance'
      });
    }
    assistants.sort((a, b) => a.displayOrder - b.displayOrder || a.displayName.localeCompare(b.displayName));
    return { version: 1, assistants };
  }

  function readCache() {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      const cached = JSON.parse(raw);
      return Array.isArray(cached.assistants) ? cached : null;
    } catch (_) {
      return null;
    }
  }

  function writeCache(catalogue) {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ ...catalogue, cachedAt: Date.now() }));
    } catch (_) {}
  }

  async function loadCatalogue() {
    try {
      const response = await fetch(ASSISTANTS_URL, { headers: { Accept: 'application/json' } });
      if (response.ok) {
        const catalogue = parseAssistantDocument(await response.json());
        if (catalogue && catalogue.assistants.length) {
          writeCache(catalogue);
          return { catalogue, source: 'firestore', stale: false };
        }
      }
    } catch (_) {}

    const cached = readCache();
    if (cached) return { catalogue: cached, source: 'cache', stale: true };
    return { catalogue: null, source: 'none', stale: false };
  }

  function categoryLabel(category) {
    return String(category || 'General').replace(/_/g, ' ');
  }

  function escapeHtml(value) {
    return String(value || '').replace(/[&<>"']/g, (char) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
    })[char]);
  }

  function buildCategories(assistants) {
    const seen = new Set();
    const categories = ['All'];
    seen.add('all');
    for (const assistant of assistants) {
      for (const category of assistant.categories || []) {
        const label = String(category || '').trim();
        const key = label.toLowerCase();
        if (!label || key === 'all' || seen.has(key)) continue;
        seen.add(key);
        categories.push(label);
      }
    }
    return categories;
  }

  function primaryCategory(assistant) {
    return (assistant.categories || []).find((category) => String(category).trim().toLowerCase() !== 'all')
      || (assistant.categories || [])[0]
      || 'General';
  }

  function renderCatalogue(result) {
    const grid = document.getElementById('assistantGrid');
    const filters = document.getElementById('assistantFilters');
    const count = document.getElementById('assistantCount');
    if (!grid || !filters || !count) return;

    if (!result.catalogue) {
      count.textContent = 'Catalogue unavailable';
      grid.innerHTML = '<div class="fd-empty"><strong>Current assistants could not be loaded.</strong><p>Please retry or open the application directly.</p><button type="button" class="fd-btn fd-btn-secondary" data-catalogue-retry>Retry</button></div>';
      return;
    }

    const assistants = result.catalogue.assistants;
    const categories = buildCategories(assistants);
    let activeCategory = 'All';
    count.textContent = `${assistants.length} assistants${result.source === 'cache' ? ' — offline cached copy' : ''}`;

    filters.innerHTML = categories.map((category) =>
      `<button type="button" class="fd-filter" data-category="${escapeHtml(category)}" aria-pressed="${category === activeCategory}">${escapeHtml(categoryLabel(category))}</button>`
    ).join('');

    function renderCards() {
      const visible = assistants.filter((assistant) =>
        activeCategory === 'All' ||
        (assistant.categories || []).includes(activeCategory)
      );
      grid.innerHTML = visible.map((assistant) => {
        const maintenance = assistant.maintenance;
        const category = primaryCategory(assistant);
        return `
          <article class="fd-card" role="${maintenance ? 'article' : 'button'}" tabindex="${maintenance ? '-1' : '0'}"
            ${maintenance ? 'aria-disabled="true"' : ''}
            data-assistant-name="${escapeHtml(assistant.name)}">
            <div class="fd-card-icon"><i class="fas ${escapeHtml(assistant.icon)}" aria-hidden="true"></i></div>
            <h3>${escapeHtml(assistant.displayName)}</h3>
            <span class="fd-card-category">${escapeHtml(categoryLabel(category))}</span>
            <hr class="fd-card-rule">
            <p>${escapeHtml(assistant.description || 'Open this assistant in the CBC AI application.')}</p>
            ${maintenance
              ? '<span class="fd-status">Tuning — unavailable</span>'
              : '<span class="fd-launch">Launch Assistant <i class="fas fa-chevron-right" aria-hidden="true"></i></span>'}
          </article>`;
      }).join('');
      if (!visible.length) grid.innerHTML = '<div class="fd-empty">No assistants are available in this category.</div>';
    }

    filters.onclick = (event) => {
      const button = event.target.closest('[data-category]');
      if (!button) return;
      activeCategory = button.dataset.category;
      filters.querySelectorAll('[data-category]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      renderCards();
    };

    grid.onclick = (event) => {
      if (event.target.closest('[data-catalogue-retry]')) {
        init();
        return;
      }
      const card = event.target.closest('[data-assistant-name]');
      if (!card || card.getAttribute('aria-disabled') === 'true') return;
      if (global.CBCFrontDoor) global.CBCFrontDoor.launchAssistant(card.dataset.assistantName);
    };
    grid.onkeydown = (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      const card = event.target.closest('[data-assistant-name]');
      if (!card || card.getAttribute('aria-disabled') === 'true') return;
      event.preventDefault();
      if (global.CBCFrontDoor) global.CBCFrontDoor.launchAssistant(card.dataset.assistantName);
    };

    renderCards();
  }

  async function init() {
    const grid = document.getElementById('assistantGrid');
    if (grid) {
      grid.innerHTML = `
        <div class="fd-empty fd-loader" role="status" aria-live="polite" aria-label="Loading CBC AI Assistants">
          <div class="fd-logo-loader" aria-hidden="true">
            <span class="fd-logo-ring"></span>
            <img src="/android-chrome-192x192.png" alt="">
          </div>
          <strong>Loading CBC AI Assistants...</strong>
        </div>`;
    }
    const cached = readCache();
    if (cached) {
      renderCatalogue({ catalogue: cached, source: 'cache', stale: true });
      const count = document.getElementById('assistantCount');
      if (count) count.textContent = `${cached.assistants.length} cached assistants — checking for updates`;
    }
    const result = await loadCatalogue();
    renderCatalogue(result);
  }

  global.CBCCatalogue = Object.freeze({
    scalar,
    parseAssistantDocument,
    loadCatalogue,
    readCache,
    buildCategories,
    primaryCategory
  });

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { scalar, parseAssistantDocument, readCache, buildCategories, primaryCategory };
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
  }
})(typeof window !== 'undefined' ? window : globalThis);

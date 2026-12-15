(function (global) {
  'use strict';

  const APP_LINKS_URL = 'https://firestore.googleapis.com/v1/projects/cbcaiug-auth/databases/(default)/documents/settings/app_links';
  const CACHE_KEY = 'cbc_public_resources_cache';

  function scalar(value) {
    if (!value || typeof value !== 'object') return null;
    if ('stringValue' in value) return value.stringValue;
    if ('booleanValue' in value) return value.booleanValue;
    if ('arrayValue' in value) return (value.arrayValue.values || []).map(scalar);
    if ('mapValue' in value) {
      return Object.fromEntries(Object.entries(value.mapValue.fields || {}).map(([key, field]) => [key, scalar(field)]));
    }
    return null;
  }

  function parseResources(doc) {
    if (!doc || !doc.fields) return [];
    let config = null;
    if (doc.fields.configJson && doc.fields.configJson.stringValue) {
      try { config = JSON.parse(doc.fields.configJson.stringValue); } catch (_) {}
    }
    if (Array.isArray(config && config.contacts)) {
      return config.contacts.filter((link) => link && link.enabled !== false && link.url)
        .map((link) => ({
          id: String(link.id || ''),
          label: String(link.label || 'Resource'),
          sublabel: String(link.sublabel || ''),
          url: String(link.url),
          icon: String(link.icon || 'generic')
        }));
    }
    if (doc.fields.links && doc.fields.links.mapValue) {
      const links = scalar(doc.fields.links);
      return Object.entries(links).filter(([, link]) => link && link.enabled !== false && link.url)
        .map(([id, link]) => ({
          id,
          label: String(link.label || 'Resource'),
          sublabel: '',
          url: String(link.url),
          icon: id.includes('WhatsApp') || id.includes('whatsApp') ? 'whatsapp' : id.includes('Email') ? 'email' : id.includes('Phone') ? 'phone' : id.includes('youtube') || id.includes('tutorial') ? 'tutorial' : 'generic'
        }));
    }
    return [];
  }

  function iconPresentation(resource) {
    const id = resource.id.toLowerCase();
    const icon = resource.icon.toLowerCase();
    if (icon === 'whatsapp' || id.includes('whatsapp')) return { key: 'whatsapp', className: 'fab fa-whatsapp' };
    if (icon === 'phone' || id.includes('phone')) return { key: 'phone', className: 'fas fa-phone' };
    if (icon === 'mail' || icon === 'email' || id.includes('email')) return { key: 'email', className: 'fas fa-envelope' };
    if (icon === 'youtube' || id.includes('youtube') || id.includes('tutorial')) return { key: 'tutorial', className: 'fab fa-youtube' };
    if (id.includes('project') || icon === 'graduation-cap') return { key: 'project', className: 'fas fa-graduation-cap' };
    return { key: 'generic', className: 'fas fa-link' };
  }

  function escapeHtml(value) {
    return String(value || '').replace(/[&<>"']/g, (char) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
    })[char]);
  }

  function readCache() {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      const value = raw ? JSON.parse(raw) : null;
      return Array.isArray(value) ? value : null;
    } catch (_) {
      return null;
    }
  }

  function writeCache(resources) {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(resources)); } catch (_) {}
  }

  function render(resources) {
    const grid = document.getElementById('resourceGrid');
    if (!grid) return;
    if (!resources.length) {
      grid.innerHTML = '<div class="fd-empty">Public resources are currently unavailable. <a href="/projects.html" class="fd-btn fd-btn-secondary">View Projects</a></div>';
      return;
    }
    grid.innerHTML = resources.map((resource) => {
      const presentation = iconPresentation(resource);
      const external = /^https?:/i.test(resource.url);
      return `<a class="fd-resource-card" data-resource="${presentation.key}" href="${escapeHtml(resource.url)}"
        ${external ? 'target="_blank" rel="noopener noreferrer"' : ''}
        aria-label="${escapeHtml(resource.label)}">
        <span class="fd-resource-icon"><i class="${presentation.className}" aria-hidden="true"></i></span>
        <span><strong>${escapeHtml(resource.label)}</strong><span>${escapeHtml(resource.sublabel || 'Open resource')}</span></span>
      </a>`;
    }).join('');
  }

  async function init() {
    const cached = readCache();
    if (cached) render(cached);
    try {
      const response = await fetch(APP_LINKS_URL, { headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('Public resources unavailable');
      const resources = parseResources(await response.json());
      writeCache(resources);
      render(resources);
    } catch (_) {
      if (!cached) render([]);
    }
  }

  global.CBCPublicResources = Object.freeze({ parseResources, iconPresentation, render });
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseResources, iconPresentation, scalar };
  }
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
  }
})(window);

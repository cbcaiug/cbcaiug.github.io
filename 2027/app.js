(function () {
  'use strict';

  var config = window.HOLIDAY_CONFIG;
  if (!config || !Array.isArray(config.presets) || !config.presets.length) return;

  var MAX_NAME_LEN = 40;
  var MAX_NOTE_LEN = 120;

  var els = {
    ribbon: document.getElementById('holidayRibbon'),
    year: document.getElementById('holidayYear'),
    artwork: document.getElementById('holidayArtwork'),
    animatedArt: document.getElementById('animatedArtWrap'),
    emojis: document.getElementById('holidayEmojis'),
    senderDisplay: document.getElementById('senderNameDisplay'),
    signatureName: document.getElementById('signatureName'),
    greetingMessage: document.getElementById('greetingMessage'),
    customNoteBox: document.getElementById('customNoteBox'),
    customNoteText: document.getElementById('customNoteText'),
    senderInput: document.getElementById('senderInput'),
    nameCount: document.getElementById('nameCount'),
    presetGrid: document.getElementById('presetGrid'),
    customNoteInput: document.getElementById('customNoteInput'),
    noteCount: document.getElementById('noteCount'),
    shareUrlOutput: document.getElementById('shareUrlOutput'),
    copyLinkBtn: document.getElementById('copyLinkBtn'),
    whatsappShareBtn: document.getElementById('whatsappShareBtn'),
    nativeShareBtn: document.getElementById('nativeShareBtn'),
    wishForm: document.getElementById('wishForm'),
    replayBurstBtn: document.getElementById('replayBurstBtn'),
    toggleEffectsBtn: document.getElementById('toggleEffectsBtn'),
    effectsIcon: document.getElementById('effectsIcon'),
    effectsLabel: document.getElementById('effectsLabel'),
    toggleThemeBtn: document.getElementById('toggleThemeBtn'),
    toast: document.getElementById('toast'),
    footerYear: document.getElementById('footerYear'),
    canvas: document.getElementById('festiveCanvas')
  };

  function cleanText(value, maxLen) {
    if (typeof value !== 'string') return '';
    return value.replace(/\s+/g, ' ').trim().slice(0, maxLen);
  }

  function findPreset(id) {
    for (var i = 0; i < config.presets.length; i += 1) {
      if (config.presets[i].id === String(id)) return config.presets[i];
    }
    return config.presets[0];
  }

  // Parse URL params safely
  var params = new URLSearchParams(window.location.search);
  var urlFrom = cleanText(params.get('from') || '', MAX_NAME_LEN);
  var urlPreset = findPreset(params.get('m'));
  var urlNote = cleanText(params.get('n') || '', MAX_NOTE_LEN);

  var state = {
    selectedPresetId: urlPreset.id
  };

  // Apply configurable holiday theme palette
  if (config.theme && typeof config.theme === 'object') {
    var rootStyle = document.documentElement.style;
    if (config.theme.primary) rootStyle.setProperty('--festive-green', config.theme.primary);
    if (config.theme.secondary) rootStyle.setProperty('--festive-red', config.theme.secondary);
    if (config.theme.accent) rootStyle.setProperty('--festive-gold', config.theme.accent);
  }

  var CHRISTMAS_TREE_SVG = [
    '<svg class="xmas-tree-svg" viewBox="0 0 160 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Animated Christmas tree">',
    '  <defs>',
    '    <linearGradient id="pineDark" x1="0" y1="0" x2="0" y2="1">',
    '      <stop offset="0%" stop-color="#197254"/>',
    '      <stop offset="100%" stop-color="#0b3d2c"/>',
    '    </linearGradient>',
    '    <linearGradient id="pineLight" x1="0" y1="0" x2="1" y2="1">',
    '      <stop offset="0%" stop-color="#22916a"/>',
    '      <stop offset="100%" stop-color="#0f513b"/>',
    '    </linearGradient>',
    '  </defs>',
    '  <!-- Floating sparkles -->',
    '  <path class="tree-sparkle sp-1" d="M24 58 l2.5 6.5 l6.5 2.5 l-6.5 2.5 l-2.5 6.5 l-2.5 -6.5 l-6.5 -2.5 l6.5 -2.5 z" fill="#f5c451"/>',
    '  <path class="tree-sparkle sp-2" d="M136 44 l2 5.5 l5.5 2 l-5.5 2 l-2 5.5 l-2 -5.5 l-5.5 -2 l5.5 -2 z" fill="#f5c451"/>',
    '  <path class="tree-sparkle sp-3" d="M140 112 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 z" fill="#f26476"/>',
    '  <!-- Trunk -->',
    '  <rect x="69" y="138" width="22" height="22" rx="4" fill="#7c4a21"/>',
    '  <!-- Pine tiers -->',
    '  <polygon points="80,82 20,142 140,142" fill="url(#pineDark)"/>',
    '  <polygon points="80,54 32,108 128,108" fill="url(#pineLight)"/>',
    '  <polygon points="80,30 44,74 116,74" fill="url(#pineDark)"/>',
    '  <!-- Garland ribbons -->',
    '  <path d="M56 64 Q80 76 104 64" fill="none" stroke="#f5c451" stroke-width="2.5" stroke-linecap="round" opacity="0.85"/>',
    '  <path d="M44 96 Q80 112 116 96" fill="none" stroke="#f5c451" stroke-width="2.5" stroke-linecap="round" opacity="0.85"/>',
    '  <path d="M32 130 Q80 148 128 130" fill="none" stroke="#f5c451" stroke-width="2.5" stroke-linecap="round" opacity="0.85"/>',
    '  <!-- Twinkling ornaments / lights -->',
    '  <circle class="tree-light" cx="68" cy="60" r="4" fill="#f26476"/>',
    '  <circle class="tree-light delay-1" cx="94" cy="63" r="3.6" fill="#ffd166"/>',
    '  <circle class="tree-light delay-2" cx="58" cy="92" r="4.2" fill="#ffd166"/>',
    '  <circle class="tree-light delay-3" cx="80" cy="96" r="4.2" fill="#f26476"/>',
    '  <circle class="tree-light delay-1" cx="104" cy="90" r="3.8" fill="#5ce1e6"/>',
    '  <circle class="tree-light delay-2" cx="46" cy="126" r="4.4" fill="#f26476"/>',
    '  <circle class="tree-light" cx="72" cy="130" r="4.2" fill="#5ce1e6"/>',
    '  <circle class="tree-light delay-3" cx="98" cy="128" r="4.4" fill="#ffd166"/>',
    '  <circle class="tree-light delay-1" cx="118" cy="124" r="3.8" fill="#f26476"/>',
    '  <!-- Top star -->',
    '  <g class="tree-star">',
    '    <path d="M80 7 l4.2 9.2 l10 1.2 l-7.4 6.8 l1.9 9.8 l-8.7 -4.9 l-8.7 4.9 l1.9 -9.8 l-7.4 -6.8 l10 -1.2 z" fill="#f5c451" stroke="#fff3c4" stroke-width="1"/>',
    '  </g>',
    '</svg>'
  ].join('\n');

  var ANIMATED_ART_SVGS = {
    'christmas-tree': CHRISTMAS_TREE_SVG,
    'fireworks': [
      '<svg class="fireworks-svg" viewBox="0 0 160 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Animated fireworks">',
      '  <g class="fw-burst" transform="translate(80,68)">',
      '    <line x1="0" y1="-12" x2="0" y2="-40" stroke="#f5c451" stroke-width="4" stroke-linecap="round"/>',
      '    <line x1="0" y1="12" x2="0" y2="40" stroke="#f5c451" stroke-width="4" stroke-linecap="round"/>',
      '    <line x1="-12" y1="0" x2="-40" y2="0" stroke="#e63946" stroke-width="4" stroke-linecap="round"/>',
      '    <line x1="12" y1="0" x2="40" y2="0" stroke="#e63946" stroke-width="4" stroke-linecap="round"/>',
      '    <line x1="-9" y1="-9" x2="-28" y2="-28" stroke="#2ca57d" stroke-width="3.5" stroke-linecap="round"/>',
      '    <line x1="9" y1="-9" x2="28" y2="-28" stroke="#2ca57d" stroke-width="3.5" stroke-linecap="round"/>',
      '    <line x1="-9" y1="9" x2="-28" y2="28" stroke="#3b82f6" stroke-width="3.5" stroke-linecap="round"/>',
      '    <line x1="9" y1="9" x2="28" y2="28" stroke="#3b82f6" stroke-width="3.5" stroke-linecap="round"/>',
      '    <circle class="fw-core" cx="0" cy="0" r="6" fill="#ffd166"/>',
      '  </g>',
      '  <g class="fw-burst fw-2" transform="translate(32,42)">',
      '    <line x1="0" y1="-6" x2="0" y2="-20" stroke="#f472b6" stroke-width="3" stroke-linecap="round"/>',
      '    <line x1="0" y1="6" x2="0" y2="20" stroke="#f472b6" stroke-width="3" stroke-linecap="round"/>',
      '    <line x1="-6" y1="0" x2="-20" y2="0" stroke="#f5c451" stroke-width="3" stroke-linecap="round"/>',
      '    <line x1="6" y1="0" x2="20" y2="0" stroke="#f5c451" stroke-width="3" stroke-linecap="round"/>',
      '  </g>',
      '  <g class="fw-burst fw-3" transform="translate(128,48)">',
      '    <line x1="0" y1="-6" x2="0" y2="-18" stroke="#5ce1e6" stroke-width="3" stroke-linecap="round"/>',
      '    <line x1="0" y1="6" x2="0" y2="18" stroke="#5ce1e6" stroke-width="3" stroke-linecap="round"/>',
      '    <line x1="-6" y1="0" x2="-18" y2="0" stroke="#f5c451" stroke-width="3" stroke-linecap="round"/>',
      '    <line x1="6" y1="0" x2="18" y2="0" stroke="#f5c451" stroke-width="3" stroke-linecap="round"/>',
      '  </g>',
      '</svg>'
    ].join('\n'),
    'uganda-ribbon': [
      '<svg class="uganda-svg" viewBox="0 0 160 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Animated Uganda colors ribbon">',
      '  <path class="tree-sparkle sp-1" d="M26 36 l2.5 6 l6 2.5 l-6 2.5 l-2.5 6 l-2.5 -6 l-6 -2.5 l6 -2.5 z" fill="#eab308"/>',
      '  <path class="tree-sparkle sp-2" d="M136 30 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 z" fill="#eab308"/>',
      '  <g class="ug-wave">',
      '    <rect x="26" y="42" width="108" height="12" rx="4" fill="#111827"/>',
      '    <rect x="26" y="54" width="108" height="12" fill="#eab308"/>',
      '    <rect x="26" y="66" width="108" height="12" fill="#dc2626"/>',
      '    <rect x="26" y="78" width="108" height="12" fill="#111827"/>',
      '    <rect x="26" y="90" width="108" height="12" fill="#eab308"/>',
      '    <rect x="26" y="102" width="108" height="12" rx="4" fill="#dc2626"/>',
      '    <circle cx="80" cy="78" r="21" fill="#ffffff" stroke="#111827" stroke-width="2"/>',
      '    <path d="M77 65 c4 0 7 3 6 7 l-3 6 l6 8 h-5 l-3 -5 l-2 5 h-4 l2 -9 l-4 -4 l3 -8 z" fill="#111827"/>',
      '    <circle cx="79" cy="68" r="2" fill="#dc2626"/>',
      '  </g>',
      '</svg>'
    ].join('\n'),
    'hearts': [
      '<svg class="hearts-svg" viewBox="0 0 160 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Animated Valentine hearts">',
      '  <path class="val-heart-float" d="M30 48 c-4 -8 -16 -6 -16 4 c0 9 16 17 16 17 s16 -8 16 -17 c0 -10 -12 -12 -16 -4 z" fill="#f472b6"/>',
      '  <path class="val-heart-float hf-2" d="M132 42 c-3 -6 -13 -5 -13 3 c0 7 13 14 13 14 s13 -7 13 -14 c0 -8 -10 -9 -13 -3 z" fill="#fb7185"/>',
      '  <path class="val-heart-float hf-3" d="M126 106 c-2.5 -5 -10 -4 -10 2.5 c0 6 10 11 10 11 s10 -5 10 -11 c0 -6.5 -7.5 -7.5 -10 -2.5 z" fill="#f5c451"/>',
      '  <path class="val-heart-main" d="M80 124 C80 124 30 94 30 58 C30 38 46 26 62 26 C72 26 78 32 80 39 C82 32 88 26 98 26 C114 26 130 38 130 58 C130 94 80 124 80 124 Z" fill="#e11d48"/>',
      '  <path d="M49 52 C49 43 56 37 64 37" fill="none" stroke="#ffd1dc" stroke-width="5" stroke-linecap="round" opacity="0.65"/>',
      '</svg>'
    ].join('\n')
  };

  // Apply configurable holiday theme palette, labels, and artwork
  function applyHolidayThemeAndHeader(cfg) {
    if (cfg.theme && typeof cfg.theme === 'object') {
      var rootStyle = document.documentElement.style;
      if (cfg.theme.primary) rootStyle.setProperty('--festive-green', cfg.theme.primary);
      if (cfg.theme.secondary) rootStyle.setProperty('--festive-red', cfg.theme.secondary);
      if (cfg.theme.accent) rootStyle.setProperty('--festive-gold', cfg.theme.accent);
    }

    if (els.ribbon) els.ribbon.textContent = cfg.ribbon;
    if (els.year) els.year.textContent = cfg.year;
    if (cfg.artworkUrl && els.artwork) {
      els.artwork.src = cfg.artworkUrl;
      els.artwork.alt = cfg.artworkAlt || '';
      els.artwork.hidden = false;
      if (els.animatedArt) els.animatedArt.hidden = true;
      if (els.emojis) els.emojis.hidden = true;
    } else if (cfg.animatedArt && ANIMATED_ART_SVGS[cfg.animatedArt] && els.animatedArt) {
      els.animatedArt.innerHTML = ANIMATED_ART_SVGS[cfg.animatedArt];
      els.animatedArt.hidden = false;
      if (els.artwork) els.artwork.hidden = true;
      if (els.emojis) els.emojis.hidden = true;
    } else if (els.emojis) {
      els.emojis.textContent = cfg.emojis;
      els.emojis.hidden = false;
      if (els.artwork) els.artwork.hidden = true;
      if (els.animatedArt) els.animatedArt.hidden = true;
    }
    if (els.footerYear) els.footerYear.textContent = String(new Date().getFullYear());
  }

  applyHolidayThemeAndHeader(config);

  // Sync admin-selected holidayTemplate from Firestore (uses the same 2-min cache; 0 extra reads when fresh)
  (function syncRemoteHolidayTemplate() {
    var STORAGE_KEY = 'cbc_ecosystem_config';
    var CACHE_TIME_KEY = 'cbc_config_fetch_time';
    var CACHE_TTL_MS = 2 * 60 * 1000;
    var APP_LINKS_URL = 'https://firestore.googleapis.com/v1/projects/cbcaiug-auth/databases/(default)/documents/settings/app_links';

    try {
      var lastFetch = localStorage.getItem(CACHE_TIME_KEY);
      if (lastFetch && (Date.now() - parseInt(lastFetch, 10)) < CACHE_TTL_MS) return;
    } catch (_) {}

    if (!window.fetch || !window.HOLIDAY_TEMPLATES) return;

    fetch(APP_LINKS_URL, { headers: { Accept: 'application/json' } })
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (doc) {
        if (!doc || !doc.fields) return;
        var ann = null;
        if (doc.fields.announcementJson && doc.fields.announcementJson.stringValue) {
          try { ann = JSON.parse(doc.fields.announcementJson.stringValue); } catch (_) {}
        } else if (doc.fields.configJson && doc.fields.configJson.stringValue) {
          try {
            var fullCfg = JSON.parse(doc.fields.configJson.stringValue);
            ann = fullCfg && fullCfg.announcement ? fullCfg.announcement : null;
          } catch (_) {}
        }
        if (!ann) return;

        try {
          var existing = {};
          var raw = localStorage.getItem(STORAGE_KEY);
          if (raw) existing = JSON.parse(raw) || {};
          existing.announcement = ann;
          localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
          localStorage.setItem(CACHE_TIME_KEY, String(Date.now()));
        } catch (_) {}

        var remoteId = ann.holidayTemplate;
        if (remoteId && window.HOLIDAY_TEMPLATES[remoteId] && remoteId !== config.id) {
          config = window.HOLIDAY_TEMPLATES[remoteId];
          window.ACTIVE_HOLIDAY = remoteId;
          window.HOLIDAY_CONFIG = config;
          var nextPreset = findPreset(params.get('m'));
          state.selectedPresetId = nextPreset.id;
          applyHolidayThemeAndHeader(config);
          renderCard(urlFrom, nextPreset, urlNote);
          renderPresetButtons();
          updateCountersAndUrl();
        }
      })
      .catch(function () {});
  })();

  // Render displayed greeting card using textContent only (XSS-safe)
  function renderCard(fromName, preset, customNote) {
    var safeFrom = cleanText(fromName, MAX_NAME_LEN) || config.defaultSender;
    var safeNote = cleanText(customNote, MAX_NOTE_LEN);

    els.senderDisplay.textContent = safeFrom;
    els.signatureName.textContent = safeFrom;
    els.greetingMessage.textContent = preset.text;

    if (safeNote) {
      els.customNoteText.textContent = '"' + safeNote + '"';
      els.customNoteBox.hidden = false;
    } else {
      els.customNoteText.textContent = '';
      els.customNoteBox.hidden = true;
    }

    document.title = safeFrom + ' — ' + config.ribbon + ' ' + config.year;
  }

  var SHARE_ORIGIN = window.location.hostname === 'cbcaiug.github.io'
    ? 'https://cbcaiug-github-io.cbcaitool.workers.dev'
    : window.location.origin;

  function buildShareUrl() {
    var base = SHARE_ORIGIN + '/2027/';
    var nextParams = new URLSearchParams();
    var sender = cleanText(els.senderInput.value, MAX_NAME_LEN);
    var note = cleanText(els.customNoteInput.value, MAX_NOTE_LEN);

    if (sender) nextParams.set('from', sender);
    if (state.selectedPresetId && state.selectedPresetId !== config.presets[0].id) {
      nextParams.set('m', state.selectedPresetId);
    }
    if (note) nextParams.set('n', note);

    var query = nextParams.toString();
    return query ? base + '?' + query : base;
  }

  function buildShareText() {
    var sender = cleanText(els.senderInput.value, MAX_NAME_LEN);
    var url = buildShareUrl();
    var prefix = sender ? sender + ' ' + config.shareLead : config.ribbon + ' ' + config.year + '!';
    return prefix + '\n' + config.sharePrompt + '\n' + url;
  }

  function updateCountersAndUrl() {
    els.nameCount.textContent = String(els.senderInput.value.length);
    els.noteCount.textContent = String(els.customNoteInput.value.length);
    els.shareUrlOutput.value = buildShareUrl();
  }

  // Render preset selector pills
  function renderPresetButtons() {
    els.presetGrid.innerHTML = '';
    config.presets.forEach(function (preset) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'preset-option';
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', String(preset.id === state.selectedPresetId));
      btn.textContent = preset.label;
      btn.addEventListener('click', function () {
        state.selectedPresetId = preset.id;
        Array.prototype.forEach.call(els.presetGrid.children, function (child) {
          child.setAttribute('aria-checked', 'false');
        });
        btn.setAttribute('aria-checked', 'true');
        updateCountersAndUrl();
      });
      els.presetGrid.appendChild(btn);
    });
  }

  // Toast feedback
  var toastTimer = null;
  function showToast(message) {
    if (!els.toast) return;
    els.toast.textContent = message;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      els.toast.hidden = true;
    }, 2600);
  }

  function copyLink() {
    var url = buildShareUrl();
    els.shareUrlOutput.value = url;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () {
        showToast('Link copied! Paste it anywhere to share.');
      }).catch(function () {
        fallbackCopy();
      });
    } else {
      fallbackCopy();
    }
  }

  function fallbackCopy() {
    els.shareUrlOutput.focus();
    els.shareUrlOutput.select();
    try {
      document.execCommand('copy');
      showToast('Link copied! Paste it anywhere to share.');
    } catch (_) {
      showToast('Long-press the link box to copy.');
    }
  }

  // Initial card render — keep "Your name" and note inputs EMPTY for the recipient
  renderCard(urlFrom, urlPreset, urlNote);
  els.senderInput.value = '';
  els.customNoteInput.value = '';
  renderPresetButtons();
  updateCountersAndUrl();

  // Form events
  els.senderInput.addEventListener('input', updateCountersAndUrl);
  els.customNoteInput.addEventListener('input', updateCountersAndUrl);
  els.copyLinkBtn.addEventListener('click', copyLink);

  els.whatsappShareBtn.addEventListener('click', function () {
    var name = cleanText(els.senderInput.value, MAX_NAME_LEN);
    if (!name) {
      els.senderInput.focus();
      showToast('Enter your name first so your card is personalized.');
      return;
    }
    var waUrl = 'https://wa.me/?text=' + encodeURIComponent(buildShareText());
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  });

  if (navigator.share) {
    els.nativeShareBtn.addEventListener('click', function () {
      var name = cleanText(els.senderInput.value, MAX_NAME_LEN);
      if (!name) {
        els.senderInput.focus();
        showToast('Enter your name first so your card is personalized.');
        return;
      }
      navigator.share({
        title: config.ribbon + ' ' + config.year,
        text: name + ' ' + config.shareLead,
        url: buildShareUrl()
      }).catch(function () {});
    });
  } else {
    els.nativeShareBtn.hidden = true;
  }

  els.wishForm.addEventListener('submit', function (event) {
    event.preventDefault();
    var sender = cleanText(els.senderInput.value, MAX_NAME_LEN) || config.defaultSender;
    var preset = findPreset(state.selectedPresetId);
    var note = cleanText(els.customNoteInput.value, MAX_NOTE_LEN);

    renderCard(sender, preset, note);
    if (window.history && window.history.replaceState) {
      var localPreviewUrl = new URL(buildShareUrl());
      var sameOriginUrl = window.location.pathname + localPreviewUrl.search;
      window.history.replaceState(null, '', sameOriginUrl);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    triggerBurst();
    showToast('Card updated! Ready to share.');
  });

  // Theme toggle (reuses site-wide localStorage key)
  els.toggleThemeBtn.addEventListener('click', function () {
    var current = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    var next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
    try { localStorage.setItem('cbc_theme_preference', next); } catch (_) {}
  });

  // Lightweight festive canvas animation (snow + burst confetti)
  var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var effectsEnabled = !prefersReducedMotion && config.particleMode !== 'none';
  var ctx = els.canvas && els.canvas.getContext ? els.canvas.getContext('2d') : null;
  var width = 0;
  var height = 0;
  var ambient = [];
  var bursts = [];
  var rafId = null;

  function resizeCanvas() {
    if (!ctx) return;
    width = window.innerWidth;
    height = window.innerHeight;
    els.canvas.width = width;
    els.canvas.height = height;
  }

  function initAmbient() {
    ambient = [];
    var count = Math.min(36, Math.max(16, Math.floor(window.innerWidth / 34)));
    for (var i = 0; i < count; i += 1) {
      ambient.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.5 + Math.random() * 2.8,
        vy: 0.45 + Math.random() * 0.9,
        vx: (Math.random() - 0.5) * 0.35,
        alpha: 0.25 + Math.random() * 0.45
      });
    }
  }

  function triggerBurst() {
    if (!ctx || prefersReducedMotion) return;
    var colors = config.particleColors || ['#f7c948', '#e63946', '#2a9d8f', '#c8762a'];
    var originX = width * 0.5;
    var originY = Math.min(280, height * 0.34);
    for (var i = 0; i < 68; i += 1) {
      var angle = Math.random() * Math.PI * 2;
      var speed = 3 + Math.random() * 8.5;
      bursts.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.5,
        size: 6 + Math.random() * 7,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.25,
        color: colors[i % colors.length],
        life: 75 + Math.random() * 40,
        maxLife: 115
      });
    }
    if (!rafId) loop();
  }

  function drawFrame() {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);

    if (effectsEnabled) {
      var isDark = document.documentElement.dataset.theme === 'dark';
      ctx.fillStyle = isDark ? '#ffffff' : '#d49b27';
      for (var i = 0; i < ambient.length; i += 1) {
        var p = ambient[i];
        p.y += p.vy;
        p.x += p.vx;
        if (p.y > height + 10) {
          p.y = -10;
          p.x = Math.random() * width;
        }
        if (p.x > width + 10) p.x = -10;
        if (p.x < -10) p.x = width + 10;
        ctx.globalAlpha = isDark ? Math.min(0.9, p.alpha + 0.2) : Math.min(0.65, p.alpha * 0.75);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r + 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (var j = bursts.length - 1; j >= 0; j -= 1) {
      var b = bursts[j];
      b.x += b.vx;
      b.y += b.vy;
      b.vy += 0.16;
      b.rot += b.vrot;
      b.life -= 1;
      if (b.life <= 0) {
        bursts.splice(j, 1);
        continue;
      }
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.rot);
      ctx.globalAlpha = Math.max(0, b.life / b.maxLife);
      ctx.fillStyle = b.color;
      ctx.fillRect(-b.size / 2, -b.size * 0.35, b.size, b.size * 0.7);
      ctx.restore();
    }

    ctx.globalAlpha = 1;
  }

  function loop() {
    drawFrame();
    if (effectsEnabled || bursts.length > 0) {
      rafId = window.requestAnimationFrame(loop);
    } else {
      rafId = null;
    }
  }

  function syncEffectsButton() {
    els.toggleEffectsBtn.setAttribute('aria-pressed', String(effectsEnabled));
    els.effectsIcon.textContent = effectsEnabled ? '❄️' : '⏸️';
    els.effectsLabel.textContent = effectsEnabled ? 'Pause animation' : 'Play animation';
  }

  if (ctx) {
    resizeCanvas();
    initAmbient();
    syncEffectsButton();
    window.addEventListener('resize', function () {
      resizeCanvas();
      initAmbient();
    });

    if (effectsEnabled) {
      loop();
    }

    els.toggleEffectsBtn.addEventListener('click', function () {
      effectsEnabled = !effectsEnabled;
      syncEffectsButton();
      if (effectsEnabled && !rafId) {
        loop();
      } else if (!effectsEnabled && bursts.length === 0) {
        ctx.clearRect(0, 0, width, height);
      }
    });

    els.replayBurstBtn.addEventListener('click', triggerBurst);
  }
})();

/**
 * The CBC AI Projects — Animated New Year 2027 Countdown
 *
 * Self-contained widget targeting 2027-01-01T00:00:00+03:00 (Uganda EAT).
 * Automatically mounts at the top of the Hero section on index.html and projects.html.
 * To remove later: delete this file and its <script> tag from index.html & projects.html.
 */
(function () {
  'use strict';

  var TARGET_MS = Date.parse('2027-01-01T00:00:00+03:00');
  var CARD_URL = 'https://cbcaiug-github-io.cbcaitool.workers.dev/2027/';
  var STYLE_ID = 'cbc-ny-countdown-styles';
  var WIDGET_ID = 'cbcNewYearCountdown';

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      '.cbc-ny-wrap {',
      '  display: inline-flex; flex-direction: column; align-items: center; gap: 10px;',
      '  margin: 0 auto 22px; padding: 14px 18px;',
      '  max-width: 100%;',
      '  border-radius: 18px;',
      '  background: var(--fd-surface, #ffffff);',
      '  border: 1px solid var(--fd-border, #e5e7eb);',
      '  box-shadow: 0 8px 26px rgba(16, 24, 40, 0.07);',
      '  position: relative; overflow: hidden;',
      '}',
      '.cbc-ny-wrap::before {',
      '  content: ""; position: absolute; inset: 0 0 auto 0; height: 3px;',
      '  background: linear-gradient(90deg, #b42336, #d49b27, #0f4c3a, #d49b27);',
      '  background-size: 200% 100%;',
      '  animation: cbcNyShimmer 4s linear infinite;',
      '}',
      ':root[data-theme="dark"] .cbc-ny-wrap {',
      '  background: var(--fd-surface, #1a1b1e);',
      '  border-color: var(--fd-border, #34363b);',
      '  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);',
      '}',
      '.cbc-ny-top {',
      '  display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 8px;',
      '  font-size: 12px; font-weight: 800; letter-spacing: 0.05em; text-transform: uppercase;',
      '  color: var(--fd-brand-dark, #8b4f0f);',
      '}',
      ':root[data-theme="dark"] .cbc-ny-top { color: var(--fd-brand-dark, #fac775); }',
      '.cbc-ny-dot {',
      '  width: 7px; height: 7px; border-radius: 999px; background: #10b981;',
      '  box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.65);',
      '  animation: cbcNyPulse 1.6s ease-out infinite;',
      '}',
      '.cbc-ny-grid {',
      '  display: flex; align-items: center; justify-content: center; gap: 8px; flex-wrap: wrap;',
      '}',
      '.cbc-ny-unit {',
      '  min-width: 62px; padding: 8px 10px; border-radius: 12px;',
      '  background: var(--fd-surface-subtle, #f7f7f4);',
      '  border: 1px solid var(--fd-border, #e5e7eb);',
      '  text-align: center;',
      '}',
      ':root[data-theme="dark"] .cbc-ny-unit {',
      '  background: var(--fd-surface-subtle, #202125);',
      '  border-color: var(--fd-border, #34363b);',
      '}',
      '.cbc-ny-val {',
      '  display: block; font-size: clamp(20px, 3.8vw, 26px); font-weight: 900;',
      '  line-height: 1.05; font-variant-numeric: tabular-nums;',
      '  color: var(--fd-text, #1f2933);',
      '}',
      '.cbc-ny-val.is-tick { animation: cbcNyFlip 0.28s ease-out; }',
      ':root[data-theme="dark"] .cbc-ny-val { color: var(--fd-text, #f7f7f5); }',
      '.cbc-ny-lbl {',
      '  display: block; margin-top: 2px; font-size: 10px; font-weight: 700;',
      '  letter-spacing: 0.06em; text-transform: uppercase;',
      '  color: var(--fd-text-muted, #8b929d);',
      '}',
      '.cbc-ny-sep {',
      '  font-weight: 900; font-size: 18px; color: var(--fd-brand, #c8762a);',
      '  margin-top: -12px;',
      '}',
      '.cbc-ny-link {',
      '  display: inline-flex; align-items: center; gap: 6px;',
      '  font-size: 13px; font-weight: 800; text-decoration: none;',
      '  color: var(--fd-brand, #c8762a);',
      '}',
      '.cbc-ny-link:hover { text-decoration: underline; }',
      '.cbc-ny-celebrate {',
      '  font-size: clamp(18px, 3.2vw, 22px); font-weight: 900;',
      '  color: var(--fd-text, #1f2933); padding: 4px 8px;',
      '}',
      ':root[data-theme="dark"] .cbc-ny-celebrate { color: var(--fd-text, #f7f7f5); }',
      '@keyframes cbcNyShimmer {',
      '  0% { background-position: 0% 0; }',
      '  100% { background-position: 200% 0; }',
      '}',
      '@keyframes cbcNyPulse {',
      '  0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.65); }',
      '  70% { box-shadow: 0 0 0 7px rgba(16, 185, 129, 0); }',
      '  100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }',
      '}',
      '@keyframes cbcNyFlip {',
      '  0% { transform: translateY(-4px) scale(1.06); color: var(--fd-brand, #c8762a); }',
      '  100% { transform: translateY(0) scale(1); }',
      '}',
      '@media (max-width: 420px) {',
      '  .cbc-ny-unit { min-width: 54px; padding: 7px 8px; }',
      '  .cbc-ny-sep { display: none; }',
      '}',
      '@media (prefers-reduced-motion: reduce) {',
      '  .cbc-ny-wrap::before, .cbc-ny-dot, .cbc-ny-val.is-tick { animation: none; }',
      '}'
    ].join('\n');
    document.head.appendChild(style);
  }

  function pad(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function mount() {
    if (document.getElementById(WIDGET_ID)) return;

    var heroContainer =
      document.querySelector('.fd-hero > .fd-container') ||
      document.querySelector('.hero-section > .container');
    if (!heroContainer) return;

    injectStyles();

    var wrap = document.createElement('div');
    wrap.id = WIDGET_ID;
    wrap.className = 'cbc-ny-wrap';
    wrap.setAttribute('role', 'region');
    wrap.setAttribute('aria-label', 'New Year 2027 Countdown');

    var top = document.createElement('div');
    top.className = 'cbc-ny-top';
    var dot = document.createElement('span');
    dot.className = 'cbc-ny-dot';
    var title = document.createElement('span');
    title.textContent = 'Countdown to 2027 \u00b7 Uganda (EAT)';
    top.appendChild(dot);
    top.appendChild(title);

    var grid = document.createElement('div');
    grid.className = 'cbc-ny-grid';

    var units = [
      { key: 'days', label: 'Days' },
      { key: 'hours', label: 'Hours' },
      { key: 'mins', label: 'Mins' },
      { key: 'secs', label: 'Secs' }
    ];
    var valueEls = {};

    units.forEach(function (u, idx) {
      var box = document.createElement('div');
      box.className = 'cbc-ny-unit';
      var val = document.createElement('span');
      val.className = 'cbc-ny-val';
      val.textContent = '00';
      var lbl = document.createElement('span');
      lbl.className = 'cbc-ny-lbl';
      lbl.textContent = u.label;
      box.appendChild(val);
      box.appendChild(lbl);
      grid.appendChild(box);
      valueEls[u.key] = val;

      if (idx < units.length - 1) {
        var sep = document.createElement('span');
        sep.className = 'cbc-ny-sep';
        sep.setAttribute('aria-hidden', 'true');
        sep.textContent = ':';
        grid.appendChild(sep);
      }
    });

    var link = document.createElement('a');
    link.className = 'cbc-ny-link';
    link.href = CARD_URL;
    link.textContent = '\ud83c\udf81 Send a 2027 Greeting Card \u2192';

    wrap.appendChild(top);
    wrap.appendChild(grid);
    wrap.appendChild(link);

    // Place cleanly right above the Hero <h1>
    var h1 = heroContainer.querySelector('h1');
    if (h1) {
      heroContainer.insertBefore(wrap, h1);
    } else {
      heroContainer.prepend(wrap);
    }

    var prev = { days: '', hours: '', mins: '', secs: '' };
    var timerId = null;

    function updateUnit(key, nextText) {
      var el = valueEls[key];
      if (!el || prev[key] === nextText) return;
      prev[key] = nextText;
      el.textContent = nextText;
      el.classList.remove('is-tick');
      void el.offsetWidth;
      el.classList.add('is-tick');
    }

    function tick() {
      var diff = TARGET_MS - Date.now();
      if (diff <= 0) {
        if (timerId) clearInterval(timerId);
        title.textContent = 'Happy New Year 2027!';
        grid.innerHTML = '';
        var msg = document.createElement('div');
        msg.className = 'cbc-ny-celebrate';
        msg.textContent = '\ud83c\udf89 Welcome to 2027, Uganda!';
        grid.appendChild(msg);
        return;
      }

      var totalSeconds = Math.floor(diff / 1000);
      var days = Math.floor(totalSeconds / 86400);
      var hours = Math.floor((totalSeconds % 86400) / 3600);
      var mins = Math.floor((totalSeconds % 3600) / 60);
      var secs = totalSeconds % 60;

      updateUnit('days', pad(days));
      updateUnit('hours', pad(hours));
      updateUnit('mins', pad(mins));
      updateUnit('secs', pad(secs));
    }

    tick();
    timerId = setInterval(tick, 1000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();

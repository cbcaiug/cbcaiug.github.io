const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const { parseDestination, parseFirestoreDestination, buildIntentUrl, parseIncomingIntent } = require('../js/front-door.js');
const { parseAssistantDocument } = require('../js/assistant-catalogue.js');

test('accepts HTTPS application destinations', () => {
  assert.equal(parseDestination('https://cbcaiug.web.app/'), 'https://cbcaiug.web.app/');
});

test('rejects insecure and Pages destinations', () => {
  assert.equal(parseDestination('http://cbcaiug.web.app'), null);
  assert.equal(parseDestination('javascript:alert(1)'), null);
  assert.equal(parseDestination('https://cbcaiug.github.io/'), null);
});

test('reads appLaunch from Firestore REST document', () => {
  const doc = { fields: { appLaunchJson: { stringValue: '{"destination":"https://cbcaiug.web.app/"}' } } };
  assert.equal(parseFirestoreDestination(doc), 'https://cbcaiug.web.app/');
});

test('builds bounded same-tab intent URLs', () => {
  const url = buildIntentUrl('https://cbcaiug.web.app/', {
    entry: 'explicit',
    intent: 'assistant',
    assistantName: 'Lesson Plans (NCDC)'
  });
  assert.equal(url.includes('cbc_entry=explicit'), true);
  assert.equal(url.includes('cbc_intent=assistant'), true);
  assert.equal(url.includes('cbc_assistant=Lesson'), true);
  assert.equal(url.includes('cbc_state='), true);
});

test('accepts a stable Pages Item Writer link and rejects untrusted destinations and malformed intents', () => {
  const intent = parseIncomingIntent('?cbc_entry=explicit&cbc_state=doc-link-123&cbc_intent=assistant&cbc_assistant=Item+Writer');
  assert.deepEqual(intent, { entry: 'explicit', intent: 'assistant', assistantName: 'Item Writer' });
  assert.equal(parseIncomingIntent('?cbc_entry=explicit&cbc_state=x&cbc_intent=assistant&cbc_assistant='), null);
  assert.deepEqual(parseIncomingIntent('?cbc_entry=explicit&cbc_state=x&cbc_intent=assistant&cbc_assistant=Item+Writer&destination=https://evil.example'), { entry: 'explicit', intent: 'assistant', assistantName: 'Item Writer' });
  assert.equal(parseIncomingIntent('?cbc_entry=passive&cbc_state=x&cbc_intent=assistant&cbc_assistant=Item+Writer'), null);
});

test('root and 404 remain Pages without forced app redirects', () => {
  const root = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const notFound = fs.readFileSync(path.join(__dirname, '..', '404.html'), 'utf8');
  assert.equal(root.includes('http-equiv="refresh"'), false);
  assert.equal(root.includes('window.location.replace'), false);
  assert.equal(notFound.includes('cbcaiug.web.app'), false);
});

test('old static catalogue is not an authority and app mapping entries remain available', () => {
  assert.equal(fs.existsSync(path.join(__dirname, '..', 'data', 'assistant-catalogue.json')), false);
  const appRoot = path.resolve(__dirname, '..', '..', 'cbcaiug_canvas_firebase');
  const mappings = fs.readFileSync(path.join(appRoot, 'assistantMappings.ts'), 'utf8');
  assert.equal(mappings.includes("'Lesson Plans (NCDC)'"), true);
});

test('Pages has install control and app host no install affordance', () => {
  const root = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const appIndex = fs.readFileSync(path.resolve(__dirname, '..', '..', 'cbcaiug_canvas_firebase', 'index.html'), 'utf8');
  const appSource = fs.readFileSync(path.resolve(__dirname, '..', '..', 'cbcaiug_canvas_firebase', 'App.tsx'), 'utf8');
  assert.equal(root.includes('id="installShortcut"'), true);
  assert.equal(appIndex.includes('rel="manifest"'), false);
  assert.equal(appSource.includes('showInstallModal'), false);
  assert.equal(appSource.includes('beforeinstallprompt'), false);
});

test('install control is a labelled header action outside the mobile drawer', () => {
  const header = fs.readFileSync(path.join(__dirname, '..', 'js', 'public-header.js'), 'utf8');
  assert.match(header, /id="installShortcut" class="fd-header-install"/);
  assert.match(header, /<span>Install<\/span>/);
  assert.equal(header.includes('id="installShortcut" class="fd-icon-btn"'), false);
});

test('Firestore nested assistant metadata is parsed and filtered', () => {
  const doc = {
    fields: {
      'Lesson Plans (NCDC)': {
        mapValue: { fields: {
          displayName: { stringValue: 'Lesson Plan Builder' },
          description: { stringValue: 'Build lesson plans.' },
          icon: { stringValue: 'fa-book' },
          categories: { arrayValue: { values: [{ stringValue: 'All' }, { stringValue: 'Secondary Syllabus' }] } },
          displayOrder: { integerValue: '7' },
          hidden: { booleanValue: false },
          status: { stringValue: 'active' },
          countryId: { stringValue: 'uganda' }
        } }
      },
      'Practice Activity Generator': {
        mapValue: { fields: {
          hidden: { booleanValue: true },
          countryId: { stringValue: 'uganda' }
        } }
      },
      'Image Generator': {
        mapValue: { fields: { status: { stringValue: 'disabled' }, hidden: { booleanValue: true } } }
      },
      'Educational Material Illustrator': {
        mapValue: { fields: { status: { stringValue: 'disabled' }, hidden: { booleanValue: true } } }
      },
      'Rwanda Lesson Plan Generator': {
        mapValue: { fields: { countryId: { stringValue: 'rwanda' } } }
      }
    }
  };
  const catalogue = parseAssistantDocument(doc);
  assert.equal(catalogue.assistants.length, 1);
  assert.equal(catalogue.assistants[0].name, 'Lesson Plans (NCDC)');
  assert.equal(catalogue.assistants[0].displayName, 'Lesson Plan Builder');
  assert.equal(catalogue.assistants[0].categories[1], 'Secondary Syllabus');
});

test('maintenance assistants remain visible but cannot launch', () => {
  const doc = { fields: {
    'Support Assistant': { mapValue: { fields: {
      hidden: { booleanValue: false },
      status: { stringValue: 'maintenance' },
      description: { stringValue: 'Support is being tuned.' },
      countryId: { stringValue: 'uganda' }
    } } }
  } };
  const catalogue = parseAssistantDocument(doc);
  assert.equal(catalogue.assistants[0].maintenance, true);
});

test('category construction removes duplicate All values case-insensitively', () => {
  const { buildCategories, primaryCategory } = require('../js/assistant-catalogue.js');
  const assistants = [
    { categories: ['All', 'Primary Syllabus'] },
    { categories: ['ALL', 'Student Tools'] },
    { categories: ['Primary Syllabus', 'All'] }
  ];
  assert.deepEqual(buildCategories(assistants), ['All', 'Primary Syllabus', 'Student Tools']);
  assert.equal(primaryCategory(assistants[0]), 'Primary Syllabus');
});

test('projects and homepage share public header navigation', () => {
  const root = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const projects = fs.readFileSync(path.join(__dirname, '..', 'projects.html'), 'utf8');
  assert.equal(root.includes('/js/public-header.js'), true);
  assert.equal(projects.includes('/js/public-header.js') || projects.includes('js/public-header.js'), true);
  assert.equal(projects.includes('css/front-door.css'), true);
  assert.equal(projects.includes('/admin.html') || projects.includes('admin.html'), true);
});

test('install invitation offers the Android app alongside the PWA shortcut', () => {
  const install = fs.readFileSync(path.join(__dirname, '..', 'js', 'front-door-install.js'), 'utf8');
  const styles = fs.readFileSync(path.join(__dirname, '..', 'css', 'front-door.css'), 'utf8');
  assert.match(install, /https:\/\/cbc-ai-tool\.en\.uptodown\.com\/android/);
  assert.match(install, /data-fd-android-download/);
  assert.match(install, /target="_blank" rel="noopener noreferrer"/);
  assert.match(install, /<img src="\/android-install-icon\.png" width="32" height="32" alt="">/);
  assert.match(styles, /\.fd-install-android-icon img \{ display: block; width: 32px; height: 32px;/);
  assert.match(install, /Install The CBC AI Tool/);
  assert.match(install, /cbc_install_invitation_dismissed_v2/);
  assert.match(install, /button\.addEventListener\('click', \(\) => openModal\(true\)\)/);
  assert.match(styles, /\.fd-install-android/);
  assert.match(styles, /#3ddc84/i);
});

test('loader, resource icons and install invitation are present', () => {
  const root = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const catalogue = fs.readFileSync(path.join(__dirname, '..', 'js', 'assistant-catalogue.js'), 'utf8');
  const publicResources = fs.readFileSync(path.join(__dirname, '..', 'js', 'public-resources.js'), 'utf8');
  const install = fs.readFileSync(path.join(__dirname, '..', 'js', 'front-door-install.js'), 'utf8');
  assert.equal(catalogue.includes('fd-logo-loader'), true);
  assert.equal(catalogue.includes('Loading CBC AI Assistants'), true);
  assert.equal(publicResources.includes('fd-resource-icon'), true);
  assert.equal(install.includes('display-mode: standalone'), true);
  assert.equal(install.includes('navigator.standalone'), true);
  assert.equal(install.includes('beforeinstallprompt'), true);
  assert.equal(install.includes('appinstalled'), true);
});

test('mobile front door keeps content in the viewport, exposes drawer labels and bounds install dialog', () => {
  const styles = fs.readFileSync(path.join(__dirname, '..', 'css', 'front-door.css'), 'utf8');
  assert.match(styles, /html \{[^}]*overflow-x: clip/);
  assert.match(styles, /body \{[\s\S]*?overflow-x: clip/);
  assert.match(styles, /\.fd-nav\.is-open \.fd-nav-text \{ display: inline; \}/);
  assert.match(styles, /\.fd-nav\.is-open \.fd-nav-control-label \{ display: inline; \}/);
  assert.match(styles, /\.fd-nav\.is-open \.fd-icon-btn \{ width: auto; min-width: 0;[\s\S]*?border: 0 !important; background: transparent !important/);
  assert.match(styles, /\.fd-nav\.is-open \.fd-btn \{ width: fit-content; align-self: flex-start; \}/);
  assert.match(styles, /\.fd-install-dialog \{[\s\S]*?max-height: calc\(100dvh - 24px\)/);
  assert.match(styles, /\.fd-install-brand > div \{ min-width: 0; \}/);
});

test('Firefox install action keeps instructions inside modal and distinguishes platforms', () => {
  const install = fs.readFileSync(path.join(__dirname, '..', 'js', 'front-door-install.js'), 'utf8');
  assert.equal(install.includes('firefox-desktop'), true);
  assert.equal(install.includes('firefox-android'), true);
  assert.equal(install.includes('showInstructionsInModal'), true);
  assert.equal(install.includes('data-fd-install-back'), true);
  assert.equal(install.includes('data-fd-install-close'), true);
  assert.equal(install.includes('does not provide a universal native install action'), true);
});

test('public resources come from app_links and expose no bundled support contacts', () => {
  const root = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const resources = fs.readFileSync(path.join(__dirname, '..', 'js', 'public-resources.js'), 'utf8');
  assert.equal(root.includes('wa.me/'), false);
  assert.equal(root.includes('whatsapp.com/channel'), false);
  assert.equal(root.includes('mailto:'), false);
  assert.equal(root.includes('tel:+'), false);
  assert.equal(root.includes('youtube.com'), false);
  assert.equal(root.includes('id="resourceGrid"'), true);
  assert.equal(resources.includes('settings/app_links'), true);
});

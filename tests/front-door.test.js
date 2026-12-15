const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const { parseDestination, parseFirestoreDestination, buildIntentUrl } = require('../js/front-door.js');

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
    assistantId: 'Lesson Plans (NCDC)'
  });
  assert.equal(url.includes('cbc_entry=explicit'), true);
  assert.equal(url.includes('cbc_intent=assistant'), true);
  assert.equal(url.includes('cbc_assistant=Lesson'), true);
  assert.equal(url.includes('cbc_state='), true);
});

test('root and 404 remain Pages without forced app redirects', () => {
  const root = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const notFound = fs.readFileSync(path.join(__dirname, '..', '404.html'), 'utf8');
  assert.equal(root.includes('http-equiv="refresh"'), false);
  assert.equal(root.includes('window.location.replace'), false);
  assert.equal(notFound.includes('cbcaiug.web.app'), false);
});

test('public catalogue names have app mapping entries', () => {
  const catalogue = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'assistant-catalogue.json'), 'utf8'));
  const appRoot = path.resolve(__dirname, '..', '..', 'cbcaiug_canvas_firebase');
  const mappings = fs.readFileSync(path.join(appRoot, 'assistantMappings.ts'), 'utf8');
  for (const assistant of catalogue.assistants) {
    assert.equal(mappings.includes(`'${assistant.name}'`), true, `Missing app mapping for ${assistant.name}`);
  }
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

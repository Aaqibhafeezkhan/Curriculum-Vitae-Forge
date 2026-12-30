'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

global.document = { addEventListener() {} };
const { writeStorageEntries } = require('../script.js');

test('attempts every storage write even when one key fails', () => {
  const writes = [];
  const storage = {
    setItem(key, value) {
      writes.push([key, value]);
      if (key === 'settings') throw new Error('Storage quota exceeded');
    },
  };

  const failures = writeStorageEntries(storage, [
    ['sections', { sections: [] }],
    ['settings', { theme: 'dark' }],
    ['versions', []],
  ]);

  assert.deepEqual(writes.map(([key]) => key), ['sections', 'settings', 'versions']);
  assert.deepEqual(failures, ['settings']);
  assert.equal(writes[0][1], JSON.stringify({ sections: [] }));
  assert.equal(writes[2][1], '[]');
});

test('returns no failures after storage becomes available again', () => {
  const writes = [];
  const storage = { setItem: (key, value) => writes.push([key, value]) };

  assert.deepEqual(writeStorageEntries(storage, [
    ['sections', { sections: [] }],
    ['settings', {}],
    ['versions', []],
  ]), []);
  assert.equal(writes.length, 3);
});

test('reports every key when browser storage is unavailable', () => {
  assert.deepEqual(writeStorageEntries(null, [
    ['sections', {}],
    ['settings', {}],
    ['versions', []],
  ]), ['sections', 'settings', 'versions']);
});

  
test('import validation accepts supported sections and rejects unsupported or oversized data', () => {
  const { validateImportedSections } = require('../script.js');
  assert.equal(validateImportedSections([{ type: 'summary', html: '<p>Summary</p>' }]), true);
  assert.equal(validateImportedSections([{ type: 'unknown-section', html: '<p>Text</p>' }]), false);
  assert.equal(validateImportedSections([{ type: 'summary', html: 'x'.repeat(250001) }]), false);
  assert.equal(validateImportedSections(Array.from({ length: 51 }, () => ({ type: 'summary', html: '' }))), false);
});

test('import settings only allow bounded, supported presentation values', () => {
  const { validateImportedSettings } = require('../script.js');
  assert.equal(validateImportedSettings({ theme: 'dark', fontSize: 16, accentColor: '#123abc' }), true);
  assert.equal(validateImportedSettings({ theme: 'system' }), false);
  assert.equal(validateImportedSettings({ accentColor: 'url(javascript:alert(1))' }), false);
  assert.equal(validateImportedSettings({ accentColor: '#12345' }), false);
  assert.equal(validateImportedSettings({ accentColor: '#1234567' }), false);
  assert.equal(validateImportedSettings({ accentColor: '#12345678' }), true);
  assert.equal(validateImportedSettings({ injected: true }), false);
  assert.equal(validateImportedSettings({ fontSize: 999 }), false);
});

test('import HTML keeps supported formatting and removes active or unsafe content', () => {
  const { sanitizeImportedHtml } = require('../script.js');
  const text = (textContent) => ({ nodeType: 3, textContent });
  const element = (tagName, attributes = {}, childNodes = []) => ({
    nodeType: 1,
    tagName: tagName.toUpperCase(),
    childNodes,
    getAttribute(name) { return Object.prototype.hasOwnProperty.call(attributes, name) ? attributes[name] : null; },
  });
  const fragment = (childNodes = []) => ({
    nodeType: 11,
    childNodes,
    appendChild(node) {
      if (node.nodeType === 11) this.childNodes.push(...node.childNodes);
      else this.childNodes.push(node);
      return node;
    },
  });
  const outputElement = (tagName) => ({
    nodeType: 1,
    tagName: tagName.toUpperCase(),
    attributes: {},
    childNodes: [],
    setAttribute(name, value) { this.attributes[name] = value; },
    appendChild(node) {
      if (node.nodeType === 11) this.childNodes.push(...node.childNodes);
      else this.childNodes.push(node);
      return node;
    },
  });
  const sourceTree = fragment([
    element('div', { class: 'experience-item unknown', onclick: 'alert(1)' }, [
      element('h3', { contenteditable: 'true', onmouseover: 'alert(2)' }, [text('Staff Engineer')]),
      element('script', {}, [text('alert(3)')]),
      element('a', { href: 'javascript:alert(4)', target: '_blank' }, [text('unsafe link')]),
      element('a', { href: 'https://example.com', onclick: 'alert(5)' }, [text('safe link')]),
      element('iframe', { src: 'https://evil.example' }, []),
    ]),
  ]);
  const originalDocument = global.document;
  global.document = {
    createElement(tagName) {
      if (tagName === 'template') {
        const template = { content: fragment() };
        Object.defineProperty(template, 'innerHTML', { set() { template.content = sourceTree; } });
        return template;
      }
      return outputElement(tagName);
    },
    createDocumentFragment() { return fragment(); },
    createTextNode(textContent) { return text(textContent); },
  };
  try {
    const clean = sanitizeImportedHtml('<div onclick="alert(1)">ignored parser fixture</div>');
    const [root] = clean.childNodes;
    assert.equal(root.tagName, 'DIV');
    assert.equal(root.attributes.class, 'experience-item');
    assert.equal(root.attributes.onclick, undefined);
    assert.equal(root.childNodes.some(child => child.tagName === 'SCRIPT'), false);
    assert.equal(root.childNodes.some(child => child.tagName === 'IFRAME'), false);
    const heading = root.childNodes.find(child => child.tagName === 'H3');
    assert.equal(heading.attributes.contenteditable, 'true');
    assert.equal(heading.attributes.onmouseover, undefined);
    const links = root.childNodes.filter(child => child.tagName === 'A');
    assert.equal(links[0].attributes.href, undefined);
    assert.equal(links[1].attributes.href, 'https://example.com');
    assert.equal(links[1].attributes.rel, 'noopener noreferrer');
    assert.equal(links[1].attributes.onclick, undefined);
  } finally {
    global.document = originalDocument;
  }
});

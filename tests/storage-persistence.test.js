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

'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

global.document = { addEventListener() {} };
const { resolvePdfExport } = require('../script.js');

test('uses html2pdf.js when the library loaded', () => {
  assert.equal(resolvePdfExport(function html2pdf() {}), 'html2pdf');
});

test('falls back to browser print when the PDF library is unavailable', () => {
  assert.equal(resolvePdfExport(undefined), 'print');
  assert.equal(resolvePdfExport(null), 'print');
  assert.equal(resolvePdfExport({}), 'print');
});

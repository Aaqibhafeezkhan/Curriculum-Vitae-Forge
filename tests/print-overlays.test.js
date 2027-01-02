'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

// Overlays are position: fixed, so the browser prints them over the resume
// unless the print rules hide them (for example, Export PDF from the command palette).
const css = fs.readFileSync(path.join(__dirname, '..', 'style.css'), 'utf8');

function printBlock() {
  const start = css.indexOf('@media print');
  assert.notEqual(start, -1, 'style.css has a print media block');
  const open = css.indexOf('{', start);
  let depth = 0;
  for (let i = open; i < css.length; i++) {
    if (css[i] === '{') depth++;
    if (css[i] === '}') {
      depth--;
      if (depth === 0) return css.slice(start, i + 1);
    }
  }
  assert.fail('print media block is not closed');
}

function printRules() {
  return printBlock().replace('@media print', '').replace(/\s+/g, ' ');
}

test('the command palette is hidden when printing', () => {
  assert.match(printRules(), /\.command-palette-overlay\s*[,{][^}]*display:\s*none\s*!important/);
});

test('modal overlays are hidden when printing', () => {
  assert.match(printRules(), /\.panel-overlay\s*[,{][^}]*display:\s*none\s*!important/);
});

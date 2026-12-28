'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

// script.js is a browser file; it only needs a document at load time.
global.document = { addEventListener() {} };
const { decodeHtmlEntities, plainTextBlocksFromHtml, plainTextFromSections } = require('../script.js');

const section = (type, html) => ({ type, html });
const lines = (...parts) => parts.join('\n');

test('preserves section order, headings, labels and bullets', () => {
  const resume = [
    section('header', `
      <h1 contenteditable="true" data-placeholder="Your Name">Jane Doe</h1>
      <p contenteditable="true" data-placeholder="Professional Title">Senior Software Engineer</p>
      <p contenteditable="true" data-placeholder="email@example.com | Phone | City, Country">jane@example.com | +1 555 0100 | Berlin, Germany</p>
      <p contenteditable="true" data-placeholder="LinkedIn URL | Portfolio URL"><a href="https://github.com/janedoe">GitHub</a> | <a href="https://jane.dev">jane.dev</a></p>
    `),
    section('summary', `
      <h2 contenteditable="true" data-placeholder="Professional Summary">Professional Summary</h2>
      <p contenteditable="true" data-placeholder="Write a concise 2-3 sentence overview of your professional background, key strengths, and career goals.">Engineer with 8 years of experience building web platforms.</p>
    `),
    section('experience', `
      <h2 contenteditable="true" data-placeholder="Work Experience">Work Experience</h2>
      <div class="experience-item">
        <h3 contenteditable="true" data-placeholder="Job Title">Staff Engineer</h3>
        <p contenteditable="true" data-placeholder="Company Name | City | Start Date - End Date">Acme Corp | Berlin | 2021 - Present</p>
        <ul>
          <li contenteditable="true" data-placeholder="Describe a key achievement or responsibility">Led a team of 6 engineers</li>
          <li contenteditable="true" data-placeholder="Quantify the impact where possible">Built a billing service handling 1M requests/day</li>
        </ul>
      </div>
    `),
    section('skills', `
      <h2 contenteditable="true" data-placeholder="Skills">Skills</h2>
      <p contenteditable="true" data-placeholder="Languages: JavaScript, Python, SQL">Languages: JavaScript, TypeScript, Python</p>
    `),
  ];

  assert.equal(plainTextFromSections(resume), lines(
    'Jane Doe',
    'Senior Software Engineer',
    'jane@example.com | +1 555 0100 | Berlin, Germany',
    'GitHub (https://github.com/janedoe) | jane.dev',
    '',
    'Professional Summary',
    'Engineer with 8 years of experience building web platforms.',
    '',
    'Work Experience',
    'Staff Engineer',
    'Acme Corp | Berlin | 2021 - Present',
    '- Led a team of 6 engineers',
    '- Built a billing service handling 1M requests/day',
    '',
    'Skills',
    'Languages: JavaScript, TypeScript, Python',
  ));
});

test('keeps multiline content, Unicode and decoded entities', () => {
  const html = `
    <h2 data-placeholder="Projects">Projects</h2>
    <h3>Open Résumé Tools — 日本語</h3>
    <p>Line one<br>Line two</p>
    <div>First div line</div><div>Second div line</div>
    <ul>
      <li>Bullet one<br>continued line</li>
      <li>R&amp;D caf&eacute; &mdash; &#x2013; &#8212;</li>
    </ul>
    <p>Emoji 🚀 and dashes &mdash; &#x2013; &#8212;</p>
  `;

  assert.equal(plainTextFromSections([section('projects', html)]), lines(
    'Projects',
    'Open Résumé Tools — 日本語',
    'Line one',
    'Line two',
    'First div line',
    'Second div line',
    '- Bullet one',
    '  continued line',
    '- R&D café — – —',
    'Emoji 🚀 and dashes — – —',
  ));

  assert.equal(decodeHtmlEntities('&amp; &lt; &gt; &quot; &#39; &#x1F680; &eacute; &nbsp;x &unknown;'), '& < > " \' 🚀 é  x &unknown;');
});

test('includes useful link destinations and leaves plain URLs untouched', () => {
  const html = `
    <h1>Jane</h1>
    <p>
      <a href="https://github.com/jane">https://github.com/jane</a> |
      <a href="https://jane.dev/">jane.dev</a> |
      <a href="mailto:jane@example.com">jane@example.com</a> |
      <a href="tel:+15550100">+1 555 0100</a> |
      <a href="https://example.com">Portfolio</a> |
      <a href="https://only.example"></a> |
      plain https://plain.example
    </p>
  `;

  assert.equal(plainTextFromSections([section('header', html)]), lines(
    'Jane',
    'https://github.com/jane | jane.dev | jane@example.com | +1 555 0100 | Portfolio (https://example.com) | https://only.example | plain https://plain.example',
  ));
});

test('preserves bullets when list items contain nested blocks and nested lists', () => {
  const html = '<ul><li><p>Led the migration</p></li><li><p>Owned reliability</p><ul><li><p>Added recovery tests</p></li></ul></li></ul>';
  assert.equal(plainTextFromSections([section('experience', html)]), lines(
    'Experience',
    '- Led the migration',
    '- Owned reliability',
    '- Added recovery tests',
  ));
});

test('omits placeholders, editor controls, empty sections and whitespace-only content', () => {
  assert.equal(plainTextFromSections([]), '');
  assert.equal(plainTextFromSections(null), '');
  assert.equal(plainTextFromSections([section('summary', '<p>   </p>')]), '');
  assert.equal(plainTextFromSections([section('skills', '<h2 data-placeholder="Skills">Skills</h2>')]), '');

  const resume = [
    section('header', `
      <h1 contenteditable="true" data-placeholder="Your Name">Your Name</h1>
      <p contenteditable="true" data-placeholder="Professional Title">Professional Title</p>
    `),
    section('summary', `
      <h2 data-placeholder="Professional Summary">Professional Summary</h2>
      <p data-placeholder="Write a concise 2-3 sentence overview of your professional background, key strengths, and career goals.">Write a concise 2-3 sentence overview of your professional background, key strengths, and career goals.</p>
    `),
    section('experience', `
      <h2 data-placeholder="Work Experience">Work Experience</h2>
      <div class="section-toolbar" contenteditable="false"><button type="button">Move up</button><button type="button">Delete</button></div>
      <p>   </p>
      <ul><li data-placeholder="Describe a key achievement or responsibility">Describe a key achievement or responsibility</li></ul>
    `),
    section('skills', '<h2 data-placeholder="Skills">Skills</h2>'),
    section('projects', `
      <h2 data-placeholder="Projects">Projects</h2>
      <p><button type="button">Delete</button><span contenteditable="false">drag handle</span><span aria-hidden="true">×</span>Real content</p>
      <ul><li>Shipped <a href="mailto:team@example.com">Email</a> flow</li></ul>
    `),
  ];

  assert.equal(plainTextFromSections(resume), lines(
    'Projects',
    'Real content',
    '- Shipped Email (team@example.com) flow',
  ));
});

test('falls back to the section title, keeps unknown sections and skips heading-only sections', () => {
  const resume = [
    section('education', '<h3>B.Sc. Computer Science</h3><p>TU Berlin | 2014 - 2018</p>'),
    section('volunteering', '<h2>Community Work</h2>'),
    section('custom', '<h2>Awards</h2><p>Best Paper 2023</p>'),
    section('languages', '<h2 data-placeholder="Languages">Languages</h2><p>English: Native | German: B2</p>'),
    null,
    section('skills', '<h2 data-placeholder="Skills">Skills</h2><p>Go, Rust</p>'),
  ];

  assert.equal(plainTextFromSections(resume), lines(
    'Education',
    'B.Sc. Computer Science',
    'TU Berlin | 2014 - 2018',
    '',
    'Awards',
    'Best Paper 2023',
    '',
    'Languages',
    'English: Native | German: B2',
    '',
    'Skills',
    'Go, Rust',
  ));

  assert.deepEqual(plainTextBlocksFromHtml('<h2>Title</h2><p>Body</p>'), [
    { kind: 'h2', text: 'Title' },
    { kind: 'p', text: 'Body' },
  ]);
});

test('plain-text export and copy actions are wired in the editor', () => {
  const root = path.join(__dirname, '..');
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const script = fs.readFileSync(path.join(root, 'script.js'), 'utf8');
  assert.match(html, /id="exportTextBtn" aria-label="Export resume as an ATS-friendly plain text file"/);
  assert.match(html, /id="copyTextBtn" aria-label="Copy the resume as plain text to the clipboard"/);
  assert.match(script, /label: 'Export Plain Text', shortcut: '', action: 'exportPlainText'/);
  assert.match(script, /label: 'Copy Plain Text', shortcut: '', action: 'copyPlainText'/);
  assert.match(script, /exportPlainText: exportPlainText/);
  assert.match(script, /copyPlainText: copyPlainText/);
  assert.match(script, /showToast\('Plain text exported successfully', 'success'\)/);
  assert.match(script, /showToast\('Plain text copied to clipboard', 'success'\)/);
  assert.match(script, /setTimeout\(\(\) => URL\.revokeObjectURL\(url\), 1000\)/);
});

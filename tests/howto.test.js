// SS1102-GLOWGRID-NO-HOWTO (games rule, Principal 2026-10-17): Glowgrid carries a plain How to play block, closed on load, opened by a button.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

test('How to play button and section exist', () => {
  assert.match(html, /id="btn-howto"[^>]*aria-controls="how-to-play"/);
  assert.match(html, /id="how-to-play"/);
  assert.match(html, /<h2 id="htp-title">How to play<\/h2>/);
});
test('the section is closed on load', () => {
  const m = html.match(/<[a-z]+[^>]*id="how-to-play"[^>]*>/);
  assert.ok(m && /hidden/.test(m[0]), m && m[0]);
});

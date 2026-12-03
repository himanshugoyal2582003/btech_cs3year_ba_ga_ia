const test = require('node:test');
const assert = require('node:assert/strict');
const { escapeRegex } = require('../src/utils/search');

test('escapeRegex treats search terms as literal text', () => {
  assert.equal(escapeRegex('foo.*(bar)'), 'foo\\.\\*\\(bar\\)');
});

test('escapeRegex preserves ordinary search terms', () => {
  assert.equal(escapeRegex('studio project'), 'studio project');
});

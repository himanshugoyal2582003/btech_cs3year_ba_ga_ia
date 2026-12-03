const test = require('node:test');
const assert = require('node:assert/strict');
const { escapeRegex } = require('../src/utils/search');
const { escapeHtml } = require('../src/utils/html');

test('escapeRegex treats search terms as literal text', () => {
  assert.equal(escapeRegex('foo.*(bar)'), 'foo\\.\\*\\(bar\\)');
});

test('escapeRegex preserves ordinary search terms', () => {
  assert.equal(escapeRegex('studio project'), 'studio project');
});

test('escapeHtml encodes markup and quote characters', () => {
  assert.equal(escapeHtml(`<script a="b">it's & ok</script>`), '&lt;script a=&quot;b&quot;&gt;it&#39;s &amp; ok&lt;/script&gt;');
});

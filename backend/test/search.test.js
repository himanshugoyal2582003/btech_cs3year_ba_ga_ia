const test = require('node:test');
const assert = require('node:assert/strict');
const { escapeRegex } = require('../src/utils/search');
const { escapeHtml } = require('../src/utils/html');
const errorHandler = require('../src/middlewares/errorHandler');

test('escapeRegex treats search terms as literal text', () => {
  assert.equal(escapeRegex('foo.*(bar)'), 'foo\\.\\*\\(bar\\)');
});

test('escapeRegex preserves ordinary search terms', () => {
  assert.equal(escapeRegex('studio project'), 'studio project');
});

test('escapeHtml encodes markup and quote characters', () => {
  assert.equal(escapeHtml(`<script a="b">it's & ok</script>`), '&lt;script a=&quot;b&quot;&gt;it&#39;s &amp; ok&lt;/script&gt;');
});

test('errorHandler returns 400 for malformed JSON without echoing parser details', () => {
  assert.deepEqual(runErrorHandler({ type: 'entity.parse.failed', message: 'sensitive parser detail' }), {
    status: 400,
    body: {
      success: false,
      error: { code: 'INVALID_JSON', message: 'Request body contains invalid JSON' },
    },
  });
});

test('errorHandler returns 413 for oversized request bodies', () => {
  assert.deepEqual(runErrorHandler({ type: 'entity.too.large' }), {
    status: 413,
    body: {
      success: false,
      error: { code: 'PAYLOAD_TOO_LARGE', message: 'Request body exceeds the allowed size' },
    },
  });
});

function runErrorHandler(error) {
  let status;
  let body;
  errorHandler(error, {}, {
    status(value) {
      status = value;
      return this;
    },
    json(value) {
      body = value;
      return this;
    },
  }, () => {});
  return { status, body };
}

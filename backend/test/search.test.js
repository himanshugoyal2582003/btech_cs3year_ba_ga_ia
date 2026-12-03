const test = require('node:test');
const assert = require('node:assert/strict');
const { escapeRegex } = require('../src/utils/search');
const { escapeHtml } = require('../src/utils/html');
const errorHandler = require('../src/middlewares/errorHandler');
const jwt = require('jsonwebtoken');
const { authenticate } = require('../src/middlewares/auth');
const { Enquiry } = require('../src/models/Enquiry');
const { Project } = require('../src/models/Project');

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

test('authenticate fails closed when JWT_SECRET is missing', () => {
  const previousSecret = process.env.JWT_SECRET;
  delete process.env.JWT_SECRET;
  let error;
  authenticate({ headers: { authorization: 'Bearer token' } }, {}, (value) => {
    error = value;
  });
  if (previousSecret !== undefined) process.env.JWT_SECRET = previousSecret;
  assert.equal(error.statusCode, 500);
  assert.equal(error.code, 'AUTH_NOT_CONFIGURED');
});

test('authenticate rejects tokens with a non-HS256 algorithm', () => {
  const previousSecret = process.env.JWT_SECRET;
  process.env.JWT_SECRET = 'test-secret';
  const token = jwt.sign({ sub: 'user-id' }, 'test-secret', { algorithm: 'HS384' });
  let error;
  authenticate({ headers: { authorization: `Bearer ${token}` } }, {}, (value) => {
    error = value;
  });
  if (previousSecret === undefined) delete process.env.JWT_SECRET;
  else process.env.JWT_SECRET = previousSecret;
  assert.equal(error.code, 'INVALID_TOKEN');
});

test('models define indexes for their default list sort patterns', () => {
  assert.ok(Enquiry.schema.indexes().some(([index]) => index.createdAt === -1));
  assert.ok(
    Project.schema
      .indexes()
      .some(
        ([index]) =>
          index.isPublished === 1 && index.order === 1 && index.createdAt === -1
      )
  );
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

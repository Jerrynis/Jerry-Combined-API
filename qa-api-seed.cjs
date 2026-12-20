// Regression checks for random-image cache headers and seeded JSON URLs. Not part of the Worker.
const assert = require('assert');
const crypto = require('crypto');
const BASE = process.env.BASE || 'http://127.0.0.1:8787';
const sha = buf => crypto.createHash('sha256').update(buf).digest('hex');

async function sameSeededUrlTwice(url, label) {
  const [a, b] = await Promise.all([fetch(url, { cache: 'no-store' }), fetch(url, { cache: 'no-store' })]);
  assert.strictEqual(a.status, 200, label + ' first status');
  assert.strictEqual(b.status, 200, label + ' second status');
  assert.match(a.headers.get('content-type') || '', /^image\//, label + ' image type');
  assert.match(a.headers.get('cache-control') || '', /immutable/, label + ' seeded URL is immutable-cacheable');
  const [ba, bb] = await Promise.all([a.arrayBuffer(), b.arrayBuffer()]);
  assert.ok(ba.byteLength > 5000, label + ' has image bytes');
  assert.strictEqual(sha(Buffer.from(ba)), sha(Buffer.from(bb)), label + ' same seeded URL must return identical bytes');
  console.log('SEEDED STABLE OK', label, { bytes: ba.byteLength, sha: sha(Buffer.from(ba)).slice(0, 12) });
}

async function directRandom(path, label) {
  const res = await fetch(BASE + path, { redirect: 'manual' });
  assert.strictEqual(res.status, 200, `${label} direct visit returns image directly (no redirect)`);
  assert.strictEqual(res.headers.get('location'), null, `${label} has no redirect location`);
  assert.match(res.headers.get('content-type') || '', /^image\//, `${label} image content type`);
  assert.match(res.headers.get('cache-control') || '', /private.*max-age=300/, `${label} cacheable for save/download: ${res.headers.get('cache-control')}`);
  const bytes = Buffer.from(await res.arrayBuffer());
  assert.ok(bytes.byteLength > 5000, `${label} has bytes`);
  console.log('DIRECT RANDOM CACHE HEADER OK', label, { bytes: bytes.byteLength, sha: sha(bytes).slice(0, 12), cacheControl: res.headers.get('cache-control') });
}

(async () => {
  // Unseeded direct URLs are random on every server request, but carry a private cache header so Save uses the shown image.
  await directRandom('/ba/random', 'BA official');
  await directRandom('/ba/wallpaper?orientation=landscape', 'BA wallpaper');
  await directRandom('/anime/random?orientation=portrait', 'Anime');

  // Explicit seed stays direct, is deterministic and strongly cacheable.
  const explicit = await fetch(BASE + '/ba/random?t=stable-direct-test');
  assert.strictEqual(explicit.status, 200, 'explicit seed is served directly');
  assert.match(explicit.headers.get('cache-control') || '', /immutable/, 'explicit seeded response is immutable');
  await sameSeededUrlTwice(BASE + '/ba/random?t=stable-direct-test', 'explicit BA seed');

  // JSON responses hand back a fixed-seed URL that is reusable / immutable-cacheable.
  const checks = [
    ['/ba/json', (u, j) => { assert.ok(u.searchParams.get('t'), 'ba json seed'); assert.ok(!u.searchParams.has('orientation'), 'ba official json has no forced orientation'); }],
    ['/ba/wallpaper/json?orientation=portrait', (u, j) => { assert.ok(u.searchParams.get('t'), 'ba wallpaper json seed'); assert.strictEqual(u.searchParams.get('orientation'), 'portrait', 'ba wallpaper json orientation'); assert.strictEqual(j.orientation, 'portrait'); }],
    ['/anime/json?orientation=landscape', (u, j) => { assert.ok(u.searchParams.get('t'), 'anime json seed'); assert.strictEqual(u.searchParams.get('orientation'), 'landscape', 'anime json orientation'); assert.strictEqual(j.orientation, 'landscape'); }],
  ];
  for (const [path, validate] of checks) {
    const res = await fetch(BASE + path);
    assert.strictEqual(res.status, 200, path + ' status');
    const json = await res.json();
    assert.strictEqual(json.code, 200, path + ' code');
    const url = new URL(json.url, BASE);
    assert.strictEqual(url.origin, BASE, path + ' url origin');
    validate(url, json);
    await sameSeededUrlTwice(url.href, path + ' returned URL');
  }
  console.log('ALL RANDOM-IMAGE CACHE / SEED CHECKS PASSED');
})().catch(err => { console.error('SEED QA FAILED:', err); process.exit(1); });

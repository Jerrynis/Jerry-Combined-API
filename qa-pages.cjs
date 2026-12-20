// Static + runtime smoke checks for the generated HTML. Not part of the Worker.
const assert = require('assert');
const pages = require('./.test-build/pages.js');

const BASE = 'http://127.0.0.1:8787';
const ICON = 'https://www.jerrynis.com/favicon/icon.png';
const pagePaths = ['/', '/ba', '/anime', '/bing', '/hotsearch', '/hitokoto', '/weather', '/music'];
const forbidden = ['api.jerrynis.com', 'img.jerry-nis.top', 'fonts.googleapis.com', 'fonts.gstatic.com'];

(async () => {
  let passed = 0;
  for (const path of pagePaths) {
    const res = await fetch(BASE + path);
    const html = await res.text();
    assert.strictEqual(res.status, 200, `${path} status`);
    assert.match(res.headers.get('content-type') || '', /text\/html/, `${path} content type`);
    assert.ok(html.startsWith('<!DOCTYPE html>'), `${path} doctype`);
    assert.ok(html.includes('data-wallpaper="loading"'), `${path} wallpaper initial state`);
    assert.ok(html.includes('wallpaper-layer') && html.includes('/ba/wallpaper?orientation=auto'), `${path} wallpaper background`);
    assert.ok(html.includes('backdrop-filter: blur'), `${path} glass CSS`);
    assert.ok(html.includes('data-wallpaper-refresh'), `${path} wallpaper refresh control`);
    assert.ok(html.includes(`data-site-origin`), `${path} origin marker`);
    assert.ok(html.includes('id="pageLoader"') && html.includes('page-loader is-visible'), `${path} PageLoader present`);
    assert.ok(html.includes(`rel="icon" type="image/png" href="${ICON}"`), `${path} favicon uses the requested logo URL`);
    assert.ok(html.includes(`class="brand-mark"><img src="${ICON}"`), `${path} navbar logo uses the requested logo URL`);
    assert.ok(html.includes(`class="page-loader__mark"><img src="${ICON}"`), `${path} PageLoader logo uses the requested logo URL`);
    assert.ok(html.includes('id="routeProgress"'), `${path} route progress bar present`);
    assert.ok(html.includes('data-shared-script'), `${path} shared script separated`);
    assert.ok(html.includes('initSeamlessRouter') && html.includes('JerryRouter'), `${path} SPA router bundled`);
    assert.ok(html.includes("fetch(url, { cache: 'no-store' })") && html.includes('/ba/wallpaper?orientation=auto&_bg='), `${path} wallpaper loader bundled`);
    if (path !== '/') assert.ok(html.includes('<script data-page-script>'), `${path} page script separated`);
    for (const bad of forbidden) assert.ok(!html.includes(bad), `${path} still includes ${bad}`);
    if (path !== '/') {
      assert.ok(html.includes(`<code data-site-origin>${BASE}</code>`), `${path} origin strip reflects request origin`);
      assert.ok(html.includes(`GET ${BASE}/`), `${path} examples use request origin`);
      assert.ok(!html.includes('<pre>GET /'), `${path} still has relative GET example`);
    } else {
      assert.ok(html.includes(`title="${BASE}"`), '/ hero console reflects request origin');
      assert.ok(html.includes('card--ba') && html.includes('card--weather'), '/ bento module cards');
    }
    const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1]);
    assert.ok(scripts.length >= 1, `${path} has inline script`);
    for (const s of scripts) {
      try { new Function(s); } catch (e) { throw new Error(`${path} script syntax error: ${e.message}`); }
    }
    passed++;
    console.log(`PAGE OK ${path} (${html.length} bytes)`);
  }

  // Domain-agnostic rendering checks.
  const alt = 'https://vanilla.example.test:8443';
  const altCases = [
    ['/', pages.navPage(alt)],
    ['/ba', pages.baDocPage(alt)],
    ['/anime', pages.animeDocPage(alt)],
    ['/bing', pages.bingDocPage(alt)],
    ['/hotsearch', pages.hotsearchDocPage(alt)],
    ['/hitokoto', pages.hitokotoDocPage(alt)],
    ['/weather', pages.weatherDocPage(alt)],
    ['/music', pages.musicDocPage(alt)],
  ];
  for (const [name, html] of altCases) {
    assert.ok(html.includes(alt), `${name} embeds alternate origin`);
    for (const bad of forbidden) assert.ok(!html.includes(bad), `${name} alt still includes ${bad}`);
    assert.ok(!html.includes(BASE), `${name} alt must not contain local test origin`);
    assert.ok(!html.includes('https://api.jerrynis.com'), `${name} alt still hardcoded`);
  }
  const plain = html => html.replace(/&quot;/g, '"').replace(/&amp;/g, '&');
  assert.ok(plain(pages.baDocPage(alt)).includes(`"url": "${alt}/ba/random"`), 'BA JSON sample uses alternate origin');
  assert.ok(plain(pages.baDocPage(alt)).includes(`"url": "${alt}/ba/wallpaper"`), 'BA wallpaper JSON sample uses alternate origin');
  assert.ok(plain(pages.animeDocPage(alt)).includes(`"url": "${alt}/anime/random"`), 'Anime JSON sample uses alternate origin');
  assert.ok(!pages.navPage('').includes('api.jerrynis.com'), 'empty origin render is safe');
  console.log('DOMAIN-AGNOSTIC RENDERING OK');

  // Basic API responses.
  const health = await (await fetch(BASE + '/health')).json();
  assert.strictEqual(health.status, 'ok');
  assert.strictEqual(health.version, '1.2.0');
  const favicon = await fetch(BASE + '/favicon.ico', { redirect: 'manual' });
  assert.strictEqual(favicon.status, 302);
  assert.strictEqual(favicon.headers.get('location'), ICON);
  const quote = await (await fetch(BASE + '/hitokoto/random')).json();
  assert.strictEqual(quote.code, 200);
  assert.ok(quote.data && quote.data.text);
  const baJson = await (await fetch(BASE + '/ba/json')).json();
  assert.strictEqual(baJson.code, 200);
  assert.ok(baJson.url.startsWith(BASE + '/ba/random'), 'BA JSON url is self-origin');
  const wpJson = await (await fetch(BASE + '/ba/wallpaper/json?orientation=portrait')).json();
  assert.strictEqual(wpJson.orientation, 'portrait');
  assert.ok(wpJson.url.startsWith(BASE + '/ba/wallpaper'), 'BA wallpaper JSON url is self-origin');
  const animeJson = await (await fetch(BASE + '/anime/json?orientation=landscape')).json();
  assert.strictEqual(animeJson.orientation, 'landscape');
  assert.ok(animeJson.url.startsWith(BASE + '/anime/random'), 'Anime JSON url is self-origin');
  console.log('API BASIC SMOKE OK');
  console.log(`ALL PAGE CHECKS PASSED (${passed} pages; alternate origin ${alt})`);
})().catch(err => { console.error('QA FAILED:', err); process.exit(1); });

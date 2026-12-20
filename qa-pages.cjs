// Static + runtime smoke checks for the optimized HTML/assets/SPA payload. Not part of the Worker.
const assert = require('assert');
const pages = require('./.test-build/pages.js');

const BASE = 'http://127.0.0.1:8787';
const API = 'https://api.jerrynis.com';
const ICON = 'https://www.jerrynis.com/favicon/icon.png';
const pagePaths = ['/', '/ba', '/anime', '/bing', '/hotsearch', '/hitokoto', '/weather', '/music'];
const forbidden = ['img.jerry-nis.top', 'fonts.googleapis.com', 'fonts.gstatic.com'];

(async () => {
  // Shared assets are external, versioned and long-cached.
  const homeRes = await fetch(BASE + '/');
  const homeHtml = await homeRes.text();
  const cssPath = (homeHtml.match(/<link rel="stylesheet" href="(\/assets\/app\.css\?v=[^"]+)"/) || [])[1];
  const jsPath = (homeHtml.match(/<script src="(\/assets\/app\.js\?v=[^"]+)" data-shared-script><\/script>/) || [])[1];
  assert.ok(cssPath, 'home links versioned external CSS');
  assert.ok(jsPath, 'home loads versioned external shared JS');
  const [cssRes, jsRes] = await Promise.all([fetch(BASE + cssPath), fetch(BASE + jsPath)]);
  assert.strictEqual(cssRes.status, 200);
  assert.strictEqual(jsRes.status, 200);
  assert.match(cssRes.headers.get('content-type') || '', /^text\/css/, 'CSS content type');
  assert.match(jsRes.headers.get('content-type') || '', /^application\/javascript/, 'JS content type');
  assert.match(cssRes.headers.get('cache-control') || '', /max-age=31536000.*immutable/, 'CSS immutable cache');
  assert.match(jsRes.headers.get('cache-control') || '', /max-age=31536000.*immutable/, 'JS immutable cache');
  const css = await cssRes.text();
  const sharedJs = await jsRes.text();
  const combined = homeHtml + '\n' + css + '\n' + sharedJs;
  assert.ok(css.includes('position: fixed; top: 0; left: 0; right: 0; z-index: 100;'), 'fixed navbar CSS');
  assert.ok(css.includes('backdrop-filter'), 'glass theme CSS');
  assert.ok(css.includes('.cards-grid') && css.includes('.hero-console') && css.includes('.preview-panel'), 'full frosted theme CSS');
  assert.ok(!css.includes('wallpaper-refresh') && !css.includes('navbar-tools'), 'dead nav controls CSS removed');
  assert.ok(sharedJs.includes("var SITE_ORIGIN = 'https://api.jerrynis.com';"), 'fixed API base in shared JS');
  assert.ok(sharedJs.includes('X-Jerry-Route'), 'SPA requests compact JSON route payload');
  assert.ok(sharedJs.includes('function prefetchRoute'), 'hover/focus prefetch present');
  assert.ok(sharedJs.includes('SITE_ORIGIN + \'/ba/wallpaper?orientation=auto&t='), 'wallpaper request uses fixed API origin + seed');
  assert.ok(sharedJs.includes('function fetchRoute'), 'route cache present');
  new Function(sharedJs); // shared JS syntax check
  assert.ok(combined.includes('orientation=auto&t='), 'wallpaper seed present');
  // ETag revalidation for immutable assets.
  const cssEtag = cssRes.headers.get('etag');
  assert.ok(cssEtag, 'CSS has ETag');
  const css304 = await fetch(BASE + cssPath, { headers: { 'If-None-Match': cssEtag } });
  assert.strictEqual(css304.status, 304, 'CSS conditional request returns 304');
  const jsEtag = jsRes.headers.get('etag');
  const js304 = await fetch(BASE + jsPath, { headers: { 'If-None-Match': jsEtag } });
  assert.strictEqual(js304.status, 304, 'JS conditional request returns 304');
  console.log('SHARED ASSETS OK', { cssBytes: css.length, jsBytes: sharedJs.length, css: cssPath, js: jsPath });

  let passed = 0;
  let firstDocLength = 0;
  for (const path of pagePaths) {
    const res = await fetch(BASE + path);
    const html = await res.text();
    const bundle = html + '\n' + css + '\n' + sharedJs;
    if (path === '/ba') firstDocLength = html.length;
    assert.strictEqual(res.status, 200, `${path} status`);
    assert.match(res.headers.get('content-type') || '', /^text\/html/, `${path} content type`);
    assert.ok(html.startsWith('<!DOCTYPE html>'), `${path} doctype`);
    assert.ok(html.includes(cssPath), `${path} references external CSS`);
    assert.ok(html.includes(jsPath), `${path} references external JS`);
    assert.ok(!html.includes('backdrop-filter: blur'), `${path} no inline shared CSS`);
    assert.ok(!html.includes('function initSeamlessRouter'), `${path} no inline shared JS`);
    assert.ok(html.includes('data-wallpaper="loading"'), `${path} wallpaper initial state`);
    assert.ok(html.includes('id="pageLoader"') && html.includes('page-loader is-visible'), `${path} PageLoader present`);
    assert.ok(html.includes('id="routeProgress"'), `${path} route progress bar present`);
    assert.ok(html.includes(`rel="icon" type="image/png" href="${ICON}"`), `${path} favicon uses specified logo`);
    assert.ok(html.includes(`class="brand-mark"><img src="${ICON}"`), `${path} navbar logo uses specified logo`);
    assert.ok(html.includes(`class="page-loader__mark"><img src="${ICON}"`), `${path} PageLoader logo uses specified logo`);
    assert.ok(!html.includes('class="navbar-tools"') && !html.includes('>BA 壁纸<') && !html.includes('class="wallpaper-refresh"'), `${path} navbar wallpaper controls removed`);
    assert.ok(html.includes(`data-site-origin`) || path !== '/', `${path} fixed-origin markers`);
    assert.ok(!html.includes(BASE), `${path} should not mention local origin`);
    for (const bad of forbidden) assert.ok(!html.includes(bad), `${path} still includes ${bad}`);
    assert.ok(bundle.includes('position: fixed; top: 0; left: 0; right: 0; z-index: 100;'), `${path} fixed navbar attached`);
    if (path !== '/') {
      assert.ok(html.includes('固定接口地址'), `${path} fixed API label`);
      assert.ok(html.includes(`<code data-site-origin>${API}</code>`), `${path} origin strip shows fixed API`);
      assert.ok(html.includes(`GET ${API}/`), `${path} examples use fixed API domain`);
      assert.ok(!html.includes('<pre>GET /'), `${path} still has relative GET example`);
      assert.ok(html.includes('<script data-page-script>'), `${path} page script separated`);
      assert.ok(html.includes(`<code class="console-origin"`) === false, `${path} docs do not have hero console`);
    } else {
      assert.ok(html.includes('class="hero"') && html.includes('class="hero-console"'), '/ restored frosted hero');
      assert.ok((html.match(/class="card /g) || []).length === 7, '/ seven bento module cards restored');
      assert.ok(html.includes(`<code class="console-origin" data-site-origin title="${API}">${API}</code>`), '/ fixed API base shown in hero console');
      assert.ok(!html.includes('class="home-intro"'), '/ editorial homepage removed');
    }
    const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)];
    for (const m of scripts) {
      if (/src=/.test(m[1])) { if (m[2].trim()) throw new Error(`${path} external script must be empty`); continue; }
      try { new Function(m[2]); } catch (e) { throw new Error(`${path} inline page script syntax error: ${e.message}`); }
    }
    passed++;
    console.log(`PAGE OK ${path} (${html.length} bytes)`);
  }

  // SPA partial payload must be much smaller and contain only main HTML + title + page script.
  const partialRes = await fetch(BASE + '/ba', { headers: { 'X-Jerry-Route': '1' } });
  assert.strictEqual(partialRes.status, 200);
  assert.match(partialRes.headers.get('content-type') || '', /^application\/json/);
  const partial = await partialRes.json();
  assert.ok(partial.title.includes('BA 随机图') && partial.title.includes('Jerry API'), 'partial title');
  assert.ok(partial.html.includes('class="origin-strip"') && partial.html.includes('class="page-header"'), 'partial contains main content');
  assert.ok(partial.script.includes('function loadPreview') && partial.script.includes('previewUrl.searchParams.set(\'t\', seed)'), 'partial includes seeded preview script');
  assert.ok(!partial.html.includes('<!DOCTYPE') && !partial.html.includes('data-shared-script') && !partial.script.includes('initSeamlessRouter'), 'partial excludes document chrome/shared JS');
  assert.ok(partial.html.length + partial.script.length < firstDocLength * 0.85, `partial main+script (${partial.html.length + partial.script.length}) is smaller than full HTML (${firstDocLength})`);
  assert.ok(partial.html.includes('data-site-origin'), 'partial includes origin strip');
  console.log('SPA PARTIAL OK', { fullHtml: firstDocLength, html: partial.html.length, script: partial.script.length });

  // HTML ETag / 304 for repeated navigations and refreshes.
  const baRes = await fetch(BASE + '/ba');
  const baEtag = baRes.headers.get('etag');
  assert.ok(baEtag, 'HTML has ETag');
  const ba304 = await fetch(BASE + '/ba', { headers: { 'If-None-Match': baEtag } });
  assert.strictEqual(ba304.status, 304, 'HTML conditional request returns 304');
  assert.match(baRes.headers.get('cache-control') || '', /must-revalidate/, 'HTML revalidates cheaply');

  // Page functions must ignore any other origin argument and emit the fixed API domain.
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
    assert.ok(html.includes(API), `${name} embeds fixed API origin`);
    assert.ok(!html.includes(alt), `${name} must ignore alternate origin`);
    assert.ok(!html.includes(BASE), `${name} must not include local origin`);
    assert.ok(!html.includes('fonts.googleapis') && !html.includes('img.jerry-nis.top'), `${name} no forbidden external resources`);
  }
  const plain = html => html.replace(/&quot;/g, '"').replace(/&amp;/g, '&');
  assert.ok(plain(pages.baDocPage(alt)).includes(`"url": "${API}/ba/random?t=1728000000"`), 'BA JSON sample uses fixed API origin and seed');
  assert.ok(plain(pages.baDocPage(alt)).includes(`"url": "${API}/ba/wallpaper?orientation=landscape&t=1728000000"`), 'BA wallpaper JSON sample uses fixed API origin and seed');
  assert.ok(plain(pages.animeDocPage(alt)).includes(`"url": "${API}/anime/random?orientation=landscape&t=1728000000"`), 'Anime JSON sample uses fixed API origin and seed');
  assert.ok(pages.baDocPage().includes(`<option value="${API}/ba/json">`), 'BA preview selector uses fixed API origin');
  assert.ok(pages.musicDocPage().includes(`href="${API}/music/search?keywords=`), 'Music try button uses fixed API origin');
  console.log('FIXED-ORIGIN RENDERING OK');

  const health = await (await fetch(BASE + '/health')).json();
  assert.strictEqual(health.status, 'ok');
  const favicon = await fetch(BASE + '/favicon.ico', { redirect: 'manual' });
  assert.strictEqual(favicon.status, 302);
  assert.strictEqual(favicon.headers.get('location'), ICON);
  const quote = await (await fetch(BASE + '/hitokoto/random')).json();
  assert.strictEqual(quote.code, 200);
  assert.ok(quote.data && quote.data.text);
  console.log('API BASIC SMOKE OK');
  console.log(`ALL PAGE CHECKS PASSED (${passed} pages; fixed API ${API})`);
})().catch(err => { console.error('QA FAILED:', err); process.exit(1); });

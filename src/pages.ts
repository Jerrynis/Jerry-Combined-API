// ============================================================
// Unified HTML page generators for Jerry Combined API
// Frosted-glass content theme with a fixed top navigation and a fixed API origin
// ============================================================

import { routes } from './music/routes'
import { API_ORIGIN, ASSET_VERSION, SITE_ICON_URL, uiIcon } from './theme'

// Extract route data for music docs (serializable only)
const musicRoutesData = JSON.stringify(
  Object.entries(routes).map(([path, config]) => ({
    path,
    desc: config.desc || '',
    params: config.params || [],
    crypto: config.crypto || 'weapi',
  }))
)

// ─── Helpers ───

function escapeHtml(str: string): string {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

// 固定接口地址：所有文档示例、响应 URL 和预览都以它为基准。
function siteUrl(_origin: string, path: string): string {
  return `${API_ORIGIN}${path.startsWith('/') ? path : `/${path}`}`
}

function endpointBlock(origin: string, path: string, label: string): string {
  return codeBlock(`GET ${siteUrl(origin, path)}`, label)
}

function iconTile(key: string): string {
  return `<span class="h-icon">${uiIcon(key)}</span>`
}

function navBar(active: string): string {
  const items = [
    { href: '/', label: '首页', key: 'home' },
    { href: '/ba', label: 'BA', key: 'ba' },
    { href: '/anime', label: '二次元', key: 'anime' },
    { href: '/bing', label: 'Bing', key: 'bing' },
    { href: '/hotsearch', label: '热搜', key: 'hotsearch' },
    { href: '/hitokoto', label: '一言', key: 'hitokoto' },
    { href: '/weather', label: '天气', key: 'weather' },
    { href: '/music', label: '音乐', key: 'music' },
  ]
  const links = items.map(item =>
    `<a class="navbar-link${item.key === active ? ' active' : ''}" href="${item.href}"${item.key === active ? ' aria-current="page"' : ''}>${item.label}</a>`
  ).join('')
  return `<div class="bg-scene" aria-hidden="true">
    <div class="wallpaper-layer"></div>
    <div class="wallpaper-layer"></div>
    <div class="scene-veil"></div>
    <div class="scene-glow scene-glow-a"></div>
    <div class="scene-glow scene-glow-b"></div>
  </div>
  <nav class="navbar" aria-label="主导航">
    <a class="navbar-brand" href="/" aria-label="Jerry API 首页">
      <span class="brand-mark"><img src="${SITE_ICON_URL}" alt="" width="40" height="40" decoding="async" referrerpolicy="no-referrer"></span>
      <span class="brand-name">Jerry API</span>
    </a>
    <div class="navbar-links">${links}</div>
  </nav>`
}

function page(title: string, active: string, content: string, origin: string, extraScript: string = ''): string {
  const originStrip = active === 'home' ? '' : `<div class="origin-strip" title="文档示例、接口地址和在线预览均使用固定接口域名">
    <span class="origin-live"></span><span>固定接口地址</span><code data-site-origin>${escapeHtml(origin)}</code>
    <button class="origin-copy" type="button" onclick="copyText(SITE_ORIGIN, this)">复制网址</button>
  </div>`
  const pageScript = extraScript ? `<script data-page-script>${extraScript}</script>` : ''
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Jerry Combined API：图片、壁纸、热搜、一言、音乐与天气，一个入口全部接入。">
  <meta name="theme-color" content="#0c0f14">
  <title>${escapeHtml(title)} · Jerry API</title>
  <link rel="icon" type="image/png" href="${SITE_ICON_URL}">
  <link rel="preconnect" href="https://www.jerrynis.com" crossorigin>
  <link rel="preconnect" href="${API_ORIGIN}" crossorigin>
  <link rel="stylesheet" href="/assets/app.css?v=${ASSET_VERSION}">
  <noscript><style>.page-loader,.route-progress{display:none!important}body.is-booting{overflow:auto!important}</style></noscript>
</head>
<body data-wallpaper="loading" class="is-booting">
  <div class="route-progress" id="routeProgress" aria-hidden="true"></div>
  <div class="page-loader is-visible" id="pageLoader" role="status" aria-live="polite" aria-label="页面加载中">
    <div class="page-loader__inner">
      <div class="page-loader__mark"><img src="${SITE_ICON_URL}" alt="" width="76" height="76" decoding="async" referrerpolicy="no-referrer"></div>
      <div class="page-loader__name">Jerry API</div>
      <div class="page-loader__sub">Combined Service</div>
      <div class="page-loader__track"><i></i></div>
      <div class="page-loader__hint" id="pageLoaderHint">正在连接 · <code data-site-origin>${escapeHtml(origin)}</code></div>
    </div>
  </div>
  <a class="skip-link" href="#main-content">跳到主要内容</a>
  ${navBar(active)}
  <main class="container" id="main-content">${originStrip}${content}</main>
  <footer class="footer"><span>Jerry Combined API</span><span class="dot">·</span><span>部署于 Cloudflare Workers</span><span class="dot">·</span><span>生如夏花之绚烂</span></footer>
  <div class="sr-only" id="routeAnnouncer" aria-live="polite" aria-atomic="true"></div>
  <script src="/assets/app.js?v=${ASSET_VERSION}" data-shared-script></script>
  ${pageScript}
</body>
</html>`
}

function badge(method: string): string {
  const cls = method === 'GET' ? 'badge-get' : 'badge-post'
  return `<span class="badge ${cls}">${method}</span>`
}

function codeBlock(code: string, label: string = ''): string {
  const escaped = escapeHtml(code)
  return `<div class="code-block">
    <div class="code-header">
      <span>${label}</span>
      <button class="copy-btn" data-code="${escaped}" onclick="copyCode(this.getAttribute('data-code'), this)">复制</button>
    </div>
    <pre>${escaped}</pre>
  </div>`
}

function infoBox(title: string, items: string[]): string {
  const list = items.map(i => `<li>${i}</li>`).join('')
  return `<div class="info-box"><div class="info-box-title">${title}</div><ul>${list}</ul></div>`
}

// ─── Navigation Page ───

export function navPage(_origin: string = API_ORIGIN): string {
  const origin = API_ORIGIN
  const cards = [
    { key: 'ba', cls: 'card--ba', title: 'BA 随机图', desc: 'Blue Archive 官方图与高清壁纸，横竖屏自动适配。支持接口直出、稳定种子与 JSON 返回。', tag: '4 个端点 · 官方图 / 壁纸', href: '/ba' },
    { key: 'anime', cls: 'card--anime', title: '二次元随机图', desc: '精选二次元高清插画，横屏 6600 张、竖屏 1600 张，自动适配设备方向。', tag: '2 个端点 · 自动横竖屏', href: '/anime' },
    { key: 'bing', cls: 'card--bing', title: 'Bing 每日壁纸', desc: '必应每日高清壁纸，支持 UHD、随机与近 8 天列表。', tag: '5 个端点 · UHD / 随机 / 列表', href: '/bing' },
    { key: 'hotsearch', cls: 'card--hotsearch', title: '每日热搜', desc: '聚合知乎、微博、B站与头条热搜，并发抓取，B站 WBI 签名鉴权。', tag: '5 个端点 · 聚合热搜', href: '/hotsearch' },
    { key: 'hitokoto', cls: 'card--hitokoto', title: '一言', desc: '582 条语录随机返回，覆盖动漫、文学、诗词、电影、哲理、情感与网络。', tag: '580+ 条 · 七大分类', href: '/hitokoto' },
    { key: 'music', cls: 'card--music', title: '网易云音乐', desc: '网易云音乐搜索、歌单、评论与播放，VIP 歌曲多音源自动解灰。', tag: '120+ 个端点 · VIP 解灰', href: '/music' },
    { key: 'weather', cls: 'card--weather', title: '天气 & 位置', desc: 'Open-Meteo 实时天气、48 小时逐时预报与多级 IP 定位回退链。', tag: '4 个端点 · 逐时预报', href: '/weather' },
  ]
  const cardHtml = cards.map(c =>
    `<a class="card ${c.cls}" href="${c.href}">
      <div class="card-icon">${uiIcon(c.key)}</div>
      <h3>${c.title}</h3>
      <p>${c.desc}</p>
      <div class="card-meta"><span class="card-tag">${c.tag}</span><span class="card-arrow" aria-hidden="true">↗</span></div>
    </a>`
  ).join('')

  const content = `
    <div class="hero">
      <div class="hero-copy">
        <span class="eyebrow"><span class="pulse"></span><span>Jerry Combined API</span><span class="eyebrow-divider"></span><span>在线服务</span></span>
        <h1>把灵感，<br><span class="grad">接入每一个请求。</span></h1>
        <p class="sub">图片、壁纸、热搜、一言、音乐与天气，七个模块汇入一个入口。每一次请求，都轻盈地抵达 Cloudflare 边缘。</p>
        <div class="hero-actions">
          <a class="try-btn" href="#modules">探索全部接口 <span aria-hidden="true">↗</span></a>
          <a class="try-btn ghost" href="${escapeHtml(siteUrl(origin, '/ba/wallpaper'))}" target="_blank" rel="noopener">调用壁纸 API <span aria-hidden="true">↗</span></a>
        </div>
        <div class="badges">
          <span class="hero-badge">Cloudflare Workers</span>
          <span class="hero-badge">TypeScript</span>
          <span class="hero-badge">CORS Ready</span>
          <span class="hero-badge">边缘缓存</span>
          <span class="hero-badge">固定域名</span>
        </div>
      </div>
      <aside class="hero-console" aria-label="固定接口地址预览">
        <div class="console-head">
          <span class="console-lights"><i></i><i></i><i></i></span>
          <span>API base · Fixed</span>
          <span class="console-live">固定域名</span>
        </div>
        <div class="console-body">
          <div class="console-label">固定接口地址 / API base</div>
          <code class="console-origin" data-site-origin title="${escapeHtml(origin)}">${escapeHtml(origin)}</code>
          <div class="console-request"><span class="console-method">GET</span><span class="console-path">/ba/wallpaper</span></div>
          <div class="console-response">
            <div><span>HTTP</span><b class="console-ok">200 OK</b></div>
            <div><span>Content-Type</span><b>image/webp</b></div>
            <div><span>Access-Control-Allow-Origin</span><b>*</b></div>
          </div>
        </div>
        <div class="console-foot"><span>背景固定取自 api.jerrynis.com</span><code>/ba/wallpaper</code></div>
      </aside>
      <div class="hero-stats">
        <div class="hero-stat"><div class="num">07</div><div class="lbl">API 模块</div></div>
        <div class="hero-stat"><div class="num">130+</div><div class="lbl">接口端点</div></div>
        <div class="hero-stat"><div class="num">10,000+</div><div class="lbl">高清图片</div></div>
        <div class="hero-stat"><div class="num">580+</div><div class="lbl">内置语录</div></div>
      </div>
    </div>
    <div class="collection-head">
      <div>
        <span class="section-kicker">Explore the collection</span>
        <h2>七个模块，一站直达</h2>
      </div>
      <p>实时预览与可复制示例，接口地址固定为 api.jerrynis.com。</p>
    </div>
    <div class="cards-grid" id="modules">${cardHtml}</div>
  `
  return page('首页', 'home', content, origin)
}

// ─── 随机图片文档（BA / 二次元）───

// 随机图片在线预览脚本：BA 与二次元共用同一套控件 id（pvSource / pvBtn / pvBody）
function imagePreviewScript(defaultEndpoint: string, caption: string): string {
  return `
function loadPreview() {
  var btn = document.getElementById('pvBtn');
  var body = document.getElementById('pvBody');
  var sel = document.getElementById('pvSource');
  var endpoint = sel ? sel.value : '${defaultEndpoint}';
  var requestUrl = new URL(endpoint, SITE_ORIGIN);
  btn.disabled = true;
  btn.textContent = '加载中...';
  body.innerHTML = '<div class="preview-loading"><div class="preview-spinner"></div><span>加载中...</span></div>';
  fetch(requestUrl.href, { cache: 'no-store' })
    .then(function(r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    })
    .then(function(data) {
      var btnEl = document.getElementById('pvBtn');
      function restore() {
        btnEl.disabled = false;
        btnEl.textContent = '刷新随机图片';
      }
      // 给当前预览生成唯一且固定的种子：刷新预览会换图，但同一张图的 URL 永远对应这张图。
      var seed = String(Date.now()) + '-' + Math.floor(Math.random() * 100000);
      var imageUrl = new URL(data.url || '/', SITE_ORIGIN);
      var previewUrl = new URL(imageUrl.pathname + imageUrl.search, SITE_ORIGIN);
      previewUrl.searchParams.delete('_r');
      previewUrl.searchParams.set('t', seed);
      var extra = data.orientation ? ' · ' + data.orientation : '';
      body.innerHTML = '<div class="preview-result">'
        + '<div class="preview-image-frame" id="pvFrame"><img class="preview-image" id="pvImg" alt="${caption}"></div>'
        + '<div class="preview-image-info"><span class="cap">${caption}</span> · 来自 api.jerrynis.com 的随机图片' + extra + '</div>'
        + '</div>';
      var img = document.getElementById('pvImg');
      var frame = document.getElementById('pvFrame');
      img.addEventListener('load', function() {
        frame.className = 'preview-image-frame ' + (img.naturalHeight > img.naturalWidth ? 'is-portrait' : 'is-landscape');
        restore();
      });
      img.addEventListener('error', function() {
        body.innerHTML = '<div class="preview-error">随机图片加载失败，请稍后重试</div>';
        restore();
      });
      img.decoding = 'async';
      img.src = previewUrl.href;
    })
    .catch(function(err) {
      body.innerHTML = '<div class="preview-error">加载失败: ' + esc(err.message) + '</div>';
      btn.disabled = false;
      btn.textContent = '刷新随机图片';
    });
}
loadPreview();
`
}

// 时间戳种子说明（BA 官方图 / BA 壁纸 / 二次元随机图通用）
const SEED_NOTE = `<p style="margin-top:.6rem;color:var(--text-2);font-size:.9rem">时间戳固定图片：<code>t</code> / <code>ts</code> 接受任意字符串，最常用的就是时间戳。同一个值必定返回同一张图，换值即换图，不传则每次随机。想「每天固定一张」就传当天 0 点的秒级时间戳（如 <code>?t=1728000000</code>），跨过当天会自动换图。直接打开未带种子的随机地址时，右键保存/下载的是当前这张图，按 F5 刷新页面则会重新随机。</p>`;

export function baDocPage(_origin: string = API_ORIGIN): string {
  const origin = API_ORIGIN
  const baPreviewScript = imagePreviewScript(siteUrl(origin, '/ba/json'), 'Blue Archive');
  const officialJsonSample = JSON.stringify({
    code: 200,
    message: 'success',
    url: siteUrl(origin, '/ba/random?t=1728000000'),
    type: 'image',
  }, null, 2)
  const wallpaperJsonSample = JSON.stringify({
    code: 200,
    message: 'success',
    url: siteUrl(origin, '/ba/wallpaper?orientation=landscape&t=1728000000'),
    type: 'image',
    orientation: 'landscape',
  }, null, 2)
  const content = `
    <div class="page-header">
      <a class="back-link" href="/">← 返回首页</a>
      <h1>${iconTile('ba')} BA 随机图 API</h1>
      <p class="subtitle">随机 Blue Archive 图片，分「官方图」「高清壁纸」两类，图片直接由 api.jerrynis.com 返回，支持 JSON 格式</p>
    </div>

    <div class="section">
      <h2 class="section-title">端点列表</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>方法</th><th>路径</th><th>说明</th></tr></thead>
        <tbody>
          <tr><td colspan="3" class="table-group">ba随机官方图（记忆大厅 + 部分剧情）</td></tr>
          <tr><td>${badge('GET')}</td><td><code>/ba/random</code></td><td>随机官方 BA 图片；保存/下载得到当前这张，刷新页面重新随机</td></tr>
          <tr><td>${badge('GET')}</td><td><code>/ba/json</code></td><td>JSON 格式返回随机官方图片 URL</td></tr>
          <tr><td colspan="3" class="table-group">ba随机壁纸（横屏 + 竖屏）</td></tr>
          <tr><td>${badge('GET')}</td><td><code>/ba/wallpaper</code></td><td>随机 BA 壁纸（自动适配横竖屏）；保存/下载得到当前这张，刷新页面重新随机</td></tr>
          <tr><td>${badge('GET')}</td><td><code>/ba/wallpaper/json</code></td><td>JSON 格式返回随机壁纸 URL</td></tr>
        </tbody>
      </table></div>
    </div>

    <div class="section">
      <h2 class="section-title">请求参数</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>参数</th><th>适用端点</th><th>取值</th><th>说明</th></tr></thead>
        <tbody>
          <tr><td><code>orientation</code></td><td>壁纸</td><td><code>landscape</code> / <code>portrait</code> / <code>auto</code></td><td>强制横屏 / 竖屏；不传即自动适配设备方向</td></tr>
          <tr><td><code>t</code> / <code>ts</code></td><td>全部</td><td>任意字符串（如时间戳）</td><td>种子：同一值固定返回同一张图，缺省则随机</td></tr>
        </tbody>
      </table></div>
      <p style="margin-top:.6rem;color:var(--text-2);font-size:.9rem">壁纸默认就会自动适配：优先按 Client Hints 视口宽高判断，其次按 User-Agent（手机→竖屏、电脑/平板→横屏）。orientation 也支持 <code>horizontal</code>、<code>vertical</code>、<code>h</code>、<code>v</code>、<code>横屏</code>、<code>竖屏</code>、<code>auto</code> / <code>自动</code> 等写法，显式传 <code>auto</code> 与不传效果相同。</p>
      ${SEED_NOTE}
    </div>

    <div class="section">
      <h2 class="section-title">使用示例</h2>
      ${endpointBlock(origin, '/ba/random', '官方图 · 保存当前这张，刷新重新随机')}
      ${endpointBlock(origin, '/ba/wallpaper', '壁纸 · 自动适配横竖屏')}
      ${endpointBlock(origin, '/ba/wallpaper?orientation=landscape', '壁纸 · 仅横屏')}
      ${endpointBlock(origin, '/ba/wallpaper?orientation=portrait', '壁纸 · 仅竖屏')}
      ${endpointBlock(origin, '/ba/wallpaper?t=1728000000', '壁纸 · 时间戳固定，同值恒为同一张')}
      ${endpointBlock(origin, '/ba/wallpaper/json', '壁纸 · JSON 响应（同样自动适配）')}
    </div>

    <div class="section">
      <h2 class="section-title">响应示例</h2>
      ${codeBlock(officialJsonSample, '/ba/json 响应')}
      ${codeBlock(wallpaperJsonSample, '/ba/wallpaper/json 响应')}
    </div>

    ${infoBox('详细信息', [
      '官方图：记忆大厅 + 部分剧情场景的随机图片',
      '壁纸：横屏 1042 张（最高 8060×5691）+ 竖屏 501 张（最高 6600×10327），均为 .webp；默认按设备自动适配横竖屏，可用 orientation 强制指定',
      '图片端点返回图片字节，域名始终是 api.jerrynis.com；直接访问随机地址时保存/下载得到当前这张，刷新页面重新随机',
      '带 t/ts 的地址固定同一张图；JSON 返回的 url 已自带本次种子，可反复使用',
      '图库走双源：jsdmirror 为主源，超时或失败自动切 R2 回源',
    ])}

    <div style="margin-top: 1.5rem; display: flex; gap: 1rem; flex-wrap: wrap;">
      <a class="try-btn" href="${escapeHtml(siteUrl(origin, '/ba/json'))}" target="_blank" rel="noopener">官方图 JSON →</a>
      <a class="try-btn ghost" href="${escapeHtml(siteUrl(origin, '/ba/wallpaper/json'))}" target="_blank" rel="noopener">壁纸 JSON →</a>
    </div>

    <div class="preview-panel">
      <div class="preview-header">
        <h3><span class="live"></span> 在线预览</h3>
        <div class="preview-controls">
          <select class="preview-select" id="pvSource" onchange="loadPreview()">
            <option value="${escapeHtml(siteUrl(origin, '/ba/json'))}">官方图</option>
            <option value="${escapeHtml(siteUrl(origin, '/ba/wallpaper/json'))}">壁纸</option>
          </select>
          <button class="preview-btn" id="pvBtn" onclick="loadPreview()">刷新随机图片</button>
        </div>
      </div>
      <div class="preview-body" id="pvBody">
        <span class="preview-empty">点击按钮加载随机 BA 图片</span>
      </div>
    </div>
  `
  return page('BA 随机图', 'ba', content, origin, baPreviewScript)
}

// ─── Anime Random Image Docs ───

export function animeDocPage(_origin: string = API_ORIGIN): string {
  const origin = API_ORIGIN
  const animePreviewScript = imagePreviewScript(siteUrl(origin, '/anime/json'), '二次元插画');
  const animeJsonSample = JSON.stringify({
    code: 200,
    message: 'success',
    url: siteUrl(origin, '/anime/random?orientation=landscape&t=1728000000'),
    type: 'image',
    orientation: 'landscape',
  }, null, 2)
  const content = `
    <div class="page-header">
      <a class="back-link" href="/">← 返回首页</a>
      <h1>${iconTile('anime')} 二次元随机图 API</h1>
      <p class="subtitle">精选二次元高清插画随机返回，横屏 6600 张 / 竖屏 1600 张，自动适配设备方向，图片直接由 api.jerrynis.com 返回，支持 JSON 格式</p>
    </div>

    <div class="section">
      <h2 class="section-title">端点列表</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>方法</th><th>路径</th><th>说明</th></tr></thead>
        <tbody>
          <tr><td>${badge('GET')}</td><td><code>/anime/random</code></td><td>随机插画（自动适配横竖屏）；保存/下载得到当前这张，刷新页面重新随机</td></tr>
          <tr><td>${badge('GET')}</td><td><code>/anime/json</code></td><td>JSON 格式返回插画 URL 与实际方向</td></tr>
        </tbody>
      </table></div>
    </div>

    <div class="section">
      <h2 class="section-title">请求参数</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>参数</th><th>适用端点</th><th>取值</th><th>说明</th></tr></thead>
        <tbody>
          <tr><td><code>orientation</code></td><td>全部</td><td><code>landscape</code> / <code>portrait</code> / <code>auto</code></td><td>强制横屏 / 竖屏；不传即自动适配设备方向</td></tr>
          <tr><td><code>t</code> / <code>ts</code></td><td>全部</td><td>任意字符串（如时间戳）</td><td>种子：同一值固定返回同一张图，缺省则随机</td></tr>
        </tbody>
      </table></div>
      <p style="margin-top:.6rem;color:var(--text-2);font-size:.9rem">不传 orientation 就会自动适配：优先按 Client Hints 视口宽高判断，其次按 User-Agent（手机→竖屏、电脑/平板→横屏）。orientation 也支持 <code>horizontal</code>、<code>vertical</code>、<code>h</code>、<code>v</code>、<code>横屏</code>、<code>竖屏</code>、<code>auto</code> / <code>自动</code> 等写法。</p>
      ${SEED_NOTE}
    </div>

    <div class="section">
      <h2 class="section-title">使用示例</h2>
      ${endpointBlock(origin, '/anime/random', '插画 · 保存当前这张，刷新重新随机')}
      ${endpointBlock(origin, '/anime/random?orientation=landscape', '插画 · 仅横屏')}
      ${endpointBlock(origin, '/anime/random?orientation=portrait', '插画 · 仅竖屏')}
      ${endpointBlock(origin, '/anime/random?t=1728000000', '插画 · 时间戳固定，同值恒为同一张')}
      ${endpointBlock(origin, '/anime/json', '插画 · JSON 响应')}
    </div>

    <div class="section">
      <h2 class="section-title">响应示例</h2>
      ${codeBlock(animeJsonSample, '/anime/json 响应')}
    </div>

    ${infoBox('详细信息', [
      '插画：横屏 6600 张（最大 8060×7140）+ 竖屏 1600 张（最大 6704×9597），均为 .webp',
      '默认按设备自动适配横竖屏，可用 orientation 强制指定方向；t / ts 传时间戳可固定返回同一张图',
      '直接访问未带种子的随机地址时，保存/下载是当前这张，刷新页面会重新随机；JSON 返回的 url 已自带种子',
      '图片端点直接返回图片字节，地址始终是 api.jerrynis.com，不会跳转到图床；图库走双源：jsdmirror 为主源，超时或失败自动切 R2 回源',
    ])}

    <div style="margin-top: 1.5rem; display: flex; gap: 1rem; flex-wrap: wrap;">
      <a class="try-btn" href="${escapeHtml(siteUrl(origin, '/anime/json'))}" target="_blank" rel="noopener">插画 JSON →</a>
      <a class="try-btn ghost" href="${escapeHtml(siteUrl(origin, '/anime/random'))}" target="_blank" rel="noopener">直接看一张 →</a>
    </div>

    <div class="preview-panel">
      <div class="preview-header">
        <h3><span class="live"></span> 在线预览</h3>
        <div class="preview-controls">
          <button class="preview-btn" id="pvBtn" onclick="loadPreview()">刷新随机图片</button>
        </div>
      </div>
      <div class="preview-body" id="pvBody">
        <span class="preview-empty">点击按钮加载随机二次元插画</span>
      </div>
    </div>
  `
  return page('二次元随机图', 'anime', content, origin, animePreviewScript)
}

// ─── Hot Search Docs ───

const hotsearchPreviewScript = `
function loadHotPreview() {
  var btn = document.getElementById('hotPreviewBtn');
  var body = document.getElementById('hotPreviewBody');
  var sel = document.getElementById('hotSource');
  var srcLabel = sel.options[sel.selectedIndex].text;
  btn.disabled = true;
  btn.textContent = '加载中...';
  body.innerHTML = '<div class="preview-loading"><div class="preview-spinner"></div><span>加载中...</span></div>';
  var endpoint = new URL('/hotsearch/' + sel.value, SITE_ORIGIN).href;
  fetch(endpoint, { cache: 'no-store' })
    .then(function(r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    })
    .then(function(data) {
      var items = [];
      var sources = data.sources || data.data || [];
      var srcTag = srcLabel;
      if (data.sources) {
        for (var i = 0; i < sources.length; i++) {
          var s = sources[i];
          var arr = (s.data || []).slice(0, 5);
          for (var j = 0; j < arr.length; j++) {
            arr[j]._src = s.title || s.name;
            items.push(arr[j]);
          }
        }
      } else {
        var singleArr = (sources.data || []).slice(0, 15);
        for (var k = 0; k < singleArr.length; k++) {
          singleArr[k]._src = srcTag;
          items.push(singleArr[k]);
        }
      }
      if (items.length === 0) {
        body.innerHTML = '<div class="preview-empty">暂无数据</div>';
        btn.disabled = false;
        btn.textContent = '查询';
        return;
      }
      var html = '<ul class="preview-hot-list">';
      for (var i = 0; i < items.length; i++) {
        var item = items[i];
        var rank = i + 1;
        var rankCls = rank === 1 ? 'top1' : rank === 2 ? 'top2' : rank === 3 ? 'top3' : 'normal';
        html += '<li class="preview-hot-item">'
          + '<span class="preview-hot-rank ' + rankCls + '">' + rank + '</span>'
          + '<span class="preview-hot-title">' + esc(item.title || item.name || '') + '</span>'
          + '<span class="preview-hot-src">' + esc(item._src || '') + '</span>'
          + '<span class="preview-hot-count">' + esc(item.hot || item.score || '') + '</span>'
          + '</li>';
      }
      html += '</ul>';
      body.innerHTML = '<div class="preview-result">' + html + '</div>';
      btn.disabled = false;
      btn.textContent = '查询';
    })
    .catch(function(err) {
      body.innerHTML = '<div class="preview-error">加载失败: ' + esc(err.message) + '</div>';
      btn.disabled = false;
      btn.textContent = '查询';
    });
}
loadHotPreview();
`

export function hotsearchDocPage(_origin: string = API_ORIGIN): string {
  const origin = API_ORIGIN
  const content = `
    <div class="page-header">
      <a class="back-link" href="/">← 返回首页</a>
      <h1>${iconTile('hotsearch')} 每日热搜 API</h1>
      <p class="subtitle">聚合知乎、微博、B站、头条多个平台的热搜数据</p>
    </div>

    <div class="section">
      <h2 class="section-title">端点列表</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>方法</th><th>路径</th><th>说明</th><th>数据源</th></tr></thead>
        <tbody>
          <tr><td>${badge('GET')}</td><td><code>/hotsearch/all</code></td><td>聚合所有平台</td><td>知乎 + 微博 + B站 + 头条</td></tr>
          <tr><td>${badge('GET')}</td><td><code>/hotsearch/zhihu</code></td><td>知乎热榜</td><td>api.zhihu.com</td></tr>
          <tr><td>${badge('GET')}</td><td><code>/hotsearch/weibo</code></td><td>微博热搜榜</td><td>weibo.com</td></tr>
          <tr><td>${badge('GET')}</td><td><code>/hotsearch/bilibili</code></td><td>B站热门排行</td><td>api.bilibili.com (WBI)</td></tr>
          <tr><td>${badge('GET')}</td><td><code>/hotsearch/toutiao</code></td><td>头条热榜</td><td>toutiao.com</td></tr>
        </tbody>
      </table></div>
    </div>

    <div class="section">
      <h2 class="section-title">使用示例</h2>
      ${endpointBlock(origin, '/hotsearch/all', '全部平台')}
      ${endpointBlock(origin, '/hotsearch/zhihu', '仅知乎')}
      ${endpointBlock(origin, '/hotsearch/bilibili', '仅B站')}
    </div>

    ${infoBox('详细信息', [
      '缓存策略：60 分钟内存缓存（Workers isolate 级别）',
      'B站接口：使用 WBI 签名鉴权，含备用无签名接口',
      '请求超时：10 秒（AbortController）',
      '并发请求：聚合模式使用 Promise.allSettled，互不阻塞',
      '统一字段：id, title, desc, hot, url, mobileUrl, cover, author, timestamp',
    ])}

    <div style="margin-top: 1.5rem;">
      <a class="try-btn" href="${escapeHtml(siteUrl(origin, '/hotsearch/all'))}" target="_blank" rel="noopener">试一试 /hotsearch/all →</a>
    </div>

    <div class="preview-panel">
      <div class="preview-header">
        <h3><span class="live"></span> 实时预览</h3>
        <div class="preview-controls">
          <select class="preview-select" id="hotSource" onchange="loadHotPreview()">
            <option value="all">全部平台</option>
            <option value="zhihu">知乎</option>
            <option value="weibo">微博</option>
            <option value="bilibili">B站</option>
            <option value="toutiao">头条</option>
          </select>
          <button class="preview-btn" id="hotPreviewBtn" onclick="loadHotPreview()">查询</button>
        </div>
      </div>
      <div class="preview-body" id="hotPreviewBody">
        <span class="preview-empty">加载中...</span>
      </div>
    </div>
  `
  return page('每日热搜', 'hotsearch', content, origin, hotsearchPreviewScript)
}

// ─── Weather Docs ───

const weatherPreviewScript = `
var WMO_ICON = {0:'\\u2600\\ufe0f',1:'\\ud83c\\udf15',2:'\\u26c5',3:'\\u2601\\ufe0f',45:'\\ud83c\\udf2b\\ufe0f',48:'\\ud83c\\udf2b\\ufe0f',51:'\\ud83c\\udf27\\ufe0f',53:'\\ud83c\\udf27\\ufe0f',55:'\\ud83c\\udf27\\ufe0f',61:'\\ud83c\\udf27\\ufe0f',63:'\\ud83c\\udf27\\ufe0f',65:'\\ud83c\\udf27\\ufe0f',66:'\\ud83c\\udf28\\ufe0f',67:'\\ud83c\\udf28\\ufe0f',71:'\\u2744\\ufe0f',73:'\\u2744\\ufe0f',75:'\\u2744\\ufe0f',77:'\\u2744\\ufe0f',80:'\\ud83c\\udf27\\ufe0f',81:'\\ud83c\\udf27\\ufe0f',82:'\\ud83c\\udf27\\ufe0f',85:'\\u2744\\ufe0f',86:'\\u2744\\ufe0f',95:'\\u26a1',96:'\\u26a1',99:'\\u26a1'};
function wmoIcon(code) { return WMO_ICON[code] || '\\ud83c\\udf24\\ufe0f'; }
function loadWeatherPreview() {
  var btn = document.getElementById('weatherPreviewBtn');
  var body = document.getElementById('weatherPreviewBody');
  var inp = document.getElementById('weatherCity');
  btn.disabled = true;
  btn.textContent = '加载中...';
  body.innerHTML = '<div class="preview-loading"><div class="preview-spinner"></div><span>加载中...</span></div>';
  var city = inp.value.trim() || '北京';
  var endpoint = new URL('/weather/query?city=' + encodeURIComponent(city), SITE_ORIGIN).href;
  fetch(endpoint, { cache: 'no-store' })
    .then(function(r) {
      if (!r.ok && r.status !== 404) throw new Error('HTTP ' + r.status);
      return r.json();
    })
    .then(function(data) {
      if (!data.current) {
        body.innerHTML = '<div class="preview-error">未找到该城市天气数据</div>';
        btn.disabled = false;
        btn.textContent = '查询天气';
        return;
      }
      var c = data.current;
      var loc = data.location || {};
      var html = '<div class="preview-result"><div class="preview-weather">'
        + '<div class="preview-weather-main">'
        + '<div class="preview-weather-icon">' + wmoIcon(c.weatherCode) + '</div>'
        + '<div style="text-align:left;">'
        + '<div class="preview-weather-temp">' + c.temperature + '°</div>'
        + '<div class="preview-weather-desc">' + esc(c.weatherDescriptionZh || '') + '</div>'
        + '<div class="preview-weather-loc">' + esc(loc.city || '') + ' · ' + esc(loc.country || '') + '</div>'
        + '</div>'
        + '</div>'
        + '<div class="preview-weather-detail">'
        + '<div class="preview-weather-meta"><div class="val">' + c.humidity + '%</div><div class="lbl">湿度</div></div>'
        + '<div class="preview-weather-meta"><div class="val">' + c.precipitation + 'mm</div><div class="lbl">降水量</div></div>'
        + '<div class="preview-weather-meta"><div class="val">' + c.windSpeed + '</div><div class="lbl">风速 km/h</div></div>'
        + '<div class="preview-weather-meta"><div class="val">' + c.uvIndex + '</div><div class="lbl">紫外线</div></div>'
        + '<div class="preview-weather-meta"><div class="val">' + c.visibility + 'm</div><div class="lbl">能见度</div></div>'
        + '</div>';
      if (data.hourly && data.hourly.length > 0) {
        html += '<div class="preview-hourly">';
        for (var i = 0; i < Math.min(data.hourly.length, 12); i++) {
          var h = data.hourly[i];
          var t = (h.time || '').substring(11, 16);
          html += '<div class="preview-hour"><div class="h-time">' + t + '</div><div class="h-ic">' + wmoIcon(h.weatherCode) + '</div><div class="h-temp">' + h.temperature + '°</div></div>';
        }
        html += '</div>';
      }
      html += '</div></div>';
      body.innerHTML = html;
      btn.disabled = false;
      btn.textContent = '查询天气';
    })
    .catch(function(err) {
      body.innerHTML = '<div class="preview-error">加载失败: ' + esc(err.message) + '</div>';
      btn.disabled = false;
      btn.textContent = '查询天气';
    });
}
loadWeatherPreview();
`

export function weatherDocPage(_origin: string = API_ORIGIN): string {
  const origin = API_ORIGIN
  const content = `
    <div class="page-header">
      <a class="back-link" href="/">← 返回首页</a>
      <h1>${iconTile('weather')} 天气 &amp; 位置 API</h1>
      <p class="subtitle">基于 Open-Meteo 的天气查询服务，支持城市名、坐标、GPS、IP 定位</p>
    </div>

    <div class="section">
      <h2 class="section-title">端点列表</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>方法</th><th>路径</th><th>说明</th></tr></thead>
        <tbody>
          <tr><td>${badge('GET')}</td><td><code>/weather/query</code></td><td>天气查询（支持城市名/坐标/IP）</td></tr>
          <tr><td>${badge('GET')}</td><td><code>/weather/gps</code></td><td>GPS 反向地理编码 + 天气查询</td></tr>
          <tr><td>${badge('GET')}</td><td><code>/weather/location</code></td><td>IP 地理定位调试</td></tr>
          <tr><td>${badge('GET')}</td><td><code>/weather/health</code></td><td>健康检查</td></tr>
        </tbody>
      </table></div>
    </div>

    <div class="section">
      <h2 class="section-title">参数说明 (/weather/query)</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>参数</th><th>类型</th><th>说明</th><th>优先级</th></tr></thead>
        <tbody>
          <tr><td><code>city</code></td><td>string</td><td>城市名（中英文均可）</td><td>1（最高）</td></tr>
          <tr><td><code>lat</code></td><td>number</td><td>纬度（需配合 lon）</td><td>2</td></tr>
          <tr><td><code>lon</code></td><td>number</td><td>经度（需配合 lat）</td><td>2</td></tr>
          <tr><td><code>ip</code></td><td>string</td><td>指定 IP 地址查询</td><td>3</td></tr>
        </tbody>
      </table></div>
    </div>

    <div class="section">
      <h2 class="section-title">使用示例</h2>
      ${endpointBlock(origin, '/weather/query?city=北京', '按城市名查询')}
      ${endpointBlock(origin, '/weather/query?lat=39.9&lon=116.4', '按坐标查询')}
      ${endpointBlock(origin, '/weather/gps?lat=39.9&lon=116.4', 'GPS 反向定位 + 天气')}
      ${endpointBlock(origin, '/weather/location', 'IP 定位调试')}
    </div>

    ${infoBox('详细信息', [
      '天气数据源：Open-Meteo (免费、无需 API Key)',
      '地理编码：Open-Meteo Geocoding API',
      '反向地理：BigDataCloud → Nominatim/OSM → 坐标（三重回退，可靠性高）',
      'IP 定位回退链：Cloudflare cf → ipinfo.io → ipwho.is',
      'GPS 定位：/weather/gps 接收浏览器坐标，反向解析为城市名',
      '缓存策略：5 分钟内存缓存',
      '预报范围：当前天气 + 48 小时逐时 + 7 天每日',
      'WMO 天气代码：双语描述（中/英）',
    ])}

    <div style="margin-top: 1.5rem; display: flex; gap: 1rem; flex-wrap: wrap;">
      <a class="try-btn" href="${escapeHtml(siteUrl(origin, '/weather/query?city=' + encodeURIComponent('北京')))}" target="_blank" rel="noopener">试一试 /weather/query →</a>
      <a class="try-btn ghost" href="${escapeHtml(siteUrl(origin, '/weather/health'))}" target="_blank" rel="noopener">健康检查 →</a>
    </div>

    <div class="preview-panel">
      <div class="preview-header">
        <h3><span class="live"></span> 实时天气预览</h3>
        <div class="preview-controls">
          <input type="text" class="preview-input" id="weatherCity" placeholder="输入城市名，如：上海、Tokyo" value="北京" onkeydown="if(event.key==='Enter')loadWeatherPreview()">
          <button class="preview-btn" id="weatherPreviewBtn" onclick="loadWeatherPreview()">查询天气</button>
        </div>
      </div>
      <div class="preview-body" id="weatherPreviewBody">
        <span class="preview-empty">加载中...</span>
      </div>
    </div>
  `
  return page('天气位置', 'weather', content, origin, weatherPreviewScript)
}

// ─── Music Docs ───

const musicPreviewScript = `
var mpAudio = null;
var mpList = [];
var mpIndex = -1;
var mpLyrics = [];
var mpActiveLine = -1;
var mpCurrentId = 0;
var mpCoverMap = {};
var mpSub = '';

function mpEsc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function mpFmt(sec) {
  sec = Number(sec);
  if (!sec || isNaN(sec) || sec < 0) sec = 0;
  sec = Math.floor(sec);
  var m = Math.floor(sec / 60);
  var r = sec % 60;
  return m + ':' + (r < 10 ? '0' : '') + r;
}
function mpEl(id) { return document.getElementById(id); }
function mpStatus(t) { var a = mpEl('mpArtist'); if (a) a.textContent = t; }
function mpIcon(playing) { var b = mpEl('mpPlayBtn'); if (b) b.textContent = playing ? '⏸' : '▶'; }

function ensureAudio() {
  if (mpAudio) return mpAudio;
  mpAudio = new Audio();
  mpAudio.preload = 'auto';
  mpAudio.volume = 0.8;
  mpAudio.addEventListener('timeupdate', mpOnTime);
  mpAudio.addEventListener('durationchange', function() {
    var d = mpAudio.duration;
    if (d && isFinite(d)) { mpEl('mpDur').textContent = mpFmt(d); mpEl('mpSeek').max = Math.floor(d); }
  });
  mpAudio.addEventListener('play', function() { mpIcon(true); var c = mpEl('mpCover'); if (c) c.classList.add('spinning'); });
  mpAudio.addEventListener('pause', function() { mpIcon(false); var c = mpEl('mpCover'); if (c) c.classList.remove('spinning'); });
  mpAudio.addEventListener('ended', mpNext);
  mpAudio.addEventListener('error', function() { if (mpCurrentId) mpStatus('播放失败：当前音源不可用'); });
  return mpAudio;
}

function mpArtists(s) {
  var arr = s.artists || s.ar || [];
  var out = [];
  for (var j = 0; j < arr.length; j++) if (arr[j] && arr[j].name) out.push(arr[j].name);
  return out;
}
function mpAlbum(s) { return s.album || s.al || {}; }

function mpLoadDetails(ids) {
  var endpoint = new URL('/music/song/detail?ids=' + encodeURIComponent(ids.join(',')), SITE_ORIGIN).href;
  fetch(endpoint, { cache: 'no-store' })
    .then(function(r) { return r.ok ? r.json() : null; })
    .then(function(data) {
      if (!data) return;
      var list = data.songs || [];
      for (var k = 0; k < list.length; k++) {
        var d = list[k];
        var pic = d.al && d.al.picUrl;
        if (pic) mpCoverMap[d.id] = pic;
      }
      var imgs = document.querySelectorAll('.preview-music-cover[data-id]');
      for (var m = 0; m < imgs.length; m++) {
        var id = imgs[m].getAttribute('data-id');
        if (mpCoverMap[id]) imgs[m].src = mpCoverMap[id] + '?param=84y84';
      }
      var nc = mpEl('mpCover');
      if (nc && !nc.src && mpCoverMap[mpCurrentId]) nc.src = mpCoverMap[mpCurrentId] + '?param=300y300';
    })
    .catch(function() {});
}

function musicSearch() {
  var btn = mpEl('musicSearchBtn');
  var body = mpEl('musicPreviewBody');
  var inp = mpEl('musicSearchInput');
  btn.disabled = true; btn.textContent = '搜索中...';
  body.innerHTML = '<div class="preview-loading"><div class="preview-spinner"></div><span>搜索中...</span></div>';
  var kw = inp.value.trim() || '周杰伦';
  var endpoint = new URL('/music/search?keywords=' + encodeURIComponent(kw) + '&limit=10', SITE_ORIGIN).href;
  fetch(endpoint, { cache: 'no-store' })
    .then(function(r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    })
    .then(function(data) {
      var songs = (data.result && data.result.songs) || [];
      mpList = songs;
      if (songs.length === 0) {
        body.innerHTML = '<div class="preview-empty">未找到歌曲</div>';
        btn.disabled = false; btn.textContent = '搜索';
        return;
      }
      var html = '<ul class="preview-music-list">';
      var ids = [];
      for (var i = 0; i < songs.length; i++) {
        var s = songs[i];
        var ar = mpArtists(s);
        var al = mpAlbum(s);
        var isVip = (s.fee === 1 || s.fee === 4 || s.fee === 8);
        var dur = s.dt || s.duration ? mpFmt((s.dt || s.duration) / 1000) : '';
        ids.push(s.id);
        html += '<li class="preview-music-item" onclick="mpPlayIndex(' + i + ')">'
          + '<span class="preview-music-idx">' + (i + 1) + '</span>'
          + '<img class="preview-music-cover" data-id="' + s.id + '" alt="" loading="lazy">'
          + '<span class="preview-music-name">' + mpEsc(s.name) + '</span>'
          + '<span class="preview-music-artist">' + mpEsc(ar.join('/')) + '</span>'
          + (isVip ? '<span class="preview-music-tag unblock">VIP</span>' : '')
          + '<span class="preview-music-album">' + mpEsc(al.name || '') + '</span>'
          + '<span class="mp-time">' + dur + '</span>'
          + '<button class="preview-music-play" onclick="event.stopPropagation();mpPlayIndex(' + i + ')">▶</button>'
          + '</li>';
      }
      html += '</ul>';
      body.innerHTML = '<div class="preview-result">' + html + '</div>';
      btn.disabled = false; btn.textContent = '搜索';
      mpLoadDetails(ids);
    })
    .catch(function(err) {
      body.innerHTML = '<div class="preview-error">搜索失败: ' + mpEsc(err.message) + '</div>';
      btn.disabled = false; btn.textContent = '搜索';
    });
}

function mpPlayIndex(i) {
  var s = mpList[i];
  if (!s) return;
  mpIndex = i;
  mpActiveLine = -1;
  mpCurrentId = s.id;
  var rows = document.querySelectorAll('.preview-music-item');
  for (var k = 0; k < rows.length; k++) rows[k].classList.toggle('active', k === i);
  var ar = mpArtists(s);
  var al = mpAlbum(s);
  mpSub = ar.join('/') + (al.name ? ' · ' + al.name : '');
  mpEl('mpTitle').textContent = s.name || '';
  mpEl('mpArtist').textContent = mpSub;
  var c = mpEl('mpCover');
  c.classList.remove('spinning');
  var pic = mpCoverMap[s.id] || al.picUrl;
  if (pic) c.src = pic + '?param=300y300'; else c.removeAttribute('src');
  mpEl('mpBadges').innerHTML = '';
  mpEl('mpDl').href = '#';
  mpLoadLyric(s.id);
  mpStart(s.id);
}

function mpStart(id) {
  mpStatus('正在获取音频...');
  ensureAudio();
  var br = (mpEl('mpQuality') && mpEl('mpQuality').value) || '320000';
  mpAudio.pause();
  var endpoint = new URL('/music/song/url?id=' + encodeURIComponent(id) + '&br=' + encodeURIComponent(br), SITE_ORIGIN).href;
  fetch(endpoint, { cache: 'no-store' })
    .then(function(r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    })
    .then(function(data) {
      var d = (data.data && data.data[0]) || data.data || {};
      if (id !== mpCurrentId) return;
      if (!d.url) { mpStatus(d.message || '无可用播放音源'); return; }
      var bh = '';
      if (d.source) bh += '<span class="mp-badge src">' + mpEsc(d.source) + (d.sourceType ? '/' + mpEsc(d.sourceType) : '') + '</span>';
      if (d.br) bh += '<span class="mp-badge">' + Math.round(d.br / 1000) + 'kbps</span>';
      if (d.type) bh += '<span class="mp-badge">' + mpEsc(String(d.type).toUpperCase()) + '</span>';
      mpEl('mpBadges').innerHTML = bh;
      mpEl('mpDl').href = d.url;
      mpStatus(mpSub);
      mpAudio.src = d.url;
      mpAudio.currentTime = 0;
      var p = mpAudio.play();
      if (p && p.catch) p.catch(function() { mpStatus('浏览器阻止了自动播放，请点击 ▶ 继续'); mpIcon(false); });
    })
    .catch(function() { if (id === mpCurrentId) mpStatus('音频获取失败'); });
}

function mpLoadLyric(id) {
  var box = mpEl('mpLyric');
  box.innerHTML = '<div class="mp-lyric-empty">歌词加载中...</div>';
  mpLyrics = [];
  var endpoint = new URL('/music/song/lyric?id=' + encodeURIComponent(id) + '&lv=-1&kv=-1&tv=-1', SITE_ORIGIN).href;
  fetch(endpoint, { cache: 'no-store' })
    .then(function(r) { return r.ok ? r.json() : null; })
    .then(function(data) {
      if (!data) return;
      if (id !== mpCurrentId) return;
      var raw = (data.lrc && data.lrc.lyric) || '';
      mpLyrics = mpParseLrc(raw);
      if (mpLyrics.length === 0) { box.innerHTML = '<div class="mp-lyric-empty">暂无歌词</div>'; return; }
      var html = '';
      for (var i = 0; i < mpLyrics.length; i++) {
        html += '<div class="mp-lyric-line" data-i="' + i + '">' + mpEsc(mpLyrics[i].text) + '</div>';
      }
      box.innerHTML = html;
    })
    .catch(function() { box.innerHTML = '<div class="mp-lyric-empty">歌词加载失败</div>'; });
}

function mpParseLrc(raw) {
  var out = [];
  if (!raw) return out;
  var lines = raw.split('\\n');
  for (var i = 0; i < lines.length; i++) {
    var line = lines[i];
    var tags = line.match(/\\[(\\d{1,2}):(\\d{1,2})(?:[.:](\\d{1,3}))?\\]/g);
    if (!tags) continue;
    var text = line.replace(/\\[[^\\]]*\\]/g, '').trim();
    if (!text) continue;
    for (var k = 0; k < tags.length; k++) {
      var mm = tags[k].match(/\\[(\\d{1,2}):(\\d{1,2})(?:[.:](\\d{1,3}))?\\]/);
      if (!mm) continue;
      var frac = mm[3] ? parseInt(mm[3]) / Math.pow(10, mm[3].length) : 0;
      var t = parseInt(mm[1]) * 60 + parseInt(mm[2]) + frac;
      out.push({ time: t, text: text });
    }
  }
  out.sort(function(a, b) { return a.time - b.time; });
  return out;
}

function mpOnTime() {
  if (!mpAudio) return;
  var cur = mpAudio.currentTime || 0;
  var sk = mpEl('mpSeek');
  if (sk && document.activeElement !== sk) sk.value = Math.floor(cur);
  mpEl('mpCur').textContent = mpFmt(cur);
  if (mpLyrics.length === 0) return;
  var idx = -1;
  for (var i = 0; i < mpLyrics.length; i++) { if (mpLyrics[i].time <= cur + 0.3) idx = i; else break; }
  if (idx === mpActiveLine) return;
  mpActiveLine = idx;
  var box = mpEl('mpLyric');
  var els = box.querySelectorAll('.mp-lyric-line');
  for (var j = 0; j < els.length; j++) els[j].classList.toggle('active', j === idx);
  if (els[idx]) {
    var boxRect = box.getBoundingClientRect();
    var lineRect = els[idx].getBoundingClientRect();
    box.scrollTop += (lineRect.top - boxRect.top) - box.clientHeight / 2 + lineRect.height / 2;
  }
}

function mpToggle() {
  var a = ensureAudio();
  if (!a.src) { if (mpCurrentId) mpStart(mpCurrentId); return; }
  if (a.paused) { var p = a.play(); if (p && p.catch) p.catch(function(){}); } else { a.pause(); }
}
function mpSeek(v) { if (mpAudio && mpAudio.duration) { mpAudio.currentTime = parseFloat(v); mpOnTime(); } }
function mpVolume(v) { ensureAudio(); mpAudio.volume = Math.max(0, Math.min(1, v / 100)); }
function mpChangeQuality() { if (mpCurrentId) mpStart(mpCurrentId); }
function mpNext() { if (mpList.length) mpPlayIndex((mpIndex + 1) % mpList.length); }
function mpPrev() { if (mpList.length) mpPlayIndex((mpIndex - 1 + mpList.length) % mpList.length); }

musicSearch();
`

export function musicDocPage(_origin: string = API_ORIGIN): string {
  const origin = API_ORIGIN
  const musicScript = `
var allRoutes = ${musicRoutesData};
var tableBody = document.getElementById('routeTableBody');
var searchInput = document.getElementById('routeSearch');
var countLabel = document.getElementById('routeCount');

function renderRoutes(list) {
  var html = '';
  for (var i = 0; i < list.length; i++) {
    var r = list[i];
    var paramsHtml = '';
    if (r.params && r.params.length > 0) {
      for (var j = 0; j < r.params.length; j++) {
        paramsHtml += '<span class="param-tag">' + r.params[j] + '</span>';
      }
    } else {
      paramsHtml = '<span style="color:var(--text-3);font-size:0.8rem;">无</span>';
    }
    html += '<tr>'
      + '<td><code>/music/' + r.path + '</code></td>'
      + '<td>' + (r.desc || '-') + '</td>'
      + '<td><span class="crypto-badge">' + r.crypto + '</span></td>'
      + '<td>' + paramsHtml + '</td>'
      + '</tr>';
  }
  tableBody.innerHTML = html;
  countLabel.textContent = '\\u5171 ' + list.length + ' \\u4e2a\\u7aef\\u70b9';
}

searchInput.addEventListener('input', function() {
  var q = this.value.toLowerCase();
  var filtered = allRoutes.filter(function(r) {
    return r.path.toLowerCase().indexOf(q) !== -1
      || (r.desc && r.desc.toLowerCase().indexOf(q) !== -1)
      || (r.params && r.params.some(function(p) { return p.toLowerCase().indexOf(q) !== -1; }));
  });
  renderRoutes(filtered);
});

renderRoutes(allRoutes);
`

  const content = `
    <div class="page-header">
      <a class="back-link" href="/">← 返回首页</a>
      <h1>${iconTile('music')} 网易云音乐 API</h1>
      <p class="subtitle">网易云音乐接口服务，支持 VIP 歌曲多音源解灰、Cookie 登录、120+ 端点</p>
    </div>

    <div class="section">
      <h2 class="section-title">特性</h2>
      <div class="feature-grid">
        <div class="feature-item">
          <strong>VIP 歌曲解灰</strong>
          多音源解灰（6个第三方API）→ eapi+os=pc → Kuwo 兜底，自动检测 freeTrialInfo
        </div>
        <div class="feature-item">
          <strong>直接解灰</strong>
          /song/url/match 直接匹配灰色歌曲，支持指定音源（参照 api-enhanced）
        </div>
        <div class="feature-item">
          <strong>加密算法</strong>
          支持 weapi、linuxapi、eapi 三种加密方式，自动匹配路由
        </div>
        <div class="feature-item">
          <strong>Cookie 登录</strong>
          支持通过 cookie 参数或 Cookie 请求头传递 MUSIC_U 等登录凭证
        </div>
      </div>
    </div>

    <div class="section">
      <h2 class="section-title">常用端点</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>方法</th><th>路径</th><th>说明</th><th>参数</th></tr></thead>
        <tbody>
          <tr><td>${badge('GET')}</td><td><code>/music/search</code></td><td>搜索歌曲</td><td><span class="param-tag">keywords</span><span class="param-tag">limit</span><span class="param-tag">offset</span></td></tr>
          <tr><td>${badge('GET')}</td><td><code>/music/song/url</code></td><td>获取歌曲播放链接</td><td><span class="param-tag">id</span><span class="param-tag">br</span></td></tr>
          <tr><td>${badge('GET')}</td><td><code>/music/song/url/match</code></td><td>直接解灰（多音源匹配）</td><td><span class="param-tag">id</span><span class="param-tag">source</span></td></tr>
          <tr><td>${badge('GET')}</td><td><code>/music/song/detail</code></td><td>歌曲详情</td><td><span class="param-tag">ids</span></td></tr>
          <tr><td>${badge('GET')}</td><td><code>/music/song/lyric</code></td><td>获取歌词</td><td><span class="param-tag">id</span></td></tr>
          <tr><td>${badge('GET')}</td><td><code>/music/playlist/detail</code></td><td>歌单详情</td><td><span class="param-tag">id</span></td></tr>
          <tr><td>${badge('GET')}</td><td><code>/music/cloudsearch</code></td><td>云搜索(更多结果)</td><td><span class="param-tag">keywords</span></td></tr>
          <tr><td>${badge('GET')}</td><td><code>/music/toplist</code></td><td>所有排行榜</td><td>无</td></tr>
        </tbody>
      </table></div>
    </div>

    <div class="section">
      <h2 class="section-title">使用示例</h2>
      ${endpointBlock(origin, '/music/search?keywords=布拉格广场&limit=10', '搜索歌曲')}
      ${endpointBlock(origin, '/music/song/url?id=210049&br=320000', '获取播放链接')}
      ${endpointBlock(origin, '/music/song/url/match?id=210049', '直接解灰（自动选音源）')}
      ${endpointBlock(origin, '/music/song/url/match?id=210049&source=gdmusic', '直接解灰（指定音源）')}
      ${endpointBlock(origin, '/music/song/lyric?id=210049', '获取歌词')}
    </div>

    <div class="section">
      <h2 class="section-title">VIP 解灰说明</h2>
      ${infoBox('解灰策略（优先级从高到低）', [
        '1. 多音源解灰（unblock）：从 6 个第三方 API 获取完整歌曲文件',
        '2. eapi + os=pc：模拟网易云音乐桌面客户端请求',
        '3. Kuwo 音乐匹配：酷我音乐搜索匹配作为最后兜底',
        '4. 试听片段：若以上均失败，返回 30 秒试听片段',
        '自动检测：通过 freeTrialInfo 字段判断是否需要解灰',
        '直接解灰：/music/song/url/match 可手动指定音源（gdmusic / qijieyaPlus / bikonoo / byfuns / qijieya / msls）',
        '响应字段：source (netease/unblock/kuwo)、sourceType、freeTrialInfo',
      ])}
    </div>

    <div class="section">
      <h2 class="section-title">全部端点 (${Object.keys(routes).length} 个)</h2>
      <input type="text" class="search-input" id="routeSearch" placeholder="搜索端点名称、描述或参数...">
      <div class="route-count" id="routeCount"></div>
      <div class="table-wrap"><table>
        <thead><tr><th>路径</th><th>描述</th><th>加密</th><th>参数</th></tr></thead>
        <tbody id="routeTableBody"></tbody>
      </table></div>
    </div>

    <div style="margin-top: 1.5rem;">
      <a class="try-btn" href="${escapeHtml(siteUrl(origin, '/music/search?keywords=' + encodeURIComponent('布拉格广场') + '&limit=5'))}" target="_blank" rel="noopener">试一试 /music/search →</a>
    </div>

    <div class="preview-panel">
      <div class="preview-header">
        <h3><span class="live"></span> 音乐播放器</h3>
        <div class="preview-controls">
          <select class="preview-select" id="mpQuality" onchange="mpChangeQuality()" title="音质">
            <option value="128000">标准 128k</option>
            <option value="320000" selected>极高 320k</option>
          </select>
          <input type="text" class="preview-input" id="musicSearchInput" placeholder="搜索歌曲 / 歌手" value="稻香" onkeydown="if(event.key==='Enter')musicSearch()">
          <button class="preview-btn" id="musicSearchBtn" onclick="musicSearch()">搜索</button>
        </div>
      </div>
      <div class="mp-wrap">
        <div class="mp-top">
          <div class="mp-card">
            <img class="mp-cover" id="mpCover" alt="">
            <div class="mp-meta">
              <div class="mp-title" id="mpTitle">选择一首歌曲开始播放</div>
              <div class="mp-artist" id="mpArtist">在线播放 · 歌词同步 · VIP 自动解灰</div>
              <div class="mp-badges" id="mpBadges"></div>
              <div class="mp-controls">
                <button class="mp-btn" onclick="mpPrev()" title="上一首">⏮</button>
                <button class="mp-btn play" id="mpPlayBtn" onclick="mpToggle()" title="播放 / 暂停">▶</button>
                <button class="mp-btn" onclick="mpNext()" title="下一首">⏭</button>
                <div class="mp-progress">
                  <span class="mp-time" id="mpCur">0:00</span>
                  <input type="range" class="mp-range" id="mpSeek" value="0" min="0" max="0" step="1" oninput="document.getElementById('mpCur').textContent=mpFmt(this.value)" onchange="mpSeek(this.value)">
                  <span class="mp-time" id="mpDur">0:00</span>
                </div>
                <input type="range" class="mp-range mp-vol" id="mpVol" min="0" max="100" value="80" title="音量" onchange="mpVolume(this.value)">
                <a class="mp-btn" id="mpDl" href="#" target="_blank" rel="noopener" title="打开原始音频链接" style="text-decoration:none">⤓</a>
              </div>
            </div>
          </div>
          <div class="mp-lyric" id="mpLyric"><div class="mp-lyric-empty">歌词将在此显示</div></div>
        </div>
        <div class="mp-list" id="musicPreviewBody">
          <span class="preview-empty">加载中...</span>
        </div>
      </div>
    </div>
  `
  return page('网易云音乐', 'music', content, origin, musicScript + musicPreviewScript)
}

// ─── Bing Wallpaper Docs ───

const bingPreviewScript = `
function loadBingPreview() {
  var btn = document.getElementById('bingPreviewBtn');
  var body = document.getElementById('bingPreviewBody');
  btn.disabled = true;
  btn.textContent = '加载中...';
  body.innerHTML = '<div class="preview-loading"><div class="preview-spinner"></div><span>加载中...</span></div>';
  function restore() {
    btn.disabled = false;
    btn.textContent = '刷新';
  }
  var endpoint = new URL('/bing/today', SITE_ORIGIN).href;
  fetch(endpoint, { cache: 'no-store' })
    .then(function(r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    })
    .then(function(data) {
      var d = data.data || {};
      // 预览图也走固定接口域名的 /bing/image，不再直接把必应 CDN 地址写进 img。
      var previewUrl = new URL('/bing/image', SITE_ORIGIN);
      previewUrl.searchParams.set('_r', Date.now() + '-' + Math.floor(Math.random() * 100000));
      body.innerHTML = '<div class="preview-result">'
        + '<div class="preview-image-frame is-landscape"><img class="preview-image" id="bingPreviewImg" alt="Bing 每日壁纸"></div>'
        + '<div class="preview-image-info"><span class="cap">' + esc(d.title) + '</span> · ' + esc(d.date) + '<br>' + esc(d.copyright) + '</div>'
        + '</div>';
      var img = document.getElementById('bingPreviewImg');
      img.addEventListener('load', restore);
      img.addEventListener('error', function() {
        body.innerHTML = '<div class="preview-error">壁纸加载失败，请稍后重试</div>';
        restore();
      });
      img.src = previewUrl.href;
    })
    .catch(function(err) {
      body.innerHTML = '<div class="preview-error">加载失败: ' + esc(err.message) + '</div>';
      restore();
    });
}
loadBingPreview();
`

export function bingDocPage(_origin: string = API_ORIGIN): string {
  const origin = API_ORIGIN
  const content = `
    <div class="page-header">
      <a class="back-link" href="/">← 返回首页</a>
      <h1>${iconTile('bing')} Bing 每日壁纸 API</h1>
      <p class="subtitle">获取必应每日高清壁纸，支持 302 重定向、JSON 返回、UHD 超高清</p>
    </div>

    <div class="section">
      <h2 class="section-title">端点列表</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>方法</th><th>路径</th><th>说明</th></tr></thead>
        <tbody>
          <tr><td>${badge('GET')}</td><td><code>/bing/today</code></td><td>获取今日壁纸信息（JSON）</td></tr>
          <tr><td>${badge('GET')}</td><td><code>/bing/image</code></td><td>302 重定向到今日壁纸（1920x1080）</td></tr>
          <tr><td>${badge('GET')}</td><td><code>/bing/image/uhd</code></td><td>302 重定向到今日壁纸（UHD 超高清）</td></tr>
          <tr><td>${badge('GET')}</td><td><code>/bing/random</code></td><td>302 重定向到近 8 天随机壁纸</td></tr>
          <tr><td>${badge('GET')}</td><td><code>/bing/list</code></td><td>获取近 8 天壁纸列表（JSON）</td></tr>
        </tbody>
      </table></div>
    </div>

    <div class="section">
      <h2 class="section-title">使用示例</h2>
      ${endpointBlock(origin, '/bing/today', '今日壁纸信息')}
      ${endpointBlock(origin, '/bing/image', '302 重定向到壁纸')}
      ${endpointBlock(origin, '/bing/image/uhd', 'UHD 超高清壁纸')}
      ${endpointBlock(origin, '/bing/random', '随机壁纸')}
      ${endpointBlock(origin, '/bing/list?count=3', '获取 3 天壁纸列表')}
    </div>

    ${infoBox('详细信息', [
      '数据源：Bing 中国官网 (cn.bing.com)',
      '壁纸分辨率：1920x1080 / UHD / 1080x1920(竖屏) / 1366x768',
      '缓存策略：30 分钟内存缓存',
      '壁纸范围：最近 8 天',
      '地区：zh-CN（中国区必应）',
    ])}

    <div style="margin-top: 1.5rem; display: flex; gap: 1rem; flex-wrap: wrap;">
      <a class="try-btn" href="${escapeHtml(siteUrl(origin, '/bing/today'))}" target="_blank" rel="noopener">试一试 /bing/today →</a>
      <a class="try-btn ghost" href="${escapeHtml(siteUrl(origin, '/bing/image'))}" target="_blank" rel="noopener">查看今日壁纸 →</a>
    </div>

    <div class="preview-panel">
      <div class="preview-header">
        <h3><span class="live"></span> 在线预览</h3>
        <div class="preview-controls">
          <button class="preview-btn" id="bingPreviewBtn" onclick="loadBingPreview()">刷新</button>
        </div>
      </div>
      <div class="preview-body" id="bingPreviewBody">
        <span class="preview-empty">加载中...</span>
      </div>
    </div>
  `
  return page('Bing 壁纸', 'bing', content, origin, bingPreviewScript)
}

// ─── Hitokoto Docs ───

const hitokotoPreviewScript = `
function loadHitokotoPreview() {
  var btn = document.getElementById('hitoPreviewBtn');
  var body = document.getElementById('hitoPreviewBody');
  var sel = document.getElementById('hitoCategory');
  btn.disabled = true;
  btn.textContent = '加载中...';
  body.innerHTML = '<div class="preview-loading"><div class="preview-spinner"></div><span>加载中...</span></div>';
  var url = '/hitokoto/random';
  if (sel.value) url += '?category=' + encodeURIComponent(sel.value);
  fetch(new URL(url, SITE_ORIGIN).href, { cache: 'no-store' })
    .then(function(r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    })
    .then(function(data) {
      var d = data.data;
      body.innerHTML = '<div class="preview-result"><div class="preview-quote">'
        + '<span class="qmark">"</span>'
        + '<div class="preview-quote-text">' + esc(d.text) + '</div>'
        + '<div class="preview-quote-from">—— ' + esc(d.from) + '<span class="preview-quote-category">' + esc(d.category) + '</span></div>'
        + '</div></div>';
      btn.disabled = false;
      btn.textContent = '随机一言';
    })
    .catch(function(err) {
      body.innerHTML = '<div class="preview-error">加载失败: ' + esc(err.message) + '</div>';
      btn.disabled = false;
      btn.textContent = '随机一言';
    });
}
loadHitokotoPreview();
`

export function hitokotoDocPage(_origin: string = API_ORIGIN): string {
  const origin = API_ORIGIN
  const content = `
    <div class="page-header">
      <a class="back-link" href="/">← 返回首页</a>
      <h1>${iconTile('hitokoto')} 一言 API</h1>
      <p class="subtitle">582 条语录随机返回，涵盖动漫、文学、诗词、电影、哲理、情感、网络七大分类</p>
    </div>

    <div class="section">
      <h2 class="section-title">端点列表</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>方法</th><th>路径</th><th>说明</th></tr></thead>
        <tbody>
          <tr><td>${badge('GET')}</td><td><code>/hitokoto/random</code></td><td>随机返回一条语录（JSON）</td></tr>
          <tr><td>${badge('GET')}</td><td><code>/hitokoto/list</code></td><td>获取语录列表（支持分页、分类筛选）</td></tr>
          <tr><td>${badge('GET')}</td><td><code>/hitokoto/categories</code></td><td>获取所有分类及数量统计</td></tr>
          <tr><td>${badge('GET')}</td><td><code>/hitokoto/count</code></td><td>获取语录总数</td></tr>
          <tr><td>${badge('GET')}</td><td><code>/hitokoto/:id</code></td><td>按 ID 获取指定语录</td></tr>
        </tbody>
      </table></div>
    </div>

    <div class="section">
      <h2 class="section-title">参数说明</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>参数</th><th>端点</th><th>说明</th></tr></thead>
        <tbody>
          <tr><td><code>category</code></td><td>/hitokoto/random, /list</td><td>分类筛选（动漫/文学/诗词/电影/哲理/情感/网络）</td></tr>
          <tr><td><code>format</code></td><td>/hitokoto/random</td><td>返回格式：json（默认）/ text（纯文本）</td></tr>
          <tr><td><code>callback</code></td><td>/hitokoto/random</td><td>JSONP 回调函数名</td></tr>
          <tr><td><code>page</code></td><td>/hitokoto/list</td><td>页码（默认 1）</td></tr>
          <tr><td><code>size</code></td><td>/hitokoto/list</td><td>每页数量（默认 50，最大 200）</td></tr>
        </tbody>
      </table></div>
    </div>

    <div class="section">
      <h2 class="section-title">使用示例</h2>
      ${endpointBlock(origin, '/hitokoto/random', '随机一条语录')}
      ${endpointBlock(origin, '/hitokoto/random?category=动漫', '指定分类')}
      ${endpointBlock(origin, '/hitokoto/random?format=text', '纯文本格式')}
      ${endpointBlock(origin, '/hitokoto/list?category=诗词&page=1&size=10', '分页+分类')}
      ${endpointBlock(origin, '/hitokoto/categories', '所有分类')}
    </div>

    ${infoBox('详细信息', [
      '语录总数：582 条',
      '分类数量：7 个',
      '返回格式：JSON（默认）/ 纯文本 / JSONP',
      '零外部依赖：所有语录内置，无需调用外部 API',
      '支持分页：/hitokoto/list?page=1&size=50',
      '支持分类筛选：?category=动漫',
    ])}

    <div style="margin-top: 1.5rem; display: flex; gap: 1rem; flex-wrap: wrap;">
      <a class="try-btn" href="${escapeHtml(siteUrl(origin, '/hitokoto/random'))}" target="_blank" rel="noopener">试一试 /hitokoto/random →</a>
      <a class="try-btn ghost" href="${escapeHtml(siteUrl(origin, '/hitokoto/categories'))}" target="_blank" rel="noopener">查看分类统计 →</a>
    </div>

    <div class="preview-panel">
      <div class="preview-header">
        <h3><span class="live"></span> 在线预览</h3>
        <div class="preview-controls">
          <select class="preview-select" id="hitoCategory" onchange="loadHitokotoPreview()">
            <option value="">全部</option>
            <option value="动漫">动漫</option>
            <option value="文学">文学</option>
            <option value="诗词">诗词</option>
            <option value="电影">电影</option>
            <option value="哲理">哲理</option>
            <option value="情感">情感</option>
            <option value="网络">网络</option>
          </select>
          <button class="preview-btn" id="hitoPreviewBtn" onclick="loadHitokotoPreview()">随机一言</button>
        </div>
      </div>
      <div class="preview-body" id="hitoPreviewBody">
        <span class="preview-empty">加载中...</span>
      </div>
    </div>
  `
  return page('一言', 'hitokoto', content, origin, hitokotoPreviewScript)
}

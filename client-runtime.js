var SITE_ORIGIN = 'https://api.jerrynis.com';
var WALLPAPER_INITIAL = new Promise(function(resolve) { window.__resolveWallpaperInitial = resolve; });
var WALLPAPER_INITIAL_SETTLED = false;

function settleWallpaperInitial(state) {
  if (WALLPAPER_INITIAL_SETTLED) return;
  WALLPAPER_INITIAL_SETTLED = true;
  if (typeof window.__resolveWallpaperInitial === 'function') window.__resolveWallpaperInitial(state);
}

function syncSiteOriginNodes() {
  var nodes = document.querySelectorAll('[data-site-origin]');
  for (var i = 0; i < nodes.length; i++) nodes[i].textContent = SITE_ORIGIN;
}
syncSiteOriginNodes();

function legacyCopyText(text) {
  var ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); } catch (e) {}
  document.body.removeChild(ta);
}

function copyText(text, btn) {
  function markCopied() {
    if (!btn) return;
    if (!btn.getAttribute('data-original-label')) btn.setAttribute('data-original-label', btn.textContent);
    btn.textContent = '✓ 已复制';
    btn.classList.add('copied');
    setTimeout(function() {
      btn.textContent = btn.getAttribute('data-original-label') || btn.textContent;
      btn.classList.remove('copied');
    }, 1600);
  }
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(markCopied).catch(function() {
      legacyCopyText(text);
      markCopied();
    });
  } else {
    legacyCopyText(text);
    markCopied();
  }
}

function esc(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// 复制使用示例时：去掉请求方法前缀，把路径补成当前站点下的完整链接
function copyCode(raw, btn) {
  var t = String(raw).replace(/^\s*(GET|POST|PUT|DELETE|HEAD|OPTIONS|PATCH)\s+/i, '');
  if (t.charAt(0) === '/') t = SITE_ORIGIN + t;
  copyText(t, btn);
}

function showPageLoader(message) {
  var loader = document.getElementById('pageLoader');
  if (!loader) return;
  var hint = document.getElementById('pageLoaderHint');
  if (hint && message) hint.textContent = message;
  loader.removeAttribute('aria-hidden');
  loader.classList.add('is-visible');
  document.body.classList.add('is-booting');
}

function hidePageLoader() {
  var loader = document.getElementById('pageLoader');
  if (!loader) return;
  loader.classList.remove('is-visible');
  document.body.classList.remove('is-booting');
  setTimeout(function() {
    if (!loader.classList.contains('is-visible')) loader.setAttribute('aria-hidden', 'true');
  }, 700);
}

// 初次进入时的 PageLoader：等页面和首张壁纸都稳定后再淡出，最多等待 6.5 秒。
(function initInitialPageLoader() {
  var loader = document.getElementById('pageLoader');
  if (!loader) return;
  var bootStart = Date.now();
  var settled = false;
  function finishBoot() {
    if (settled) return;
    settled = true;
    var remaining = Math.max(0, 680 - (Date.now() - bootStart));
    setTimeout(function() {
      hidePageLoader();
      document.body.classList.add('is-ready');
    }, remaining);
  }
  var pageLoaded = new Promise(function(resolve) {
    if (document.readyState === 'complete') resolve();
    else window.addEventListener('load', resolve, { once: true });
  });
  var safety = new Promise(function(resolve) { setTimeout(resolve, 6500); });
  Promise.race([Promise.all([WALLPAPER_INITIAL, pageLoaded]), safety]).then(finishBoot, finishBoot);
})();

// 蔚蓝档案随机壁纸背景：只请求当前站点的 /ba/wallpaper。
// 该层独立于页面内容；前端路由切换选项卡时不会重新执行，也不会重新取图。
(function initWallpaper() {
  var scene = document.querySelector('.bg-scene');
  if (!scene) { settleWallpaperInitial('skipped'); return; }
  var layers = scene.querySelectorAll('.wallpaper-layer');
  if (!layers.length) { settleWallpaperInitial('skipped'); return; }
  var buttons = document.querySelectorAll('[data-wallpaper-refresh]');
  var active = 0;
  var seq = 0;
  var readyOnce = false;
  var layerObjectUrls = [];
  layerObjectUrls.length = layers.length;
  for (var z = 0; z < layerObjectUrls.length; z++) layerObjectUrls[z] = null;

  function setState(state) {
    document.body.setAttribute('data-wallpaper', state);
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].classList.toggle('is-loading', state === 'loading');
      buttons[i].setAttribute('aria-busy', state === 'loading' ? 'true' : 'false');
      if (state === 'error') buttons[i].title = '壁纸加载失败，点击重试';
      else buttons[i].title = '从当前站点随机换一张蔚蓝档案壁纸';
    }
    if (state === 'ready' || state === 'error') settleWallpaperInitial(state);
  }

  function fail(token) {
    if (token !== seq) return;
    setState(readyOnce ? 'ready' : 'error');
  }

  function applyWallpaper(objectUrl, token) {
    if (token !== seq) { URL.revokeObjectURL(objectUrl); return; }
    var probe = new Image();
    probe.onload = function() {
      if (token !== seq) { URL.revokeObjectURL(objectUrl); return; }
      var next = (active + 1) % layers.length;
      var oldIndex = active;
      var oldUrl = layerObjectUrls[next];
      if (oldUrl) {
        setTimeout(function() { URL.revokeObjectURL(oldUrl); }, 1000);
        layerObjectUrls[next] = null;
      }
      layers[next].style.backgroundImage = 'url("' + objectUrl + '")';
      layerObjectUrls[next] = objectUrl;
      // 读取一次布局属性强制样式生效，再切换透明度，避免依赖后台标签页中可能暂停的 rAF。
      void layers[next].offsetWidth;
      layers[oldIndex].classList.remove('is-active');
      layers[next].classList.add('is-active');
      active = next;
      readyOnce = true;
      setState('ready');
      setTimeout(function() {
        if (active !== oldIndex) {
          var gone = layerObjectUrls[oldIndex];
          if (gone) {
            layers[oldIndex].style.backgroundImage = '';
            layerObjectUrls[oldIndex] = null;
            URL.revokeObjectURL(gone);
          }
        }
      }, 1100);
    };
    probe.onerror = function() {
      URL.revokeObjectURL(objectUrl);
      fail(token);
    };
    probe.src = objectUrl;
  }

  function loadWallpaper() {
    var token = ++seq;
    setState('loading');
    var url = SITE_ORIGIN + '/ba/wallpaper?orientation=auto&_bg=' + Date.now() + '-' + Math.floor(Math.random() * 100000);
    fetch(url, { cache: 'no-store', mode: 'cors', credentials: 'omit' }).then(function(res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.blob();
    }).then(function(blob) {
      if (token !== seq) return;
      if (blob.size === 0) throw new Error('empty image');
      applyWallpaper(URL.createObjectURL(blob), token);
    }).catch(function() { fail(token); });
  }

  for (var b = 0; b < buttons.length; b++) buttons[b].addEventListener('click', loadWallpaper);
  loadWallpaper();
})();

// 无刷新前端路由：点击站内导航时只替换 <main>，保留壁纸、导航和当前页面的滚动状态管理。
(function initSeamlessRouter() {
  var currentMain = document.getElementById('main-content');
  if (!currentMain || !window.fetch || !window.DOMParser || !window.history || !history.pushState) return;
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  var progress = document.getElementById('routeProgress');
  var renderedUrl = new URL(location.href);
  var seq = 0;
  var abortController = null;
  var slowTimer = null;
  var routeLoaderShown = false;
  var progressTimer = null;

  function navKey(pathname) {
    var p = pathname.replace(/\/+$/, '') || '/';
    return p === '/' ? 'home' : p.split('/')[1];
  }

  function markActiveNav(pathname) {
    var key = navKey(pathname);
    var links = document.querySelectorAll('.navbar-link');
    for (var i = 0; i < links.length; i++) {
      var link = links[i];
      var href = link.getAttribute('href') || '/';
      var active = navKey(href) === key;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
  }

  function beginRouteProgress() {
    if (!progress) return;
    if (progressTimer) { clearTimeout(progressTimer); progressTimer = null; }
    progress.classList.remove('is-active', 'is-done');
    void progress.offsetWidth;
    progress.classList.add('is-active');
  }

  function finishRouteProgress() {
    if (!progress) return;
    progress.classList.remove('is-active');
    progress.classList.add('is-done');
    progressTimer = setTimeout(function() {
      progress.classList.remove('is-done');
      progressTimer = null;
    }, 420);
  }

  function setRouting(flag) {
    document.body.classList.toggle('is-routing', flag);
    var main = document.getElementById('main-content');
    if (main) main.setAttribute('aria-busy', flag ? 'true' : 'false');
  }

  function stopMediaBeforeLeave() {
    try {
      if (window.mpAudio && typeof window.mpAudio.pause === 'function') window.mpAudio.pause();
    } catch (e) {}
  }

  function runPageScripts(parsedDoc) {
    var oldScripts = document.querySelectorAll('script[data-page-script]');
    for (var i = 0; i < oldScripts.length; i++) oldScripts[i].remove();
    var newScripts = parsedDoc.querySelectorAll('script[data-page-script]');
    for (var j = 0; j < newScripts.length; j++) {
      var script = document.createElement('script');
      script.setAttribute('data-page-script', '');
      script.textContent = newScripts[j].textContent || '';
      document.body.appendChild(script);
    }
  }

  function swapContent(parsedDoc, url, title) {
    var nextMain = parsedDoc.getElementById('main-content');
    if (!nextMain) throw new Error('Invalid page document');
    stopMediaBeforeLeave();
    currentMain.innerHTML = nextMain.innerHTML;
    currentMain.setAttribute('tabindex', '-1');
    document.title = title || 'Jerry API';
    markActiveNav(url.pathname);
    syncSiteOriginNodes();
    runPageScripts(parsedDoc);
    try { currentMain.focus({ preventScroll: true }); } catch (e) {}
    var announcer = document.getElementById('routeAnnouncer');
    if (announcer) announcer.textContent = (title || '页面') + ' 已加载';
  }

  function finishNavigation(token) {
    if (token !== seq) return;
    if (slowTimer) { clearTimeout(slowTimer); slowTimer = null; }
    setRouting(false);
    if (routeLoaderShown) { hidePageLoader(); routeLoaderShown = false; }
    finishRouteProgress();
  }

  function navigate(targetUrl, options) {
    options = options || {};
    var url;
    try { url = new URL(targetUrl, location.href); } catch (e) { return; }
    if (url.origin !== location.origin) {
      if (options.push) location.assign(url.href);
      return;
    }
    // 与“当前已经渲染的页面”比较，而不是与刚被浏览器 popstate 改掉的地址比较。
    var here = renderedUrl;
    if (url.pathname === here.pathname && url.search === here.search) {
      renderedUrl = new URL(url.href);
      if (url.hash) {
        var hashTarget = document.getElementById(decodeURIComponent(url.hash.slice(1)));
        if (hashTarget) hashTarget.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (options.push || options.pop) {
        window.scrollTo({ top: 0, behavior: options.pop ? 'instant' : 'smooth' });
      }
      return;
    }

    var token = ++seq;
    if (abortController) abortController.abort();
    abortController = new AbortController();
    if (slowTimer) { clearTimeout(slowTimer); slowTimer = null; }
    setRouting(true);
    beginRouteProgress();
    slowTimer = setTimeout(function() {
      if (token !== seq) return;
      routeLoaderShown = true;
      showPageLoader('正在切换页面…');
    }, 280);

    fetch(url.pathname + url.search, {
      method: 'GET',
      headers: { 'Accept': 'text/html', 'X-Requested-With': 'jerry-spa' },
      signal: abortController.signal,
      cache: 'no-store',
      credentials: 'same-origin',
    }).then(function(res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      var type = res.headers.get('content-type') || '';
      if (type.indexOf('text/html') === -1) throw new Error('Not an HTML page');
      return res.text();
    }).then(function(html) {
      if (token !== seq) return;
      var parsedDoc = new DOMParser().parseFromString(html, 'text/html');
      var nextMain = parsedDoc.getElementById('main-content');
      if (!nextMain) throw new Error('Invalid page document');
      var nextTitle = (parsedDoc.title || 'Jerry API').trim();
      swapContent(parsedDoc, url, nextTitle);
      renderedUrl = new URL(url.href);
      if (options.push) history.pushState({ jerryRoute: true }, '', url.pathname + url.search + url.hash);
      if (url.hash) {
        setTimeout(function() {
          if (token !== seq) return;
          var el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          else window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        }, 45);
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }
      finishNavigation(token);
    }).catch(function(err) {
      if (err && err.name === 'AbortError') return;
      if (token !== seq) return;
      if (slowTimer) { clearTimeout(slowTimer); slowTimer = null; }
      setRouting(false);
      if (routeLoaderShown) { hidePageLoader(); routeLoaderShown = false; }
      finishRouteProgress();
      // 任何异常都退回浏览器原生导航，保证站点仍可正常使用。
      if (options.push) location.assign(url.href);
      else if (options.pop) location.reload();
    });
  }

  document.addEventListener('click', function(e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var anchor = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!anchor) return;
    if (anchor.hasAttribute('download')) return;
    var targetAttr = anchor.getAttribute('target');
    if (targetAttr && targetAttr !== '_self') return;
    var raw = anchor.getAttribute('href');
    if (!raw || raw.charAt(0) === '#') return;
    var url;
    try { url = new URL(anchor.href, location.href); } catch (err) { return; }
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
    if (url.origin !== location.origin) return;
    if (url.protocol === 'http:' && location.protocol === 'https:') return;
    var here = new URL(location.href);
    if (url.pathname === here.pathname && url.search === here.search) {
      if (url.hash) return;
      e.preventDefault();
      if (location.hash) history.pushState({ jerryRoute: true }, '', url.pathname + url.search);
      else history.replaceState(history.state, '', url.pathname + url.search);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    e.preventDefault();
    navigate(url.href, { push: true });
  });

  window.addEventListener('popstate', function() {
    navigate(location.href, { push: false, pop: true });
  });

  // 暴露一个只读调试入口，便于确认壁纸是否被路由复用。
  window.JerryRouter = { navigate: navigate };
})();

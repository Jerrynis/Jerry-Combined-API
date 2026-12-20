// ============================================================
// Jerry Combined API - Main Router Entry Point
// Cloudflare Workers
//
// 路由结构：
//   GET /              → 导航页（HTML）
//   GET /assets/*      → 可长期缓存的共享 CSS / JS
//   GET /ba            → BA 随机图文档（HTML，支持 SPA 局部返回）
//   GET /ba/*          → BA 随机图 API
//   GET /anime         → 二次元随机图文档（HTML，支持 SPA 局部返回）
//   GET /anime/*       → 二次元随机图 API
//   GET /bing          → Bing 壁纸文档（HTML，支持 SPA 局部返回）
//   GET /bing/*        → Bing 壁纸 API
//   GET /hitokoto      → 一言文档（HTML，支持 SPA 局部返回）
//   GET /hitokoto/*    → 一言 API
//   GET /hotsearch     → 热搜文档（HTML，支持 SPA 局部返回）
//   GET /hotsearch/*   → 热搜 API
//   GET /weather       → 天气文档（HTML，支持 SPA 局部返回）
//   GET /weather/*     → 天气 API
//   GET /music         → 音乐文档（HTML，支持 SPA 局部返回）
//   GET /music/*       → 网易云音乐 API
//   GET /health        → 健康检查
//   GET /favicon.ico   → 重定向到图标
// ============================================================

import { navPage, baDocPage, animeDocPage, bingDocPage, hitokotoDocPage, hotsearchDocPage, weatherDocPage, musicDocPage } from './pages'
import { API_ORIGIN, ASSET_VERSION, GLASS_CSS, SHARED_JS, SITE_ICON_URL } from './theme'
import { handleBa } from './ba/handler'
import { handleAnime } from './anime/handler'
import { handleBing } from './bing/handler'
import { handleHitokoto } from './hitokoto/handler'
import { handleHotSearch } from './hotsearch/handler'
import { handleWeather } from './weather/handler'
import { handleMusic } from './music/handler'
import { jsonResponse, errorResponse, handleOptions, redirectResponse } from './shared'

const PAGE_RENDERERS: Record<string, (origin: string) => string> = {
  '/': navPage,
  '/ba': baDocPage,
  '/anime': animeDocPage,
  '/bing': bingDocPage,
  '/hitokoto': hitokotoDocPage,
  '/hotsearch': hotsearchDocPage,
  '/weather': weatherDocPage,
  '/music': musicDocPage,
}

interface PartialPage {
  title: string
  html: string
  script: string
}

interface PageBundle {
  html: string
  etag: string
  partialJson: string
  partialEtag: string
}

interface AssetBundle {
  body: string
  contentType: string
  etag: string
}

// 页面与局部内容都是静态的（API 域名已固定），在 isolate 内只渲染一次。
const pageCache = new Map<string, PageBundle>()

function fnv1a(text: string): string {
  let hash = 2166136261
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return (hash >>> 0).toString(36)
}

function buildPageBundle(path: string): PageBundle {
  const renderer = PAGE_RENDERERS[path]
  const html = renderer(API_ORIGIN)
  const mainMatch = html.match(/<main class="container" id="main-content">([\s\S]*?)<\/main>/)
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/)
  const scriptMatch = html.match(/<script data-page-script>([\s\S]*?)<\/script>/)
  if (!mainMatch || !titleMatch) throw new Error(`Failed to extract page bundle: ${path}`)
  const partial: PartialPage = {
    title: titleMatch[1],
    html: mainMatch[1],
    script: scriptMatch ? scriptMatch[1] : '',
  }
  const partialJson = JSON.stringify(partial)
  return {
    html,
    etag: `"${fnv1a(html)}"`,
    partialJson,
    partialEtag: `"${fnv1a(partialJson)}"`,
  }
}

function getPageBundle(path: string): PageBundle {
  let bundle = pageCache.get(path)
  if (!bundle) {
    bundle = buildPageBundle(path)
    pageCache.set(path, bundle)
  }
  return bundle
}

function buildAssetBundle(): Record<string, AssetBundle> {
  const css = GLASS_CSS
  const js = SHARED_JS
  return {
    '/assets/app.css': { body: css, contentType: 'text/css; charset=utf-8', etag: `"${fnv1a(css)}"` },
    '/assets/app.js': { body: js, contentType: 'application/javascript; charset=utf-8', etag: `"${fnv1a(js)}"` },
  }
}

const assetBundles = buildAssetBundle()

function etagMatches(request: Request, etag: string): boolean {
  const header = request.headers.get('if-none-match')
  if (!header) return false
  if (header.trim() === '*') return true
  return header.split(',').some(value => value.trim() === etag || value.trim() === `W/${etag}`)
}

function cachedTextResponse(
  request: Request,
  body: string,
  contentType: string,
  cacheControl: string,
  etag: string,
  extraHeaders: Record<string, string> = {},
  status = 200,
): Response {
  const headers: Record<string, string> = {
    'Content-Type': contentType,
    'Cache-Control': cacheControl,
    'ETag': etag,
    'X-Content-Type-Options': 'nosniff',
    ...extraHeaders,
  }
  if (status === 200 && etagMatches(request, etag)) {
    return new Response(null, { status: 304, headers })
  }
  return new Response(body, { status, headers })
}

function serveAsset(request: Request, assetPath: string, url: URL): Response {
  const asset = assetBundles[assetPath]
  if (!asset) return errorResponse('Asset Not Found', 404)
  const versioned = url.searchParams.get('v') === ASSET_VERSION
  return cachedTextResponse(
    request,
    asset.body,
    asset.contentType,
    versioned ? 'public, max-age=31536000, immutable' : 'public, max-age=300',
    asset.etag,
  )
}

function servePage(request: Request, path: string): Response {
  const bundle = getPageBundle(path)
  // 无刷新导航只取 <main> 片段 + 标题 + 页面脚本，不再下载整份 HTML、CSS 和共享 JS。
  if (request.headers.get('x-jerry-route') === '1') {
    return cachedTextResponse(
      request,
      bundle.partialJson,
      'application/json; charset=utf-8',
      'private, max-age=15',
      bundle.partialEtag,
    )
  }
  return cachedTextResponse(
    request,
    bundle.html,
    'text/html; charset=utf-8',
    'public, max-age=0, must-revalidate',
    bundle.etag,
  )
}

export default {
  async fetch(request: Request, env: any, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url)
    // 文档示例、复制出来的接口地址、在线预览固定使用线上 API 域名
    const origin = API_ORIGIN

    // Handle CORS preflight for all routes
    if (request.method === 'OPTIONS') {
      return handleOptions()
    }

    // Normalize path: remove trailing slashes (except root)
    let path = url.pathname.replace(/\/+$/, '')
    if (path === '') path = '/'

    // ─── 共享静态资源（版本化 URL，可长期强缓存）───
    if (path === '/assets/app.css' || path === '/assets/app.js') {
      return serveAsset(request, path, url)
    }

    // ─── Favicon：使用指定站点图标 ───
    if (path === '/favicon.ico') {
      return redirectResponse(SITE_ICON_URL, 'public, max-age=86400')
    }

    // ─── Health check ───
    if (path === '/health') {
      return jsonResponse({
        status: 'ok',
        service: 'jerry-combined-api',
        version: '1.2.0',
        timestamp: new Date().toISOString(),
        modules: ['ba', 'anime', 'bing', 'hitokoto', 'hotsearch', 'weather', 'music'],
      })
    }

    // ─── Documentation / Navigation pages (exact matches) ───
    if (PAGE_RENDERERS[path]) {
      return servePage(request, path)
    }

    // ─── API routes ───
    if (path.startsWith('/ba/')) {
      return handleBa(request, url, env, ctx)
    }
    if (path.startsWith('/anime/')) {
      return handleAnime(request, url, ctx)
    }
    if (path.startsWith('/bing/')) {
      return handleBing(request, url, env, ctx)
    }
    if (path.startsWith('/hitokoto/')) {
      return handleHitokoto(request, url, env, ctx)
    }
    if (path.startsWith('/hotsearch/')) {
      return handleHotSearch(request, url, env)
    }
    if (path.startsWith('/weather/')) {
      return handleWeather(request, url, env)
    }
    if (path.startsWith('/music/')) {
      return handleMusic(request, url, env)
    }

    // ─── 404 ───
    if (request.headers.get('accept')?.includes('text/html')) {
      return servePage(request, '/')
    }
    return errorResponse('Not Found. Visit / for API documentation.', 404)
  },
}

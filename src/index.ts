// ============================================================
// Jerry Combined API - Main Router Entry Point
// Cloudflare Workers
//
// 路由结构：
//   GET /              → 导航页（HTML）
//   GET /ba            → BA 随机图文档（HTML）
//   GET /ba/*          → BA 随机图 API
//   GET /anime         → 二次元随机图文档（HTML）
//   GET /anime/*       → 二次元随机图 API
//   GET /bing          → Bing 壁纸文档（HTML）
//   GET /bing/*        → Bing 壁纸 API
//   GET /hitokoto      → 一言文档（HTML）
//   GET /hitokoto/*    → 一言 API
//   GET /hotsearch     → 热搜文档（HTML）
//   GET /hotsearch/*   → 热搜 API
//   GET /weather       → 天气文档（HTML）
//   GET /weather/*     → 天气 API
//   GET /music         → 音乐文档（HTML）
//   GET /music/*       → 网易云音乐 API
//   GET /health        → 健康检查
//   GET /favicon.ico   → 重定向到图标
// ============================================================

import { navPage, baDocPage, animeDocPage, bingDocPage, hitokotoDocPage, hotsearchDocPage, weatherDocPage, musicDocPage } from './pages'
import { API_ORIGIN, SITE_ICON_URL } from './theme'
import { handleBa } from './ba/handler'
import { handleAnime } from './anime/handler'
import { handleBing } from './bing/handler'
import { handleHitokoto } from './hitokoto/handler'
import { handleHotSearch } from './hotsearch/handler'
import { handleWeather } from './weather/handler'
import { handleMusic } from './music/handler'
import { jsonResponse, htmlResponse, errorResponse, handleOptions, redirectResponse } from './shared'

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
    if (path === '/') {
      return htmlResponse(navPage(origin))
    }
    if (path === '/ba') {
      return htmlResponse(baDocPage(origin))
    }
    if (path === '/anime') {
      return htmlResponse(animeDocPage(origin))
    }
    if (path === '/bing') {
      return htmlResponse(bingDocPage(origin))
    }
    if (path === '/hitokoto') {
      return htmlResponse(hitokotoDocPage(origin))
    }
    if (path === '/hotsearch') {
      return htmlResponse(hotsearchDocPage(origin))
    }
    if (path === '/weather') {
      return htmlResponse(weatherDocPage(origin))
    }
    if (path === '/music') {
      return htmlResponse(musicDocPage(origin))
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
      return htmlResponse(navPage(origin), 200)
    }
    return errorResponse('Not Found. Visit / for API documentation.', 404)
  },
}

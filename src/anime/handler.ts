// ============================================================
// 二次元随机图片 Handler
//  · 图片仓库（jsdmirror 主源 / R2 回源），横屏 6600 张 / 竖屏 1600 张
//  · 默认按设备自动适配横竖屏，orientation 可强制指定
//  · Worker 直出图片字节，不 302 跳转到图床域名
// ============================================================

import { jsonResponse, errorResponse, pickFromPool, resolveOrientation, seedUrl, newImageSeed, RANDOM_IMAGE_CACHE, SEEDED_IMAGE_CACHE } from '../shared';
import { servePic, selfUrl } from '../picstore';
import { ANIME_LANDSCAPE } from './images-landscape';
import { ANIME_PORTRAIT } from './images-portrait';

export async function handleAnime(request: Request, url: URL, ctx: ExecutionContext): Promise<Response> {
  const subPath = url.pathname.replace(/^\/anime\/?/, '').toLowerCase();
  const orientation = url.searchParams.get('orientation');
  // 时间戳种子：提供 t 或 ts 时，同一值固定返回同一张图；缺省则随机
  const seed = url.searchParams.get('t') || url.searchParams.get('ts');

  const key = resolveOrientation(orientation, request);
  const pool = key === 'landscape' ? ANIME_LANDSCAPE : ANIME_PORTRAIT;

  if (subPath === 'random' || subPath === 'anime' || subPath === '') {
    // 无种子：可私有缓存，保存命中同一张；刷新回源重新随机。带种子：同址永久同一张。
    return servePic(pickFromPool(pool, seed || undefined), ctx, seed ? SEEDED_IMAGE_CACHE : RANDOM_IMAGE_CACHE);
  }

  if (subPath === 'json') {
    const responseSeed = seed || newImageSeed();
    return jsonResponse({
      code: 200,
      message: 'success',
      url: seedUrl(selfUrl(request, '/anime/random', ['orientation', 't', 'ts']), responseSeed, key),
      type: 'image',
      orientation: key,
    });
  }

  return errorResponse(
    'Unknown anime endpoint: /anime/' + subPath + '. Available: /anime/random, /anime/json',
    404
  );
}

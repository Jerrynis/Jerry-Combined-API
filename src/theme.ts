// ============================================================
// Jerry Combined API — glassmorphism front-end theme
//
// Neutral, restrained glass surfaces — only the site logo is external.
// Its wallpaper is loaded from the same-origin /ba/wallpaper endpoint,
// so every preview follows the URL that is currently serving the site.
// ============================================================

const ICON_PATHS: Record<string, string> = {
  ba: '<path d="M12 3.2l1.85 4.95L18.8 10l-4.95 1.85L12 16.8l-1.85-4.95L5.2 10l4.95-1.85L12 3.2Z"/><path d="M19 15.2l.72 2.08L21.8 18l-2.08.72L19 20.8l-.72-2.08L16.2 18l2.08-.72L19 15.2Z"/><path d="M5.2 15.4l.55 1.45 1.45.55-1.45.55L5.2 19.4l-.55-1.45-1.45-.55 1.45-.55.55-1.45Z"/>',
  anime: '<path d="M12 21.2a9.2 9.2 0 1 1 0-18.4 9.2 9.2 0 0 1 0 18.4Z"/><path d="M12 21.2c0-2.4.7-4.1 2.4-5.4"/><circle cx="7.6" cy="10" r="1.15" fill="currentColor" stroke="none"/><circle cx="12" cy="7.2" r="1.15" fill="currentColor" stroke="none"/><circle cx="16.4" cy="10" r="1.15" fill="currentColor" stroke="none"/><circle cx="8.1" cy="14.7" r="1.05" fill="currentColor" stroke="none"/>',
  bing: '<rect x="3" y="4" width="18" height="16" rx="3.2"/><circle cx="8.2" cy="9.2" r="1.5"/><path d="M21 15.2l-4.8-4.8L5.4 20"/>',
  hotsearch: '<path d="M12 21.6c4.05 0 7.1-3.02 7.1-7.1 0-3.08-1.9-5.62-3.9-7.62-.12 1.4-.66 2.72-1.7 3.62-.72-3.1-2.7-5.65-4.8-7.1.62 3.02-.72 5.32-2.22 7.32-1.22 1.62-1.78 2.9-1.78 4.36 0 3.7 2.95 6.52 7.3 6.52Z"/><path d="M12 21.4c-1.72 0-3.05-1.3-3.05-2.95 0-1.42.88-2.46 1.85-3.32.36.92.95 1.5 1.76 1.88.22-1.08.78-1.86 1.52-2.55.62.9.97 1.86.97 2.9 0 1.9-1.1 4.04-3.05 4.04Z"/>',
  hitokoto: '<path d="M20.8 11.6a8.1 8.1 0 0 1-8.1 8.1H8.1L3.2 21l1.25-4.2a8.2 8.2 0 1 1 16.35-5.2Z"/><path d="M8.2 11.8h.02M12.7 11.8h.02M17.2 11.8h.02" stroke-width="2.6"/>',
  music: '<path d="M9 17.8V5.2l10.4-2v12.6"/><circle cx="6" cy="18" r="3"/><circle cx="16.4" cy="15.8" r="3"/>',
  weather: '<path d="M12 3.2v2M5.5 5.6l1.4 1.4M3 12h2M19 12h2M18.5 5.6l-1.4 1.4"/><circle cx="12" cy="11.3" r="3.5"/><path d="M7.4 20.2h9.1a3.4 3.4 0 0 0 .35-6.78 5.2 5.2 0 0 0-9.92 1.2A2.8 2.8 0 0 0 7.4 20.2Z"/>',
  refresh: '<path d="M20 11a8.1 8.1 0 0 0-14.9-3.6L3 10"/><path d="M3 5v5h5"/><path d="M4 13a8.1 8.1 0 0 0 14.9 3.6L21 14"/><path d="M21 19v-5h-5"/>',
}

export function uiIcon(name: string, className: string = ''): string {
  const path = ICON_PATHS[name] || ICON_PATHS.ba
  return `<svg${className ? ` class="${className}"` : ''} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${path}</svg>`
}

export const API_ORIGIN = 'https://api.jerrynis.com'
export const SITE_ICON_URL = 'https://www.jerrynis.com/favicon/icon.png'

export const GLASS_CSS = `
:root {
  color-scheme: dark;
  --bg: #0c0f14;
  --text: #f3f5f7;
  --text-2: rgba(231, 235, 240, .78);
  --text-3: rgba(201, 208, 218, .57);
  --accent: #b7c9da;
  --accent-2: #d7dee6;
  --accent-3: #a4b0bd;
  --get: #8fd6ba;
  --post: #d9bd85;
  --red: #e6a0a0;
  --glass: rgba(17, 20, 27, .60);
  --glass-strong: rgba(14, 17, 24, .76);
  --glass-soft: rgba(255, 255, 255, .055);
  --glass-line: rgba(255, 255, 255, .15);
  --glass-line-strong: rgba(255, 255, 255, .30);
  --shadow-lg: 0 24px 60px rgba(0, 0, 0, .30), inset 0 1px 0 rgba(255, 255, 255, .12);
  --shadow-sm: 0 12px 30px rgba(0, 0, 0, .18), inset 0 1px 0 rgba(255, 255, 255, .08);
  --radius: 24px;
  --font: 'Segoe UI Variable Display', 'SF Pro Display', 'Aptos', 'Segoe UI', 'PingFang SC', 'Microsoft YaHei UI', sans-serif;
  --font-body: 'Segoe UI Variable Text', 'SF Pro Text', 'Aptos', 'Segoe UI', 'PingFang SC', 'Microsoft YaHei UI', sans-serif;
  --mono: 'Cascadia Code', 'JetBrains Mono', 'SFMono-Regular', Consolas, 'Liberation Mono', monospace;
  --ease: cubic-bezier(.2, .75, .25, 1);
}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; scroll-padding-top: 86px; }
body {
  position: relative;
  min-height: 100vh;
  overflow-x: hidden;
  isolation: isolate;
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-body);
  font-size: 16px;
  line-height: 1.7;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
a { color: inherit; }
button, input, select { font: inherit; }
button { -webkit-tap-highlight-color: transparent; }
img { max-width: 100%; }
::selection { background: rgba(255, 255, 255, .20); color: #fff; }
:focus-visible { outline: 2px solid #e1e6ed; outline-offset: 3px; }
::-webkit-scrollbar { width: 10px; height: 10px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, .24);
  border-radius: 99px;
  border: 2px solid transparent;
  background-clip: padding-box;
}
::-webkit-scrollbar-thumb:hover { background: rgba(255, 255, 255, .40); background-clip: padding-box; }

.skip-link {
  position: fixed; top: -80px; left: 16px; z-index: 300;
  padding: .7rem 1rem; border-radius: 12px;
  background: #eef1f4; color: #171b22; font-weight: 650; text-decoration: none;
  box-shadow: 0 10px 30px rgba(0, 0, 0, .30); transition: top .2s ease;
}
.skip-link:focus { top: 12px; }

/* ── Same-origin Blue Archive wallpaper scene ── */
.bg-scene {
  position: fixed; inset: 0; z-index: -2; overflow: hidden; pointer-events: none;
  background: #0b0e13;
}
.wallpaper-layer {
  position: absolute; inset: -3%;
  background-position: center; background-size: cover; background-repeat: no-repeat;
  opacity: 0; transform: scale(1.04);
  filter: saturate(.80) brightness(.88) contrast(.98);
  transition: opacity .95s ease;
  will-change: opacity, transform;
}
.wallpaper-layer.is-active { opacity: 1; animation: wallpaper-breathe 36s ease-in-out infinite alternate; }
@keyframes wallpaper-breathe {
  from { transform: scale(1.035) translate3d(0, 0, 0); }
  to { transform: scale(1.085) translate3d(-.6%, -.7%, 0); }
}
.scene-veil {
  position: absolute; inset: 0;
  background:
    linear-gradient(180deg, rgba(8, 10, 14, .56) 0%, rgba(8, 10, 14, .26) 32%, rgba(8, 10, 14, .42) 68%, rgba(8, 10, 14, .72) 100%),
    linear-gradient(90deg, rgba(8, 10, 14, .36) 0%, rgba(8, 10, 14, .04) 46%, rgba(8, 10, 14, .26) 100%);
}
.scene-veil::after {
  content: ''; position: absolute; inset: 0;
  box-shadow: inset 0 0 200px 44px rgba(0, 0, 0, .58);
}

/* ── Fixed top navigation ── */
.navbar {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  width: 100%; height: 60px; margin: 0;
  padding: 0 max(24px, calc((100vw - 1180px) / 2));
  display: flex; align-items: center; gap: 22px;
  border: 0; border-bottom: 1px solid rgba(255, 255, 255, .11); border-radius: 0;
  background: rgba(12, 14, 18, .89);
  box-shadow: none;
  -webkit-backdrop-filter: blur(18px) saturate(110%);
  backdrop-filter: blur(18px) saturate(110%);
}
.navbar-brand { display: flex; align-items: center; gap: 10px; flex-shrink: 0; text-decoration: none; border-radius: 6px; }
.brand-mark {
  width: 32px; height: 32px; flex-shrink: 0; overflow: hidden; border-radius: 7px;
  background: rgba(255, 255, 255, .05); box-shadow: 0 0 0 1px rgba(255, 255, 255, .13);
}
.brand-mark img { display: block; width: 100%; height: 100%; object-fit: cover; }
.brand-name { color: #f1f3f5; font-family: var(--font-body); font-size: .96rem; font-weight: 650; letter-spacing: .005em; transition: color .15s ease; }
.navbar-brand:hover .brand-name { color: #fff; }
.navbar-links { display: flex; align-items: center; gap: 1px; min-width: 0; height: 100%; margin-left: 8px; }
.navbar-link {
  position: relative; display: inline-flex; align-items: center; height: 100%; padding: 0 .72rem;
  border-radius: 0; color: var(--text-2); font-size: .82rem; font-weight: 500; white-space: nowrap; text-decoration: none;
  transition: color .15s ease;
}
.navbar-link:hover { color: #fff; background: transparent; }
.navbar-link.active { color: #fff; font-weight: 600; background: transparent; box-shadow: none; }
.navbar-link.active::after {
  content: ''; position: absolute; left: .72rem; right: .72rem; bottom: 15px; height: 1px;
  background: #eef1f4;
}
@keyframes dot-pulse { 50% { opacity: .35; } }
@keyframes spin { to { transform: rotate(360deg); } }

/* ── Page shell ── */
.container {
  width: min(1180px, calc(100% - 40px)); max-width: 1180px;
  margin: 0 auto; padding: 94px 0 56px; min-height: calc(100vh - 180px);
}
.footer {
  width: min(1180px, calc(100% - 40px)); margin: 0 auto 26px; padding: 16px 20px;
  border-top: 1px solid rgba(255, 255, 255, .12);
  color: var(--text-3); font-size: .78rem; letter-spacing: .02em; text-align: center;
}
.footer > span:not(.dot) { display: inline-block; white-space: nowrap; }
.footer .dot { color: var(--accent); margin: 0 5px; }

/* ── Home hero ── */
.hero {
  position: relative;
  display: grid; grid-template-columns: minmax(0, 1.14fr) minmax(330px, .86fr);
  align-items: center; gap: clamp(24px, 4vw, 64px);
  padding: clamp(34px, 5vw, 68px) 0 22px;
}
.hero-copy { min-width: 0; animation: rise-in .75s var(--ease) both; }
.hero .eyebrow {
  display: inline-flex; align-items: center; flex-wrap: wrap; gap: 9px;
  margin-bottom: 24px; padding: 7px 13px; border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, .15); background: rgba(17, 20, 27, .48);
  -webkit-backdrop-filter: blur(16px); backdrop-filter: blur(16px);
  color: rgba(233, 237, 242, .82); font-size: .68rem; font-weight: 600; letter-spacing: .07em;
}
.hero .eyebrow .pulse {
  width: 6px; height: 6px; border-radius: 50%; background: var(--get);
  animation: dot-pulse 1.8s ease-in-out infinite;
}
.hero .eyebrow .eyebrow-divider { width: 1px; height: 11px; background: rgba(255, 255, 255, .24); }
.hero h1 {
  color: #fff; font-family: var(--font); font-weight: 720;
  font-size: clamp(2.9rem, 5.25vw, 5rem); line-height: 1.08; letter-spacing: -.04em;
  margin-bottom: 22px; text-shadow: 0 4px 24px rgba(0, 0, 0, .34);
}
.hero h1 .grad {
  display: inline-block; white-space: nowrap; color: transparent;
  background: linear-gradient(180deg, #ffffff 0%, #cbd4dd 100%);
  -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
  padding-bottom: .06em;
}
.hero .sub {
  max-width: 590px; color: var(--text-2); font-size: clamp(1rem, 1.35vw, 1.12rem);
  line-height: 1.86; text-shadow: 0 2px 12px rgba(0, 0, 0, .30);
}
.hero-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; margin-top: 28px; }
.hero .badges { display: flex; flex-wrap: wrap; justify-content: flex-start; gap: 8px; margin-top: 22px; }
.hero-badge {
  display: inline-flex; align-items: center; gap: 6px; padding: 5px 11px; border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, .13); background: rgba(17, 20, 27, .42);
  -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px);
  color: rgba(231, 235, 240, .78); font-size: .72rem; font-weight: 500;
  transition: background .2s ease, border-color .2s ease, transform .2s var(--ease);
}
.hero-badge::before { content: ''; width: 4px; height: 4px; border-radius: 50%; background: rgba(255, 255, 255, .48); }
.hero-badge:hover { background: rgba(255, 255, 255, .10); border-color: var(--glass-line-strong); transform: translateY(-1px); }

.hero-console {
  position: relative; overflow: hidden; min-width: 0;
  border: 1px solid var(--glass-line); border-radius: 26px;
  background: rgba(18, 21, 28, .64);
  box-shadow: var(--shadow-lg);
  -webkit-backdrop-filter: blur(26px) saturate(125%); backdrop-filter: blur(26px) saturate(125%);
  animation: rise-in .75s .12s var(--ease) both;
}
.console-head {
  display: flex; align-items: center; gap: 9px; padding: 14px 18px;
  border-bottom: 1px solid rgba(255, 255, 255, .10);
  color: var(--text-3); font-size: .65rem; font-weight: 600; letter-spacing: .13em; text-transform: uppercase;
}
.console-lights { display: inline-flex; gap: 5px; margin-right: 4px; }
.console-lights i { display: block; width: 8px; height: 8px; border-radius: 50%; background: rgba(255, 255, 255, .22); }
.console-lights i:nth-child(1) { background: rgba(255, 255, 255, .34); }
.console-lights i:nth-child(2) { background: rgba(255, 255, 255, .24); }
.console-lights i:nth-child(3) { background: rgba(255, 255, 255, .16); }
.console-live { display: inline-flex; align-items: center; gap: 6px; margin-left: auto; color: rgba(223, 231, 238, .78); font-size: .61rem; letter-spacing: .08em; }
.console-live::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: var(--get); }
.console-body { position: relative; z-index: 1; padding: 22px 22px 20px; }
.console-label { margin-bottom: 7px; color: var(--text-3); font-size: .66rem; font-weight: 600; letter-spacing: .15em; text-transform: uppercase; }
.console-origin {
  display: block; margin-bottom: 16px; padding-bottom: 16px; border-bottom: 1px dashed rgba(255, 255, 255, .14);
  color: #f0f2f5; font-family: var(--mono); font-size: clamp(.86rem, 1.3vw, 1rem);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.console-request { display: flex; align-items: center; flex-wrap: wrap; gap: 9px; margin-bottom: 16px; color: #e9edf1; font-family: var(--mono); font-size: .86rem; }
.console-method { padding: 2px 7px; border-radius: 6px; background: rgba(255, 255, 255, .09); color: #dfe5ec; font-size: .65rem; font-weight: 650; letter-spacing: .05em; }
.console-path { color: #d6dce3; overflow-wrap: anywhere; }
.console-response {
  display: grid; gap: 7px; padding: 13px 14px; border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, .09); background: rgba(6, 8, 12, .36);
  color: var(--text-3); font-family: var(--mono); font-size: .73rem;
}
.console-response div { display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
.console-response b { color: rgba(235, 247, 255, .88); font-weight: 500; }
.console-response .console-ok { color: var(--get); }
.console-foot {
  display: flex; justify-content: space-between; flex-wrap: wrap; gap: 10px;
  padding: 11px 22px; border-top: 1px solid rgba(255, 255, 255, .09);
  color: var(--text-3); font-size: .68rem;
}
.console-foot code { font-size: .68rem; }

.hero-stats {
  grid-column: 1 / -1; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; margin-top: 8px;
  animation: rise-in .75s .2s var(--ease) both;
}
.hero-stat {
  display: flex; align-items: baseline; gap: 10px; padding: 18px 20px; border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, .13); background: rgba(17, 20, 27, .46);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .12);
  -webkit-backdrop-filter: blur(20px) saturate(125%); backdrop-filter: blur(20px) saturate(125%);
}
.hero-stat .num {
  font-family: var(--font); font-weight: 730; font-size: clamp(1.55rem, 2.7vw, 2.05rem);
  line-height: 1; letter-spacing: -.04em; white-space: nowrap;
  color: #f4f6f8;
}
.hero-stat .lbl { color: var(--text-3); font-size: .72rem; letter-spacing: .06em; white-space: nowrap; }

.collection-head { display: flex; align-items: flex-end; justify-content: space-between; flex-wrap: wrap; gap: 14px 24px; margin: 38px 2px 0; }
.section-kicker { display: block; margin-bottom: 6px; color: rgba(221, 227, 235, .62); font-size: .65rem; font-weight: 550; letter-spacing: .15em; text-transform: uppercase; }
.collection-head h2 { font-family: var(--font); font-weight: 690; font-size: clamp(1.5rem, 2.8vw, 2.05rem); line-height: 1.25; letter-spacing: -.025em; text-shadow: 0 3px 18px rgba(0, 0, 0, .30); }
.collection-head p { max-width: 490px; color: var(--text-2); font-size: .86rem; line-height: 1.78; }

/* ── Bento module cards ── */
.cards-grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 16px; margin-top: 20px; }
.card {
  position: relative; overflow: hidden;
  grid-column: span 4; min-height: 238px; padding: 25px;
  display: flex; flex-direction: column;
  border: 1px solid rgba(255, 255, 255, .14); border-radius: 24px;
  background: rgba(18, 21, 28, .56);
  box-shadow: var(--shadow-sm);
  -webkit-backdrop-filter: blur(22px) saturate(125%); backdrop-filter: blur(22px) saturate(125%);
  color: inherit; text-decoration: none;
  opacity: 0; animation: card-in .65s var(--ease) forwards;
  transition: transform .32s var(--ease), border-color .25s ease, background .25s ease, box-shadow .3s ease;
}
.card:nth-child(1) { animation-delay: .05s; }
.card:nth-child(2) { animation-delay: .1s; }
.card:nth-child(3) { animation-delay: .15s; }
.card:nth-child(4) { animation-delay: .2s; }
.card:nth-child(5) { animation-delay: .25s; }
.card:nth-child(6) { animation-delay: .3s; }
.card:nth-child(7) { animation-delay: .35s; }
.card:hover {
  transform: translateY(-3px); border-color: rgba(255, 255, 255, .30);
  background: rgba(21, 25, 33, .64);
  box-shadow: 0 18px 38px rgba(0, 0, 0, .28), inset 0 1px 0 rgba(255, 255, 255, .14);
}
.card--ba, .card--anime { grid-column: span 6; min-height: 264px; }
.card--music { grid-column: span 7; }
.card--weather { grid-column: span 5; }
.card-icon {
  display: grid; place-items: center; width: 54px; height: 54px; flex-shrink: 0;
  margin-bottom: 18px; border-radius: 16px; color: rgba(235, 239, 244, .88);
  border: 1px solid rgba(255, 255, 255, .15); background: rgba(255, 255, 255, .055);
  transition: background .25s ease, border-color .25s ease;
}
.card:hover .card-icon { background: rgba(255, 255, 255, .09); border-color: rgba(255, 255, 255, .24); }
.card-icon svg { width: 27px; height: 27px; }
.card h3 { margin-bottom: 7px; color: #fff; font-family: var(--font); font-size: 1.32rem; font-weight: 680; letter-spacing: -.012em; line-height: 1.35; }
.card p { max-width: 52ch; margin-bottom: 20px; color: var(--text-2); font-size: .89rem; line-height: 1.76; }
.card-meta { display: flex; align-items: center; gap: 10px; margin-top: auto; }
.card-tag {
  padding: 5px 11px; border-radius: 999px; border: 1px solid rgba(255, 255, 255, .15);
  background: rgba(255, 255, 255, .045); color: rgba(231, 235, 240, .8);
  font-size: .72rem; font-weight: 600; letter-spacing: .01em;
}
.card-arrow {
  display: grid; place-items: center; width: 36px; height: 36px; margin-left: auto;
  border-radius: 50%; border: 1px solid rgba(255, 255, 255, .17); background: rgba(255, 255, 255, .07);
  color: #fff; font-size: 1.05rem; line-height: 1; transition: all .32s var(--ease);
}
.card:hover .card-arrow { background: #eef1f4; color: #171b22; border-color: transparent; transform: translate(1px, -1px); }
@keyframes card-in {
  from { opacity: 0; transform: translateY(16px) scale(.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes rise-in {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
}

/* ── Docs: current-site ribbon & page heading ── */
.origin-strip {
  display: flex; align-items: center; flex-wrap: wrap; gap: 8px;
  width: fit-content; max-width: 100%; margin-bottom: 16px; padding: 7px 10px 7px 13px;
  border: 1px solid var(--glass-line); border-radius: 999px; background: var(--glass);
  box-shadow: var(--shadow-sm);
  -webkit-backdrop-filter: blur(20px) saturate(125%); backdrop-filter: blur(20px) saturate(125%);
  color: var(--text-2); font-size: .77rem;
}
.origin-live { width: 6px; height: 6px; flex-shrink: 0; border-radius: 50%; background: var(--get); }
.origin-strip code { padding: 0; border: 0; background: transparent; color: #edf0f4; font-size: .77rem; overflow-wrap: anywhere; }
.origin-copy {
  padding: 3px 10px; border: 0; border-radius: 999px; background: rgba(255, 255, 255, .09);
  color: #fff; font-size: .69rem; cursor: pointer; transition: background .2s ease, color .2s ease;
}
.origin-copy:hover { background: rgba(255, 255, 255, .17); }
.origin-copy.copied { color: var(--get); }

.page-header {
  position: relative; overflow: hidden; margin-bottom: 26px; padding: 26px 30px 29px;
  border: 1px solid var(--glass-line); border-radius: 28px; background: var(--glass);
  box-shadow: var(--shadow-lg);
  -webkit-backdrop-filter: blur(26px) saturate(125%); backdrop-filter: blur(26px) saturate(125%);
  animation: rise-in .6s var(--ease) both;
}
.back-link {
  display: inline-flex; align-items: center; gap: 6px; margin-bottom: 22px; padding: 7px 13px;
  border: 1px solid rgba(255, 255, 255, .14); border-radius: 999px; background: rgba(255, 255, 255, .065);
  color: var(--text-2); font-size: .8rem; text-decoration: none;
  transition: background .2s ease, border-color .2s ease, color .2s ease, transform .2s var(--ease);
}
.back-link:hover { color: #fff; background: rgba(255, 255, 255, .13); border-color: var(--glass-line-strong); transform: translateX(-2px); }
.page-header h1 {
  display: flex; align-items: center; gap: 16px; flex-wrap: wrap;
  color: #fff; font-family: var(--font); font-size: clamp(2rem, 4vw, 2.9rem);
  font-weight: 730; line-height: 1.2; letter-spacing: -.035em;
  text-shadow: 0 3px 18px rgba(0, 0, 0, .28);
}
.page-header h1 .h-icon {
  display: inline-grid; place-items: center; width: 56px; height: 56px; flex-shrink: 0;
  border: 1px solid rgba(255, 255, 255, .15); border-radius: 17px;
  background: rgba(255, 255, 255, .055);
  color: rgba(235, 239, 244, .88); font-size: 1.55rem;
}
.page-header h1 .h-icon svg { width: 29px; height: 29px; }
.page-header .subtitle { max-width: 760px; margin-top: 15px; color: var(--text-2); font-size: 1rem; line-height: 1.8; }

/* ── Docs: sections, tables, code, callouts ── */
.section { margin-bottom: 28px; }
.section-title {
  display: flex; align-items: center; gap: 10px; margin-bottom: 14px;
  color: #fff; font-family: var(--font); font-size: 1.18rem; font-weight: 680; letter-spacing: -.006em;
  text-shadow: 0 2px 14px rgba(0, 0, 0, .30);
}
.section-title::before {
  content: ''; width: 4px; height: 19px; flex-shrink: 0; border-radius: 4px;
  background: rgba(232, 237, 243, .72);
}
.table-wrap {
  overflow-x: auto; -webkit-overflow-scrolling: touch;
  border: 1px solid var(--glass-line); border-radius: 21px; background: var(--glass);
  box-shadow: var(--shadow-sm);
  -webkit-backdrop-filter: blur(22px) saturate(125%); backdrop-filter: blur(22px) saturate(125%);
}
table { width: 100%; border-collapse: collapse; font-size: .875rem; }
th {
  padding: .85rem 1rem; text-align: left; white-space: nowrap;
  background: rgba(255, 255, 255, .055); border-bottom: 1px solid rgba(255, 255, 255, .12);
  color: rgba(220, 226, 234, .72); font-size: .76rem; font-weight: 600; letter-spacing: .03em;
}
td { padding: .82rem 1rem; border-top: 1px solid rgba(255, 255, 255, .075); vertical-align: top; color: rgba(232, 236, 242, .90); line-height: 1.68; }
tbody tr:first-child td { border-top: 0; }
tbody tr:hover td { background: rgba(255, 255, 255, .035); }
.table-group td { background: rgba(255, 255, 255, .055); color: #f0f2f5; font-weight: 650; letter-spacing: .01em; }
tbody tr:hover .table-group td { background: rgba(255, 255, 255, .07); }
.badge { display: inline-block; padding: 3px 8px; border-radius: 7px; font-size: .68rem; font-weight: 760; letter-spacing: .055em; line-height: 1.45; }
.badge-get { background: rgba(143, 214, 186, .13); color: #a9dfd0; border: 1px solid rgba(143, 214, 186, .13); }
.badge-post { background: rgba(217, 189, 133, .13); color: #e0cda1; border: 1px solid rgba(217, 189, 133, .13); }
code {
  padding: .12em .40em; border: 1px solid rgba(255, 255, 255, .10); border-radius: 6px;
  background: rgba(255, 255, 255, .075); color: #e4e9ef;
  font-family: var(--mono); font-size: .82em; overflow-wrap: anywhere;
}
.code-block {
  overflow: hidden; margin: .8rem 0; border: 1px solid rgba(255, 255, 255, .14); border-radius: 18px;
  background: rgba(9, 11, 16, .62);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .06), 0 12px 28px rgba(0, 0, 0, .14);
  -webkit-backdrop-filter: blur(18px); backdrop-filter: blur(18px);
}
.code-header {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: .5rem .75rem .5rem 1rem; border-bottom: 1px solid rgba(255, 255, 255, .085);
  background: rgba(255, 255, 255, .04);
}
.code-header span { color: var(--text-3); font-family: var(--mono); font-size: .72rem; letter-spacing: .01em; }
.copy-btn {
  padding: 3px 11px; border: 1px solid rgba(255, 255, 255, .16); border-radius: 999px;
  background: rgba(255, 255, 255, .065); color: var(--text-2); font-size: .72rem; cursor: pointer;
  white-space: nowrap; transition: all .2s ease;
}
.copy-btn:hover { color: #fff; border-color: var(--glass-line-strong); background: rgba(255, 255, 255, .13); }
.copy-btn.copied { color: var(--get); border-color: rgba(143, 214, 186, .38); }
.code-block pre {
  overflow-x: auto; padding: 1rem 1.1rem;
  color: #e7ebf0; font-family: var(--mono); font-size: .82rem; line-height: 1.72; tab-size: 2;
}
.code-block pre code { padding: 0; border: 0; background: transparent; color: inherit; font-size: inherit; }
.param-tag {
  display: inline-block; margin: .1rem; padding: 2px 7px; border: 1px solid rgba(255, 255, 255, .10); border-radius: 6px;
  background: rgba(255, 255, 255, .07); color: #dfe4ea; font-family: var(--mono); font-size: .72rem;
}
.crypto-badge {
  display: inline-block; padding: 2px 7px; border: 1px solid rgba(255, 255, 255, .10); border-radius: 6px;
  background: rgba(255, 255, 255, .065); color: #d8e0e7; font-family: var(--mono); font-size: .71rem;
}
.info-box {
  margin: 1rem 0; padding: 17px 20px; border: 1px solid var(--glass-line); border-radius: 21px;
  background: rgba(18, 21, 28, .56);
  box-shadow: var(--shadow-sm);
  -webkit-backdrop-filter: blur(22px) saturate(125%); backdrop-filter: blur(22px) saturate(125%);
}
.info-box-title { display: flex; align-items: center; gap: 7px; margin-bottom: 8px; color: #f0f2f5; font-size: .9rem; font-weight: 650; }
.info-box-title::before { content: '·'; color: rgba(255, 255, 255, .62); font-size: 1.1rem; line-height: .7; }
.info-box ul { padding: 0; list-style: none; }
.info-box li { position: relative; padding: .17rem 0 .17rem 1rem; color: var(--text-2); font-size: .85rem; line-height: 1.75; }
.info-box li::before { content: ''; position: absolute; left: 1px; top: .78em; width: 4px; height: 4px; border-radius: 50%; background: rgba(255, 255, 255, .52); }
.try-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 7px;
  padding: .68rem 1.2rem; border: 1px solid rgba(255, 255, 255, .12); border-radius: 999px;
  background: #eef1f4; color: #171b22;
  box-shadow: 0 8px 20px rgba(0, 0, 0, .18);
  font-size: .86rem; font-weight: 650; line-height: 1.35; text-decoration: none; white-space: nowrap; cursor: pointer;
  transition: transform .25s var(--ease), box-shadow .25s ease, background .25s ease, color .25s ease, border-color .25s ease;
}
.try-btn:hover { transform: translateY(-1px); background: #fff; box-shadow: 0 10px 24px rgba(0, 0, 0, .22); }
.try-btn:active { transform: translateY(0); }
.try-btn.ghost {
  border-color: rgba(255, 255, 255, .17); background: rgba(255, 255, 255, .075);
  color: #f1f3f5; box-shadow: inset 0 1px 0 rgba(255, 255, 255, .10);
  -webkit-backdrop-filter: blur(18px) saturate(125%); backdrop-filter: blur(18px) saturate(125%);
}
.try-btn.ghost:hover { background: rgba(255, 255, 255, .13); border-color: var(--glass-line-strong); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .14); }
.try-btn.copied { color: #1d382f; background: #c2e3d7; box-shadow: none; }

.feature-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 12px; margin: 1rem 0; }
.feature-item {
  padding: 17px 18px; border: 1px solid rgba(255, 255, 255, .15); border-radius: 19px;
  background: var(--glass-soft); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .09);
  -webkit-backdrop-filter: blur(20px) saturate(125%); backdrop-filter: blur(20px) saturate(125%);
  color: var(--text-2); font-size: .85rem; line-height: 1.75; transition: transform .25s var(--ease), border-color .25s ease, background .25s ease;
}
.feature-item:hover { transform: translateY(-3px); border-color: var(--glass-line-strong); background: rgba(255, 255, 255, .09); }
.feature-item strong { display: block; margin-bottom: 5px; color: #f0f2f5; font-size: .91rem; font-weight: 650; }

/* ── Docs: live preview panels ── */
.preview-panel {
  position: relative; overflow: hidden; margin-top: 26px;
  border: 1px solid rgba(255, 255, 255, .17); border-radius: 26px;
  background: rgba(17, 20, 27, .64);
  box-shadow: var(--shadow-lg);
  -webkit-backdrop-filter: blur(26px) saturate(125%); backdrop-filter: blur(26px) saturate(125%);
}
.preview-header {
  position: relative; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 11px;
  padding: 14px 18px; border-bottom: 1px solid rgba(255, 255, 255, .10); background: rgba(255, 255, 255, .04);
}
.preview-header h3 { display: flex; align-items: center; gap: 8px; color: #fff; font-family: var(--font); font-size: .95rem; font-weight: 660; }
.preview-header h3 .live { width: 6px; height: 6px; border-radius: 50%; background: var(--get); animation: dot-pulse 1.8s ease-in-out infinite; }
.preview-controls { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; }
.preview-input, .preview-select {
  min-width: 150px; height: 40px; padding: .5rem .9rem;
  border: 1px solid rgba(255, 255, 255, .16); border-radius: 12px;
  background: rgba(7, 9, 13, .52); color: #f2f4f6; font-family: var(--font-body); font-size: .84rem;
  box-shadow: inset 0 1px 4px rgba(0, 0, 0, .16);
  transition: border-color .2s ease, box-shadow .2s ease, background .2s ease;
}
.preview-input::placeholder, .search-input::placeholder { color: rgba(209, 216, 225, .44); }
.preview-input:focus, .preview-select:focus, .search-input:focus {
  outline: none; border-color: rgba(232, 237, 243, .56); background: rgba(9, 11, 16, .68);
  box-shadow: 0 0 0 3px rgba(255, 255, 255, .07);
}
.preview-select { cursor: pointer; }
.preview-select option { background: #171b22; color: #f2f4f6; }
.preview-btn {
  height: 40px; padding: .5rem 1.05rem; border: 1px solid rgba(255, 255, 255, .12); border-radius: 12px;
  background: #eef1f4; color: #171b22;
  box-shadow: 0 6px 16px rgba(0, 0, 0, .16);
  font-size: .84rem; font-weight: 650; white-space: nowrap; cursor: pointer;
  transition: transform .2s var(--ease), box-shadow .2s ease, opacity .2s ease, filter .2s ease;
}
.preview-btn:hover { transform: translateY(-1px); filter: brightness(1.03); box-shadow: 0 8px 20px rgba(0, 0, 0, .20); }
.preview-btn:disabled { opacity: .52; cursor: wait; transform: none; box-shadow: none; }
.preview-body { position: relative; display: flex; align-items: center; justify-content: center; min-height: 100px; padding: 22px; }
#pvBody { min-height: 536px; }
.preview-empty { color: var(--text-3); font-size: .9rem; text-align: center; }
.preview-loading { display: flex; align-items: center; gap: 10px; color: var(--text-2); font-size: .89rem; }
.preview-spinner { width: 22px; height: 22px; border: 2px solid rgba(255, 255, 255, .16); border-top-color: #eef1f4; border-radius: 50%; animation: spin .8s linear infinite; }
.preview-result { width: 100%; animation: rise-in .4s var(--ease) both; }
.preview-error {
  max-width: 620px; padding: 13px 17px; border: 1px solid rgba(230, 160, 160, .22); border-radius: 14px;
  background: rgba(230, 160, 160, .08); color: #eed3d3; font-size: .88rem; text-align: center;
}
.preview-image-frame {
  position: relative; display: flex; align-items: center; justify-content: center;
  width: 100%; max-width: 760px; height: 460px; margin: 0 auto; overflow: hidden;
  border: 1px solid rgba(255, 255, 255, .17); border-radius: 20px;
  background: rgba(8, 10, 14, .56);
  box-shadow: 0 20px 48px rgba(0, 0, 0, .36), inset 0 1px 0 rgba(255, 255, 255, .06);
  transition: max-width .25s var(--ease);
}
.preview-image-frame.is-portrait { max-width: 348px; height: 460px; }
.preview-image-frame.is-landscape { max-width: 760px; height: 460px; }
.preview-image-frame::after {
  content: '正在载入预览…'; position: absolute; inset: 0; z-index: 0;
  display: flex; align-items: center; justify-content: center;
  color: var(--text-3); font-size: .86rem; letter-spacing: .04em;
}
.preview-image {
  position: relative; z-index: 1; display: block; width: 100%; height: 100%; max-width: 100%;
  object-fit: contain; background: transparent;
}
.preview-image-info { margin-top: 13px; color: var(--text-2); font-size: .83rem; line-height: 1.75; text-align: center; }
.preview-image-info .cap { color: #fff; font-weight: 620; }
.preview-quote { position: relative; max-width: 720px; margin: 0 auto; padding: 1.8rem 1.2rem 1.4rem; text-align: center; }
.preview-quote .qmark {
  display: block; margin-bottom: .5rem; color: rgba(255, 255, 255, .48);
  font-family: Georgia, 'Times New Roman', serif; font-size: 4.7rem; line-height: .6;
}
.preview-quote-text { color: #fff; font-family: var(--font); font-size: clamp(1.15rem, 2.3vw, 1.52rem); font-weight: 520; line-height: 1.95; letter-spacing: .015em; }
.preview-quote-from { margin-top: 15px; color: var(--text-2); font-size: .9rem; }
.preview-quote-category {
  display: inline-block; margin-left: 8px; padding: 2px 9px; border: 1px solid rgba(255, 255, 255, .13); border-radius: 999px;
  background: rgba(255, 255, 255, .06); color: #dfe4e9; font-size: .69rem; vertical-align: middle;
}

.preview-hot-list { width: 100%; padding: 0; list-style: none; }
.preview-hot-item {
  display: flex; align-items: center; gap: 12px; padding: .66rem .55rem;
  border-bottom: 1px solid rgba(255, 255, 255, .075); border-radius: 10px; font-size: .88rem;
  transition: background .2s ease;
}
.preview-hot-item:last-child { border-bottom: none; }
.preview-hot-item:hover { background: rgba(255, 255, 255, .045); }
.preview-hot-rank {
  display: grid; place-items: center; width: 28px; height: 28px; flex-shrink: 0; border-radius: 9px;
  font-family: var(--mono); font-size: .77rem; font-weight: 760;
}
.preview-hot-rank.top1 { background: #eceff2; color: #171b22; font-weight: 750; }
.preview-hot-rank.top2 { background: rgba(255, 255, 255, .24); color: #fff; }
.preview-hot-rank.top3 { background: rgba(255, 255, 255, .15); color: #f0f2f4; }
.preview-hot-rank.normal { background: rgba(255, 255, 255, .06); color: rgba(230, 235, 240, .72); }
.preview-hot-title { flex: 1; min-width: 0; color: #edf0f4; overflow-wrap: anywhere; }
.preview-hot-count { color: var(--text-3); font-family: var(--mono); font-size: .74rem; white-space: nowrap; }
.preview-hot-src {
  flex-shrink: 0; padding: 2px 7px; border: 1px solid rgba(255, 255, 255, .11); border-radius: 7px;
  background: rgba(255, 255, 255, .055); color: #dce2e8; font-size: .68rem; white-space: nowrap;
}

.preview-weather { display: flex; flex-direction: column; gap: 18px; }
.preview-weather-main { display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 22px; }
.preview-weather-icon { font-size: 4.1rem; line-height: 1; filter: drop-shadow(0 6px 12px rgba(0, 0, 0, .22)); }
.preview-weather-temp { color: #fff; font-family: var(--font); font-size: clamp(3rem, 6vw, 4.1rem); font-weight: 750; line-height: 1; letter-spacing: -.045em; }
.preview-weather-desc { margin-top: 6px; color: var(--text-2); font-size: 1rem; }
.preview-weather-loc { margin-top: 2px; color: var(--text-2); font-size: .8rem; }
.preview-weather-detail {
  display: flex; justify-content: center; flex-wrap: wrap; gap: 12px 30px;
  padding-top: 17px; border-top: 1px solid rgba(255, 255, 255, .1);
}
.preview-weather-meta { min-width: 64px; text-align: center; }
.preview-weather-meta .val { color: #fff; font-family: var(--font); font-size: 1.12rem; font-weight: 680; }
.preview-weather-meta .lbl { margin-top: 3px; color: var(--text-3); font-size: .71rem; }
.preview-hourly { display: flex; gap: 8px; overflow-x: auto; padding: .35rem .15rem .55rem; }
.preview-hour {
  flex: 0 0 auto; min-width: 60px; padding: .55rem .65rem; text-align: center;
  border: 1px solid rgba(255, 255, 255, .12); border-radius: 13px; background: rgba(255, 255, 255, .045);
}
.preview-hour .h-time { color: var(--text-3); font-family: var(--mono); font-size: .67rem; }
.preview-hour .h-ic { margin: .25rem 0; font-size: 1.05rem; }
.preview-hour .h-temp { color: #fff; font-size: .81rem; font-weight: 680; }

/* Music preview */
.preview-music-list { display: flex; flex-direction: column; gap: 7px; width: 100%; padding: 0; list-style: none; }
.preview-music-item {
  display: flex; align-items: center; gap: 11px; padding: .62rem .7rem;
  border: 1px solid rgba(255, 255, 255, .10); border-radius: 14px; background: rgba(255, 255, 255, .035);
  font-size: .86rem; cursor: pointer; transition: border-color .2s ease, background .2s ease, transform .2s var(--ease);
}
.preview-music-item:hover { border-color: rgba(255, 255, 255, .26); background: rgba(255, 255, 255, .075); transform: translateX(2px); }
.preview-music-item.active { border-color: rgba(255, 255, 255, .38); background: rgba(255, 255, 255, .075); }
.preview-music-cover {
  width: 42px; height: 42px; flex-shrink: 0; object-fit: cover; border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, .14);
  background: rgba(255, 255, 255, .06);
}
.preview-music-idx { width: 20px; flex-shrink: 0; color: var(--text-3); font-family: var(--mono); font-size: .76rem; text-align: right; }
.preview-music-name { flex: 1; min-width: 0; color: #fff; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.preview-music-artist, .preview-music-album { max-width: 170px; color: var(--text-2); font-size: .78rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.preview-music-album { max-width: 130px; color: var(--text-3); }
.preview-music-play {
  display: grid; place-items: center; width: 31px; height: 31px; flex-shrink: 0;
  border: 1px solid rgba(255, 255, 255, .24); border-radius: 50%; background: rgba(255, 255, 255, .055);
  color: #eef1f4; font-size: .76rem; cursor: pointer; transition: all .2s ease;
}
.preview-music-play:hover { border-color: transparent; background: #eef1f4; color: #171b22; }
.preview-music-tag { flex-shrink: 0; padding: 2px 6px; border-radius: 6px; background: rgba(255, 255, 255, .08); color: #dfe4e9; font-size: .66rem; }
.preview-music-tag.unblock { background: rgba(143, 214, 186, .12); color: #b4dfd1; }
.mp-wrap { display: flex; flex-direction: column; gap: 16px; width: 100%; padding: 20px; }
.mp-top { display: flex; flex-wrap: wrap; gap: 14px; }
.mp-card {
  flex: 1 1 330px; min-width: 0; display: flex; gap: 16px; padding: 17px;
  border: 1px solid rgba(255, 255, 255, .14); border-radius: 20px;
  background: rgba(255, 255, 255, .045); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .08);
}
.mp-cover {
  width: 104px; height: 104px; flex-shrink: 0; object-fit: cover; border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, .16);
  background: rgba(255, 255, 255, .06);
  box-shadow: 0 14px 28px rgba(1, 7, 24, .25);
}
.mp-cover.spinning { animation: mpSpin 16s linear infinite; }
@keyframes mpSpin { to { transform: rotate(360deg); } }
.mp-meta { flex: 1; min-width: 0; display: flex; flex-direction: column; justify-content: center; gap: 5px; }
.mp-title { color: #fff; font-family: var(--font); font-size: 1.03rem; font-weight: 680; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.mp-artist { color: var(--text-2); font-size: .83rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.mp-badges { display: flex; flex-wrap: wrap; gap: 5px; min-height: 0; }
.mp-badge { padding: 1px 7px; border-radius: 6px; background: rgba(255, 255, 255, .075); color: #dfe5eb; font-size: .66rem; }
.mp-badge.src { background: rgba(143, 214, 186, .12); color: #b4dfd1; }
.mp-controls { display: flex; align-items: center; flex-wrap: wrap; gap: 7px; margin-top: 3px; }
.mp-btn {
  display: grid; place-items: center; width: 35px; height: 35px; flex-shrink: 0;
  border: 1px solid rgba(255, 255, 255, .19); border-radius: 50%; background: rgba(255, 255, 255, .07);
  color: #e7ebef; font-size: .86rem; cursor: pointer; text-decoration: none; transition: all .2s ease;
}
.mp-btn:hover { background: #eef1f4; color: #171b22; border-color: transparent; transform: translateY(-1px); }
.mp-btn.play { width: 44px; height: 44px; border-color: rgba(255, 255, 255, .22); background: #eef1f4; color: #171b22; font-size: 1.02rem; }
.mp-progress { flex: 1; display: flex; align-items: center; gap: 5px; min-width: 150px; }
.mp-time { min-width: 33px; color: var(--text-3); font-family: var(--mono); font-size: .69rem; text-align: center; }
input[type="range"].mp-range {
  -webkit-appearance: none; appearance: none; flex: 1; height: 4px; border-radius: 999px;
  background: rgba(255, 255, 255, .18); outline: none; cursor: pointer;
}
input[type="range"].mp-range::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 12px; height: 12px; border: 0; border-radius: 50%; background: #e9edf1; cursor: pointer; }
input[type="range"].mp-range::-moz-range-thumb { width: 12px; height: 12px; border: 0; border-radius: 50%; background: #e9f6ff; cursor: pointer; }
.mp-vol { width: 68px; flex: 0 0 auto; }
.mp-lyric {
  position: relative; display: flex; flex: 1 1 230px; flex-direction: column; gap: 6px;
  min-width: 0; max-height: 236px; overflow-y: auto; padding: 14px 15px;
  border: 1px solid rgba(255, 255, 255, .13); border-radius: 20px; background: rgba(4, 12, 30, .30);
  scroll-behavior: smooth; scrollbar-width: thin;
}
.mp-lyric-line { padding: 2px 0; color: var(--text-3); font-size: .86rem; line-height: 1.6; text-align: center; transition: color .25s ease, transform .25s ease, font-weight .25s ease; }
.mp-lyric-line.active { color: #e5f6ff; font-weight: 680; transform: scale(1.035); }
.mp-lyric-empty { margin: auto; color: var(--text-3); font-size: .84rem; text-align: center; }
.mp-list { width: 100%; }

.preview-json {
  max-height: 400px; overflow: auto; padding: 1rem; border: 1px solid rgba(255, 255, 255, .12); border-radius: 14px;
  background: rgba(8, 10, 14, .56); color: #e4e9ee; font-family: var(--mono); font-size: .78rem;
  white-space: pre-wrap; word-break: break-all;
}
.search-input {
  width: 100%; margin-bottom: 11px; padding: .68rem 1rem;
  border: 1px solid rgba(255, 255, 255, .15); border-radius: 14px; background: rgba(7, 9, 13, .52);
  color: #f2f4f6; font-size: .89rem;
  box-shadow: inset 0 1px 4px rgba(0, 0, 0, .16); transition: border-color .2s ease, box-shadow .2s ease, background .2s ease;
}
.route-count { margin-bottom: 10px; color: var(--text-2); font-size: .83rem; }

/* ── PageLoader & seamless route transitions ── */
.sr-only {
  position: absolute !important; width: 1px !important; height: 1px !important;
  padding: 0 !important; margin: -1px !important; overflow: hidden !important;
  clip: rect(0, 0, 0, 0) !important; white-space: nowrap !important; border: 0 !important;
}
body.is-booting { overflow: hidden; }
.route-progress {
  position: fixed; inset: 0 0 auto 0; z-index: 330; height: 2px;
  opacity: 0; pointer-events: none; transition: opacity .25s ease;
}
.route-progress::before {
  content: ''; display: block; width: 0; height: 100%; border-radius: 0 999px 999px 0;
  background: #eef1f4;
}
.route-progress.is-active { opacity: 1; }
.route-progress.is-active::before { animation: route-progress-grow 1.25s cubic-bezier(.15, .75, .25, 1) forwards; }
.route-progress.is-done { opacity: 0; transition: opacity .24s ease .08s; }
.route-progress.is-done::before { width: 100%; animation: none; }
@keyframes route-progress-grow {
  0% { width: 0; }
  42% { width: 54%; }
  100% { width: 84%; }
}

.page-loader {
  position: fixed; inset: 0; z-index: 500; display: grid; place-items: center;
  overflow: hidden; padding: 24px;
  background: #0c0f14;
  opacity: 0; visibility: hidden; pointer-events: none;
  transition: opacity .64s ease, visibility 0s linear .64s;
}
.page-loader.is-visible {
  opacity: 1; visibility: visible; pointer-events: auto;
  transition: opacity .38s ease, visibility 0s;
}
.page-loader__inner { position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; text-align: center; }
.page-loader__mark {
  width: 76px; height: 76px; overflow: hidden; border-radius: 20px;
  background: rgba(255, 255, 255, .06); box-shadow: 0 0 0 1px rgba(255, 255, 255, .15), 0 14px 32px rgba(0, 0, 0, .32);
  animation: loader-breathe 2.2s ease-in-out infinite;
}
.page-loader__mark img { display: block; width: 100%; height: 100%; object-fit: cover; }
.page-loader__name {
  margin-top: 20px; color: #fff;
  font-family: var(--font); font-size: 1rem; font-weight: 650; letter-spacing: .02em;
}
.page-loader__sub { margin-top: 5px; color: var(--text-3); font-size: .61rem; font-weight: 550; letter-spacing: .14em; text-transform: uppercase; }
.page-loader__track {
  position: relative; width: min(200px, 52vw); height: 2px; margin-top: 25px;
  overflow: hidden; border-radius: 999px; background: rgba(255, 255, 255, .13);
}
.page-loader__track i {
  position: absolute; inset: 0; display: block; border-radius: inherit;
  background: #e8ecf0;
  animation: loader-bar 1.55s cubic-bezier(.4, 0, .2, 1) infinite;
}
.page-loader__hint { min-height: 1.55em; margin-top: 13px; color: var(--text-2); font-size: .76rem; letter-spacing: .02em; }
.page-loader__hint code { padding: 0; border: 0; background: transparent; color: #e3e8ed; font-size: .76rem; }
@keyframes loader-bar {
  0% { transform: translateX(-100%) scaleX(.36); }
  55% { transform: translateX(28%) scaleX(.64); }
  100% { transform: translateX(100%) scaleX(.4); }
}
@keyframes loader-breathe {
  0%, 100% { transform: translateY(0) scale(1); opacity: .84; }
  50% { transform: translateY(-3px) scale(1.015); opacity: 1; }
}

#main-content { transition: opacity .24s ease, transform .3s var(--ease); }
#main-content:focus { outline: none; }
body.is-routing #main-content { opacity: .42; transform: translateY(8px); pointer-events: none; }

/* ── Inline helpers that live in docs copy ── */
p[style*="color:var(--text-2)"] { text-shadow: 0 2px 10px rgba(0, 0, 0, .26); }
p[style*="color:var(--text-2)"] code { font-size: .9em; }

/* ── Responsive ── */
@media (max-width: 1080px) {
  html { scroll-padding-top: 124px; }
  .navbar { height: auto; flex-wrap: wrap; row-gap: 1px; padding: 9px 18px 4px; gap: 4px 14px; }
  .navbar-links {
    order: 3; flex: 1 0 100%; height: 32px; margin: 0;
    overflow-x: auto; scrollbar-width: none; -webkit-overflow-scrolling: touch;
  }
  .navbar-links::-webkit-scrollbar { display: none; }
  .navbar-link { height: 32px; padding: 0 .66rem; font-size: .8rem; }
  .navbar-link.active::after { left: .66rem; right: .66rem; bottom: 3px; }
  .container { padding-top: 128px; }
  .hero { gap: 28px; }
}
@media (max-width: 920px) {
  .hero { grid-template-columns: 1fr; padding-top: 42px; gap: 28px; }
  .hero h1 { font-size: clamp(3rem, 10.5vw, 5rem); }
  .hero .sub { max-width: 650px; }
  .hero-console { max-width: 720px; }
  .hero-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); margin-top: 2px; }
  .cards-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .card, .card--ba, .card--anime, .card--music, .card--weather { grid-column: auto; min-height: 232px; }
  .card--ba, .card--anime { min-height: 250px; }
  .mp-wrap { padding: 16px; }
}
@media (max-width: 680px) {
  html { scroll-padding-top: 112px; }
  .navbar { padding: 8px 12px 3px; column-gap: 8px; }
  .brand-mark { width: 30px; height: 30px; border-radius: 6px; }
  .brand-name { font-size: .92rem; }
  .navbar-brand { gap: 8px; }
  .navbar-links { height: 33px; }
  .navbar-link { height: 33px; padding: 0 .62rem; font-size: .79rem; }
  .navbar-link.active::after { left: .62rem; right: .62rem; bottom: 3px; }
  .container { width: calc(100% - 24px); padding: 118px 0 40px; }
  .footer { width: calc(100% - 24px); margin-bottom: 18px; padding: 14px 8px; font-size: .72rem; }
  .hero { padding: 31px 0 16px; gap: 22px; }
  .hero .eyebrow { margin-bottom: 19px; font-size: .62rem; letter-spacing: .075em; padding: 6px 11px; gap: 7px; }
  .hero h1 { font-size: clamp(2.2rem, 11.2vw, 3.6rem); letter-spacing: -.04em; margin-bottom: 18px; }
  .hero .sub { font-size: .97rem; line-height: 1.82; }
  .hero-actions { gap: 9px; margin-top: 23px; }
  .hero-actions .try-btn { padding: .62rem 1rem; font-size: .82rem; }
  .hero .badges { margin-top: 18px; gap: 6px; }
  .hero-badge { padding: 4px 9px; font-size: .68rem; }
  .hero-console { border-radius: 22px; }
  .console-body { padding: 18px 17px 17px; }
  .console-foot { padding: 10px 17px; }
  .hero-stats { gap: 9px; }
  .hero-stat { flex-direction: column; align-items: flex-start; gap: 7px; padding: 14px 15px; border-radius: 17px; }
  .hero-stat .num { font-size: 1.68rem; }
  .hero-stat .lbl { font-size: .68rem; }
  .collection-head { margin-top: 31px; }
  .collection-head p { font-size: .83rem; }
  .cards-grid { grid-template-columns: 1fr; gap: 12px; margin-top: 16px; }
  .card, .card--ba, .card--anime, .card--music, .card--weather { min-height: 0; padding: 21px; border-radius: 22px; }
  .card-icon { width: 49px; height: 49px; margin-bottom: 15px; border-radius: 15px; }
  .card-icon svg { width: 24px; height: 24px; }
  .card h3 { font-size: 1.22rem; }
  .card p { font-size: .86rem; margin-bottom: 17px; }
  .origin-strip { border-radius: 17px; padding: 8px 10px 8px 12px; font-size: .72rem; gap: 6px; margin-bottom: 12px; }
  .origin-strip code { font-size: .72rem; }
  .page-header { margin-bottom: 20px; padding: 20px 18px 23px; border-radius: 23px; }
  .back-link { margin-bottom: 18px; font-size: .77rem; }
  .page-header h1 { gap: 12px; font-size: clamp(1.65rem, 7.5vw, 2.2rem); }
  .page-header h1 .h-icon { width: 46px; height: 46px; border-radius: 15px; }
  .page-header h1 .h-icon svg { width: 24px; height: 24px; }
  .page-header .subtitle { margin-top: 13px; font-size: .9rem; line-height: 1.78; }
  .section { margin-bottom: 23px; }
  .section-title { font-size: 1.06rem; margin-bottom: 11px; }
  table { font-size: .82rem; }
  th { padding: .72rem .8rem; font-size: .72rem; }
  td { padding: .7rem .8rem; }
  .code-block { border-radius: 15px; }
  .code-block pre { padding: .85rem .9rem; font-size: .76rem; }
  .code-header { padding: .45rem .6rem .45rem .85rem; }
  .info-box { padding: 15px 16px; border-radius: 18px; }
  .info-box li { font-size: .82rem; }
  .preview-panel { border-radius: 22px; margin-top: 21px; }
  .preview-header { padding: 13px 14px; align-items: flex-start; }
  .preview-controls { width: 100%; gap: 7px; }
  .preview-input, .preview-select { flex: 1 1 130px; min-width: 0; width: 100%; font-size: .82rem; }
  .preview-btn { flex: 1 1 auto; }
  .preview-body { padding: 14px; }
  #pvBody { min-height: 462px; }
  .preview-image-frame, .preview-image-frame.is-landscape { height: min(82vw, 390px); max-width: 100%; border-radius: 16px; }
  .preview-image-frame.is-portrait { max-width: 265px; height: min(117vw, 450px); }
  .preview-image-info { font-size: .78rem; margin-top: 10px; }
  .preview-quote { padding: 1.3rem .35rem 1rem; }
  .preview-hot-item { gap: 8px; padding: .58rem .25rem; font-size: .82rem; }
  .preview-hot-src { display: none; }
  .preview-weather-main { gap: 16px; }
  .preview-weather-icon { font-size: 3.4rem; }
  .preview-weather-detail { gap: 12px 20px; }
  .preview-music-artist, .preview-music-album { display: none; }
  .preview-music-item { gap: 9px; padding: .55rem .5rem; }
  .mp-wrap { padding: 12px; gap: 12px; }
  .mp-card { padding: 13px; gap: 12px; border-radius: 17px; }
  .mp-cover { width: 84px; height: 84px; border-radius: 13px; }
  .mp-lyric { flex-basis: 100%; max-height: 172px; padding: 12px; border-radius: 17px; }
  .feature-grid { grid-template-columns: 1fr; }
  .try-btn { padding: .62rem 1.05rem; font-size: .82rem; }
}
@media (max-width: 390px) {
  .container { padding-top: 114px; }
  .hero-stats { grid-template-columns: 1fr 1fr; }
  .hero-stat .num { font-size: 1.5rem; }
  .console-response div { flex-direction: column; gap: 1px; }
}

/* ── Rendering performance: keep blur on primary surfaces, flatten nested layers ── */
.origin-strip, .hero-badge, .hero .eyebrow, .try-btn.ghost, .table-wrap, .code-block,
.info-box, .feature-item, .search-input, .preview-input, .preview-select {
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
}
.origin-strip { background: rgba(15, 18, 24, .72); }
.hero-badge, .hero .eyebrow { background: rgba(15, 18, 24, .58); }
.try-btn.ghost { background: rgba(15, 18, 24, .72); }
.table-wrap { background: rgba(15, 18, 24, .79); }
.info-box { background: rgba(14, 17, 23, .83); }
.feature-item { background: rgba(15, 18, 24, .80); }
.card { -webkit-backdrop-filter: blur(16px) saturate(118%); backdrop-filter: blur(16px) saturate(118%); }
.hero-console, .page-header, .preview-panel { -webkit-backdrop-filter: blur(18px) saturate(118%); backdrop-filter: blur(18px) saturate(118%); }
.hero-stat { -webkit-backdrop-filter: blur(14px) saturate(115%); backdrop-filter: blur(14px) saturate(115%); }

/* ── Accessibility / graceful degradation ── */
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { animation-duration: .001ms !important; animation-iteration-count: 1 !important; transition-duration: .001ms !important; scroll-behavior: auto !important; }
  .card { opacity: 1; }
  .wallpaper-layer { transform: none; }
}
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .navbar, .card, .hero-console, .hero-stat, .origin-strip, .page-header, .table-wrap,
  .code-block, .info-box, .feature-item, .preview-panel, .try-btn.ghost, .hero-badge, .hero .eyebrow {
    background-color: rgba(16, 19, 26, .92);
  }
}
@media (prefers-reduced-transparency: reduce) {
  .navbar, .card, .hero-console, .hero-stat, .origin-strip, .page-header, .table-wrap,
  .code-block, .info-box, .feature-item, .preview-panel, .try-btn.ghost, .hero-badge, .hero .eyebrow {
    background-color: rgba(14, 17, 23, .96);
    -webkit-backdrop-filter: none; backdrop-filter: none;
  }
}
`

// ── Shared browser helpers (no backticks or template placeholders inside) ──
export const SHARED_JS = String.raw`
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

// 复制使用示例时：去掉请求方法前缀，把路径补成固定接口域名下的完整链接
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

// 初次进入时的 PageLoader：只做一次短暂开场，不再阻塞等待整张壁纸下载完成，壁纸随后淡入。
(function initInitialPageLoader() {
  var loader = document.getElementById('pageLoader');
  if (!loader) return;
  var bootStart = Date.now();
  var settled = false;
  function finishBoot() {
    if (settled) return;
    settled = true;
    var remaining = Math.max(0, 240 - (Date.now() - bootStart));
    setTimeout(function() {
      hidePageLoader();
      document.body.classList.add('is-ready');
    }, remaining);
  }
  var pageLoaded = new Promise(function(resolve) {
    if (document.readyState !== 'loading') resolve();
    else document.addEventListener('DOMContentLoaded', resolve, { once: true });
  });
  var safety = new Promise(function(resolve) { setTimeout(resolve, 650); });
  Promise.race([pageLoaded, safety]).then(finishBoot, finishBoot);
})();

// 蔚蓝档案随机壁纸背景：固定请求 https://api.jerrynis.com/ba/wallpaper。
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
      else buttons[i].title = '从 api.jerrynis.com 随机换一张蔚蓝档案壁纸';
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
    var seed = Date.now() + '-' + Math.floor(Math.random() * 100000);
    var url = SITE_ORIGIN + '/ba/wallpaper?orientation=auto&t=' + encodeURIComponent(seed) + '&_bg=' + encodeURIComponent(seed);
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

// 无刷新前端路由：只请求 <main> 局部数据，保留壁纸与导航；悬停站内链接时空闲预取。
(function initSeamlessRouter() {
  var currentMain = document.getElementById('main-content');
  if (!currentMain || !window.fetch || !window.history || !history.pushState) return;
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  var progress = document.getElementById('routeProgress');
  var renderedUrl = new URL(location.href);
  var seq = 0;
  var slowTimer = null;
  var routeLoaderShown = false;
  var progressTimer = null;
  var routeCache = {};
  var prefetchTimer = null;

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

  function routeKey(url) { return url.pathname + url.search; }

  // 同一路由的局部 JSON 只取一次；之后点击、前进后退都直接命中内存缓存。
  function fetchRoute(url) {
    var key = routeKey(url);
    if (routeCache[key]) return routeCache[key];
    var pending = fetch(key, {
      method: 'GET',
      headers: { 'Accept': 'application/json', 'X-Jerry-Route': '1' },
      credentials: 'same-origin',
    }).then(function(res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      var type = res.headers.get('content-type') || '';
      if (type.indexOf('application/json') === -1) throw new Error('Not a route payload');
      return res.json();
    }).then(function(data) {
      if (!data || typeof data.html !== 'string') throw new Error('Invalid route payload');
      return data;
    }).catch(function(err) {
      delete routeCache[key];
      throw err;
    });
    routeCache[key] = pending;
    return pending;
  }

  function prefetchRoute(targetUrl) {
    var url;
    try { url = new URL(targetUrl, location.href); } catch (e) { return; }
    if (url.origin !== location.origin) return;
    if (url.pathname === renderedUrl.pathname && url.search === renderedUrl.search) return;
    if (!routeCache[routeKey(url)]) fetchRoute(url).catch(function() {});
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

  function runPageScripts(scriptCode) {
    var oldScripts = document.querySelectorAll('script[data-page-script]');
    for (var i = 0; i < oldScripts.length; i++) oldScripts[i].remove();
    if (!scriptCode) return;
    var script = document.createElement('script');
    script.setAttribute('data-page-script', '');
    script.textContent = scriptCode;
    document.body.appendChild(script);
  }

  function swapContent(payload, url, title) {
    stopMediaBeforeLeave();
    currentMain.innerHTML = payload.html;
    currentMain.setAttribute('tabindex', '-1');
    document.title = title || 'Jerry API';
    markActiveNav(url.pathname);
    syncSiteOriginNodes();
    runPageScripts(payload.script || '');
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
    if (slowTimer) { clearTimeout(slowTimer); slowTimer = null; }
    setRouting(true);
    beginRouteProgress();
    slowTimer = setTimeout(function() {
      if (token !== seq) return;
      routeLoaderShown = true;
      showPageLoader('正在切换页面…');
    }, 280);

    fetchRoute(url).then(function(payload) {
      if (token !== seq) return;
      var nextTitle = (payload.title || 'Jerry API').trim();
      swapContent(payload, url, nextTitle);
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
    }).catch(function() {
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

  // 悬停/聚焦站内链接 55ms 后空闲预取局部数据，正常点击时直接命中缓存。
  document.addEventListener('mouseover', function(e) {
    var anchor = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!anchor || anchor.hasAttribute('download')) return;
    var targetAttr = anchor.getAttribute('target');
    if (targetAttr && targetAttr !== '_self') return;
    var raw = anchor.getAttribute('href');
    if (!raw || raw.charAt(0) === '#') return;
    if (prefetchTimer) clearTimeout(prefetchTimer);
    var href = anchor.href;
    prefetchTimer = setTimeout(function() { prefetchTimer = null; prefetchRoute(href); }, 55);
  });
  document.addEventListener('mouseout', function() {
    if (prefetchTimer) { clearTimeout(prefetchTimer); prefetchTimer = null; }
  });
  document.addEventListener('focusin', function(e) {
    var anchor = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!anchor || anchor.hasAttribute('download')) return;
    var targetAttr = anchor.getAttribute('target');
    if (targetAttr && targetAttr !== '_self') return;
    var raw = anchor.getAttribute('href');
    if (!raw || raw.charAt(0) === '#') return;
    prefetchRoute(anchor.href);
  });

  window.addEventListener('popstate', function() {
    navigate(location.href, { push: false, pop: true });
  });

  // 暴露一个只读调试入口，便于确认壁纸是否被路由复用。
  window.JerryRouter = { navigate: navigate, prefetch: prefetchRoute, cache: routeCache };
})();
`

function fnv1a(text: string): string {
  let hash = 2166136261
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return (hash >>> 0).toString(36)
}

// 内容变化时 URL 自动变化，让静态资源可以放心地长期强缓存。
export const ASSET_VERSION = `${fnv1a(GLASS_CSS)}-${fnv1a(SHARED_JS)}`

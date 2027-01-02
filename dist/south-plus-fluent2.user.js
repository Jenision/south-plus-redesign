// ==UserScript==
// @name         South Plus Fluent 2 — 南+ 微软 Fluent 2 重构
// @namespace    https://south-plus.net/fluent2
// @version      1.0.0
// @description  将南+ (South Plus / North Plus 等镜像站) 全面重构为 Microsoft Fluent 2 (Windows 11 Bloom Mica / WinUI 3) 视觉风格与交互体验
// @author       Jenision
// @icon         data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2032%2032%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%233CC5FF%22%2F%3E%3Cstop%20offset%3D%2252%25%22%20stop-color%3D%22%230F6CBD%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%232B3BA6%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20x%3D%222%22%20y%3D%222%22%20width%3D%2228%22%20height%3D%2228%22%20rx%3D%227.5%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20x%3D%227%22%20y%3D%227%22%20width%3D%227.5%22%20height%3D%227.5%22%20rx%3D%222.2%22%20fill%3D%22%23FFF%22%20opacity%3D%220.96%22%2F%3E%3Crect%20x%3D%2217.5%22%20y%3D%227%22%20width%3D%227.5%22%20height%3D%227.5%22%20rx%3D%222.2%22%20fill%3D%22%23FFF%22%20opacity%3D%220.72%22%2F%3E%3Crect%20x%3D%227%22%20y%3D%2217.5%22%20width%3D%227.5%22%20height%3D%227.5%22%20rx%3D%222.2%22%20fill%3D%22%23FFF%22%20opacity%3D%220.72%22%2F%3E%3Cpath%20d%3D%22M21.25%2018.2V24.3M18.2%2021.25H24.3%22%20stroke%3D%22%23FFF%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%2F%3E%3C%2Fsvg%3E
// @homepageURL  https://github.com/Jenision/south-plus-redesign
// @supportURL   https://github.com/Jenision/south-plus-redesign/issues
// @updateURL    https://raw.githubusercontent.com/Jenision/south-plus-redesign/main/dist/south-plus-fluent2.user.js
// @downloadURL  https://raw.githubusercontent.com/Jenision/south-plus-redesign/main/dist/south-plus-fluent2.user.js
// @match        *://south-plus.net/*
// @match        *://*.south-plus.net/*
// @match        *://south-plus.org/*
// @match        *://*.south-plus.org/*
// @match        *://north-plus.net/*
// @match        *://*.north-plus.net/*
// @match        *://white-plus.net/*
// @match        *://*.white-plus.net/*
// @match        *://level-plus.net/*
// @match        *://*.level-plus.net/*
// @match        *://spring-plus.net/*
// @match        *://*.spring-plus.net/*
// @match        *://summer-plus.net/*
// @match        *://*.summer-plus.net/*
// @match        *://snow-plus.net/*
// @match        *://*.snow-plus.net/*
// @match        *://soul-plus.net/*
// @match        *://*.soul-plus.net/*
// @match        *://blue-plus.net/*
// @match        *://*.blue-plus.net/*
// @match        *://east-plus.net/*
// @match        *://*.east-plus.net/*
// @match        *://imoutolove.me/*
// @match        *://*.imoutolove.me/*
// @exclude      *://*/simple/*
// @exclude      *://*/rss.php*
// @exclude      *://*/pw_ajax.php*
// @exclude      *://*/ck.php*
// @run-at       document-start
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @license      MIT
// ==/UserScript==

(() => {
  // src/themes/fluent2/styles/tokens.css
  var tokens_default = ':root{--fl-font: "Segoe UI Variable", "Segoe UI", "PingFang SC", "HarmonyOS Sans SC", "MiSans", "Microsoft YaHei UI", system-ui, sans-serif;--fl-font-mono: "Cascadia Code", ui-monospace, Consolas, monospace;--fl-ease: cubic-bezier(.1, .9, .2, 1);--fl-content-max: 1240px;--fl-post-size: 14.5px}html[data-fl-theme=light]{color-scheme:light;--fl-text: #1B1B1B;--fl-text-secondary: #5C5C5C;--fl-text-tertiary: #7A7A7A;--fl-layer: rgba(255, 255, 255, .88);--fl-layer-solid: #FFFFFF;--fl-layer-hover: rgba(255, 255, 255, .97);--fl-acrylic: rgba(249, 250, 252, .86);--fl-subtle: rgba(15, 23, 42, .038);--fl-subtle-hover: rgba(15, 23, 42, .068);--fl-stroke: rgba(0, 0, 0, .075);--fl-stroke-top: rgba(255, 255, 255, .94);--fl-stroke-strong: rgba(0, 0, 0, .16);--fl-shadow: 0 2px 6px rgba(0, 0, 0, .038), 0 8px 22px rgba(15, 23, 42, .045);--fl-flyout-shadow: 0 14px 36px rgba(0, 0, 0, .14), 0 2px 6px rgba(0, 0, 0, .06);--fl-scrim: rgba(0, 0, 0, .28);--fl-hero-mesh: linear-gradient(120deg, rgba(15, 108, 189, .075) 0%, rgba(0, 183, 195, .045) 52%, rgba(135, 100, 184, .055) 100%), rgba(255, 255, 255, .86)}html[data-fl-theme=dark]{color-scheme:dark;--fl-text: #F5F5F5;--fl-text-secondary: #B8B8C0;--fl-text-tertiary: #8A8A94;--fl-layer: rgba(36, 39, 46, .78);--fl-layer-solid: #262930;--fl-layer-hover: rgba(46, 50, 58, .9);--fl-acrylic: rgba(30, 32, 38, .86);--fl-subtle: rgba(255, 255, 255, .06);--fl-subtle-hover: rgba(255, 255, 255, .1);--fl-stroke: rgba(255, 255, 255, .09);--fl-stroke-top: rgba(255, 255, 255, .15);--fl-stroke-strong: rgba(255, 255, 255, .22);--fl-shadow: 0 2px 8px rgba(0, 0, 0, .26), 0 10px 26px rgba(0, 0, 0, .28);--fl-flyout-shadow: 0 18px 44px rgba(0, 0, 0, .52), 0 2px 8px rgba(0, 0, 0, .28);--fl-scrim: rgba(0, 0, 0, .56);--fl-hero-mesh: linear-gradient(120deg, rgba(71, 158, 245, .14) 0%, rgba(0, 183, 195, .08) 52%, rgba(168, 85, 247, .1) 100%), rgba(36, 39, 46, .82)}html[data-fl-theme=light],html[data-fl-theme=light][data-fl-accent=blue]{--fl-accent: #0F6CBD;--fl-accent-fg: #FFFFFF;--fl-tint: #EBF4FC;--fl-logo-1: #3CC5FF;--fl-logo-2: #0F6CBD;--fl-logo-3: #2B3BA6;--fl-canvas: #EDF2F8;--fl-bloom-1: rgba(15, 108, 189, .15);--fl-bloom-2: rgba(0, 183, 195, .11);--fl-bloom-3: rgba(135, 100, 184, .09)}html[data-fl-theme=dark],html[data-fl-theme=dark][data-fl-accent=blue]{--fl-accent: #479EF5;--fl-accent-fg: #07192C;--fl-tint: rgba(71, 158, 245, .18);--fl-logo-1: #62ABF5;--fl-logo-2: #479EF5;--fl-logo-3: #2886DE;--fl-canvas: #13161C;--fl-bloom-1: rgba(38, 128, 235, .22);--fl-bloom-2: rgba(0, 178, 196, .14);--fl-bloom-3: rgba(138, 92, 246, .13)}html[data-fl-theme=light][data-fl-accent=teal]{--fl-accent: #038387;--fl-accent-fg: #FFFFFF;--fl-tint: #E6F7F7;--fl-logo-1: #2DD4BF;--fl-logo-2: #038387;--fl-logo-3: #0F6CBD;--fl-canvas: #ECF4F4;--fl-bloom-1: rgba(3, 131, 135, .15);--fl-bloom-2: rgba(15, 108, 189, .1);--fl-bloom-3: rgba(16, 185, 129, .08)}html[data-fl-theme=dark][data-fl-accent=teal]{--fl-accent: #2DD4BF;--fl-accent-fg: #042224;--fl-tint: rgba(45, 212, 191, .18);--fl-logo-1: #5EEAD4;--fl-logo-2: #2DD4BF;--fl-logo-3: #14B8A6;--fl-canvas: #111819;--fl-bloom-1: rgba(20, 184, 166, .21);--fl-bloom-2: rgba(56, 189, 248, .13);--fl-bloom-3: rgba(52, 211, 153, .11)}html[data-fl-theme=light][data-fl-accent=purple]{--fl-accent: #7719AA;--fl-accent-fg: #FFFFFF;--fl-tint: #F5EBFA;--fl-logo-1: #C084FC;--fl-logo-2: #7719AA;--fl-logo-3: #4338CA;--fl-canvas: #F2EFF7;--fl-bloom-1: rgba(119, 25, 170, .13);--fl-bloom-2: rgba(99, 102, 241, .1);--fl-bloom-3: rgba(236, 72, 153, .07)}html[data-fl-theme=dark][data-fl-accent=purple]{--fl-accent: #C084FC;--fl-accent-fg: #200630;--fl-tint: rgba(192, 132, 252, .18);--fl-logo-1: #D8B4FE;--fl-logo-2: #C084FC;--fl-logo-3: #9333EA;--fl-canvas: #16131D;--fl-bloom-1: rgba(168, 85, 247, .21);--fl-bloom-2: rgba(99, 102, 241, .14);--fl-bloom-3: rgba(244, 114, 182, .1)}html[data-fl-theme=light][data-fl-accent=crimson]{--fl-accent: #C4314B;--fl-accent-fg: #FFFFFF;--fl-tint: #FCEBEF;--fl-logo-1: #FB7185;--fl-logo-2: #C4314B;--fl-logo-3: #881337;--fl-canvas: #F7EFF2;--fl-bloom-1: rgba(196, 49, 75, .13);--fl-bloom-2: rgba(245, 158, 11, .09);--fl-bloom-3: rgba(168, 85, 247, .07)}html[data-fl-theme=dark][data-fl-accent=crimson]{--fl-accent: #FB7185;--fl-accent-fg: #2A060E;--fl-tint: rgba(251, 113, 133, .18);--fl-logo-1: #FDA4AF;--fl-logo-2: #FB7185;--fl-logo-3: #E11D48;--fl-canvas: #1B1316;--fl-bloom-1: rgba(244, 63, 94, .2);--fl-bloom-2: rgba(251, 146, 60, .12);--fl-bloom-3: rgba(192, 132, 252, .1)}html[data-fl-theme=light][data-fl-accent=green]{--fl-accent: #107C10;--fl-accent-fg: #FFFFFF;--fl-tint: #EBF7EB;--fl-logo-1: #4ADE80;--fl-logo-2: #107C10;--fl-logo-3: #038387;--fl-canvas: #EEF4EF;--fl-bloom-1: rgba(16, 124, 16, .13);--fl-bloom-2: rgba(3, 131, 135, .09);--fl-bloom-3: rgba(234, 179, 8, .07)}html[data-fl-theme=dark][data-fl-accent=green]{--fl-accent: #4ADE80;--fl-accent-fg: #04210C;--fl-tint: rgba(74, 222, 128, .18);--fl-logo-1: #86EFAC;--fl-logo-2: #4ADE80;--fl-logo-3: #16A34A;--fl-canvas: #121814;--fl-bloom-1: rgba(34, 197, 94, .19);--fl-bloom-2: rgba(20, 184, 166, .13);--fl-bloom-3: rgba(250, 204, 21, .08)}html[data-fl-wide=true]{--fl-content-max: 1500px}html[data-fl-font=small]{--fl-post-size: 13.5px}html[data-fl-font=medium]{--fl-post-size: 14.5px}html[data-fl-font=large]{--fl-post-size: 16.5px}html.fl2-loading body{opacity:0!important;background:var(--fl-canvas)!important}html.fl2-ready body{opacity:1!important;margin:0!important;padding:0!important;background:var(--fl-canvas)!important;color:var(--fl-text)!important;font-family:var(--fl-font)!important;font-size:14px!important;line-height:1.55!important;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:optimizeLegibility}html.fl2-ready #wrapA,html.fl2-ready #footer,html.fl2-ready #toptool,html.fl2-ready #u-wrap,html.fl2-ready #set-wrap,html.fl2-ready #u-header,html.fl2-ready #u-footer{display:none!important}';

  // src/themes/fluent2/styles/core.css
  var core_default = '#sp-fl2-shell,#sp-fl2-shell *{box-sizing:border-box}:where(#sp-fl2-shell a){color:inherit;text-decoration:none}.fl-icon{width:18px;height:18px;display:inline-block;flex-shrink:0;vertical-align:middle}#sp-fl2-bloom{position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden;background:var(--fl-canvas)}.fl-bloom-blob{position:absolute;border-radius:50%;filter:blur(96px);animation:fl2-breathe 18s ease-in-out infinite alternate}.fl-bloom-1{width:54vw;height:54vw;top:-18vw;left:-10vw;background:var(--fl-bloom-1)}.fl-bloom-2{width:46vw;height:46vw;bottom:-16vw;right:-8vw;background:var(--fl-bloom-2);animation-delay:-6s}.fl-bloom-3{width:34vw;height:34vw;top:38vh;left:46vw;background:var(--fl-bloom-3);animation-delay:-11s}@keyframes fl2-breathe{0%{transform:scale(1) translate(0)}to{transform:scale(1.08) translate(16px,-12px)}}@media(prefers-reduced-motion:reduce){.fl-bloom-blob{animation:none}}.fl-reveal{position:relative;overflow:hidden}.fl-reveal:after{content:"";position:absolute;inset:0;pointer-events:none;opacity:0;background:radial-gradient(240px circle at var(--fl-rx, 50%) var(--fl-ry, 50%),color-mix(in srgb,var(--fl-accent) 11%,transparent),transparent 72%);transition:opacity .2s}.fl-reveal:hover:after{opacity:1}#sp-fl2-shell{position:relative;z-index:1;min-height:100vh;display:flex;flex-direction:column}.fl-titlebar{position:sticky;top:0;z-index:860;height:52px;padding:0 16px;display:flex;align-items:center;gap:10px;background:var(--fl-acrylic);backdrop-filter:blur(28px) saturate(160%);border-bottom:1px solid var(--fl-stroke)}.fl-brand{display:inline-flex;align-items:center;gap:8px;font-weight:700;font-size:14.5px;letter-spacing:-.01em;flex-shrink:0}.fl-brand-sub{font-weight:500;font-size:12.5px;color:var(--fl-text-secondary)}.fl-title-sep{width:1px;height:16px;background:var(--fl-stroke-strong);margin:0 2px;flex-shrink:0}.fl-route-label{font-size:13px;font-weight:600;color:var(--fl-text);white-space:nowrap}.fl-kbd{padding:2px 6px;border-radius:4px;font-family:var(--fl-font-mono);font-size:10.5px;font-weight:600;background:var(--fl-subtle);color:var(--fl-text-secondary);border:1px solid var(--fl-stroke);flex-shrink:0}.fl-user-chip{height:32px;padding:0 10px 0 4px;border-radius:999px;display:inline-flex;align-items:center;gap:7px;font-size:12.5px;font-weight:600;color:var(--fl-text);border:1px solid transparent;transition:background-color .12s,border-color .12s}.fl-user-chip:hover{background:var(--fl-subtle-hover);border-color:var(--fl-stroke)}.fl-user-avatar{width:24px;height:24px;border-radius:50%;object-fit:cover;border:1px solid var(--fl-stroke-strong);flex-shrink:0}.fl-sp-pill{padding:2px 7px;border-radius:4px;font-size:11px;font-weight:600;background:var(--fl-tint);color:var(--fl-accent);white-space:nowrap}.fl-icon-sm{width:16px;height:16px;display:inline-block;flex-shrink:0}.fl-tone-tile{width:34px;height:34px;border-radius:8px;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;border:1px solid transparent}.fl-tone-sm{width:26px;height:26px;border-radius:6px}.fl-tone-azure{background:#0f6cbd1f;color:#0f6cbd;border-color:#0f6cbd29}.fl-tone-teal{background:#0383871f;color:#038387;border-color:#03838729}.fl-tone-amber{background:#d9770621;color:#c26b00;border-color:#d977062e}.fl-tone-indigo{background:#4f46e51f;color:#4f46e5;border-color:#4f46e529}.fl-tone-violet{background:#9333ea1f;color:#8b2fc9;border-color:#9333ea29}.fl-tone-emerald{background:#107c101f;color:#107c10;border-color:#107c1029}html[data-fl-theme=dark] .fl-tone-azure{background:#479ef52e;color:#62abf5}html[data-fl-theme=dark] .fl-tone-teal{background:#2dd4bf2e;color:#5eead4}html[data-fl-theme=dark] .fl-tone-amber{background:#fbbf242e;color:#fcd34d}html[data-fl-theme=dark] .fl-tone-indigo{background:#818cf82e;color:#a5b4fc}html[data-fl-theme=dark] .fl-tone-violet{background:#c084fc2e;color:#d8b4fe}html[data-fl-theme=dark] .fl-tone-emerald{background:#4ade802e;color:#86efac}.fl-autosuggest-wrap{position:relative;flex:1;max-width:460px;margin:0 auto}.fl-autosuggest{height:34px;padding:0 10px 0 12px;border-radius:6px;display:flex;align-items:center;gap:8px;background:var(--fl-layer);border:1px solid var(--fl-stroke);border-bottom:1.5px solid var(--fl-stroke-strong);transition:border-color .14s,background-color .14s}.fl-autosuggest:focus-within{background:var(--fl-layer-solid);border-bottom:2px solid var(--fl-accent)}.fl-autosuggest input{flex:1;min-width:0;border:none;outline:none;background:transparent;color:var(--fl-text);font-size:13px;font-family:inherit}.fl-suggest-flyout{position:absolute;top:40px;left:0;right:0;z-index:920;background:var(--fl-acrylic);backdrop-filter:blur(32px);border:1px solid var(--fl-stroke);border-radius:8px;box-shadow:var(--fl-flyout-shadow);padding:6px;max-height:360px;overflow-y:auto;display:none}.fl-suggest-flyout.is-open{display:block}.fl-suggest-item{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 10px;border-radius:5px;font-size:13px;color:var(--fl-text)}.fl-suggest-item:hover{background:var(--fl-subtle-hover);color:var(--fl-accent)}.fl-body{flex:1;display:flex;min-width:0}.fl-nav{position:sticky;top:52px;height:calc(100vh - 52px);width:244px;flex-shrink:0;padding:10px 8px 18px;overflow-y:auto;border-right:1px solid var(--fl-stroke);background:color-mix(in srgb,var(--fl-acrylic) 76%,transparent);display:flex;flex-direction:column;gap:2px;transition:width .22s var(--fl-ease)}#sp-fl2-shell.nav-compact .fl-nav{width:54px;padding:10px 6px}#sp-fl2-shell.nav-compact .fl-nav-label,#sp-fl2-shell.nav-compact .fl-tree-wrap,#sp-fl2-shell.nav-compact .fl-nav-heading{display:none}.fl-nav-item{position:relative;display:flex;align-items:center;gap:11px;height:34px;padding:0 11px;border-radius:6px;border:none;background:transparent;color:var(--fl-text);font-size:13px;font-weight:500;cursor:pointer;text-align:left;width:100%;transition:background-color .12s}.fl-nav-item:hover{background:var(--fl-subtle-hover)}.fl-nav-item.is-active{background:var(--fl-layer);box-shadow:0 1px 2px #0000000a;font-weight:600}.fl-nav-item.is-active:before{content:"";position:absolute;left:2px;top:8px;bottom:8px;width:3px;border-radius:99px;background:var(--fl-accent)}.fl-nav-heading{font-size:11px;font-weight:600;color:var(--fl-text-tertiary);padding:10px 11px 4px}.fl-tree-group summary{list-style:none;cursor:pointer;padding:6px 11px;border-radius:6px;font-size:12.5px;font-weight:600;color:var(--fl-text-secondary);display:flex;align-items:center;justify-content:space-between}.fl-tree-group summary:hover{background:var(--fl-subtle);color:var(--fl-text)}.fl-tree-links{display:flex;flex-direction:column;padding-left:14px;gap:1px}.fl-tree-links a{padding:5px 10px;border-radius:5px;font-size:12.5px;color:var(--fl-text-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.fl-tree-links a:hover{background:var(--fl-subtle);color:var(--fl-accent)}.fl-main{flex:1;min-width:0;max-width:var(--fl-content-max);width:100%;margin:0 auto;padding:18px 24px 64px;display:flex;flex-direction:column;gap:14px}html[data-fl-density=compact] .fl-main{padding:12px 18px 52px;gap:10px}.fl-btn,.fl-icon-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;border-radius:6px;font-family:inherit;font-size:13px;font-weight:600;cursor:pointer;border:1px solid var(--fl-stroke);border-bottom-color:var(--fl-stroke-strong);background:var(--fl-layer);color:var(--fl-text);transition:background-color .12s,border-color .12s}.fl-btn{height:32px;padding:0 13px}.fl-btn:hover{background:var(--fl-layer-hover)}.fl-btn-accent{background:var(--fl-accent);color:var(--fl-accent-fg);border-color:transparent}.fl-btn-accent:hover{filter:brightness(1.07)}.fl-btn-subtle{background:transparent;border-color:transparent}.fl-btn-subtle:hover{background:var(--fl-subtle-hover)}.fl-icon-btn{width:32px;height:32px;background:transparent;border-color:transparent}.fl-icon-btn:hover{background:var(--fl-subtle-hover)}.fl-card{background:var(--fl-layer);border:1px solid var(--fl-stroke);border-top-color:var(--fl-stroke-top);border-radius:8px;padding:16px 18px;box-shadow:var(--fl-shadow)}.fl-hero{background:var(--fl-hero-mesh);border:1px solid var(--fl-stroke);border-top-color:var(--fl-stroke-top);border-radius:10px;padding:20px 24px;box-shadow:var(--fl-shadow);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px}.fl-hero-title{margin:0;font-size:21px;font-weight:700;letter-spacing:-.015em}.fl-hero-sub{margin:4px 0 0;font-size:12.5px;color:var(--fl-text-secondary)}.fl-badge{display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:4px;font-size:11.5px;font-weight:600;white-space:nowrap}.fl-badge-primary,.fl-badge-accent{background:var(--fl-tint);color:var(--fl-accent)}.fl-badge-secondary{background:#8b5cf624;color:#7c3aed}.fl-badge-danger{background:#c4314b26;color:#c4314b}.fl-badge-warn{background:#d9770626;color:#b45309}.fl-badge-neutral{background:var(--fl-subtle);color:var(--fl-text-secondary)}html[data-fl-theme=dark] .fl-badge-secondary{color:#c4b5fd}html[data-fl-theme=dark] .fl-badge-danger{color:#fda4af}html[data-fl-theme=dark] .fl-badge-warn{color:#fcd34d}.fl-pivot{position:relative;display:inline-flex;align-items:center;gap:4px;border-bottom:1px solid var(--fl-stroke)}.fl-pivot-tab{position:relative;padding:8px 14px;border:none;background:transparent;color:var(--fl-text-secondary);font-size:13px;font-weight:600;cursor:pointer}.fl-pivot-tab:hover{color:var(--fl-text)}.fl-pivot-tab.is-active{color:var(--fl-accent)}.fl-pivot-ink{position:absolute;bottom:-1px;left:0;height:2.5px;border-radius:99px;background:var(--fl-accent);transition:transform .22s var(--fl-ease),width .22s var(--fl-ease)}.fl-commandbar{position:sticky;top:58px;z-index:810;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;padding:6px 10px;border-radius:8px;background:var(--fl-acrylic);backdrop-filter:blur(26px);border:1px solid var(--fl-stroke);box-shadow:var(--fl-shadow)}.fl-expander{background:var(--fl-layer);border:1px solid var(--fl-stroke);border-radius:8px;overflow:hidden}.fl-expander-head{width:100%;padding:11px 16px;border:none;background:transparent;color:var(--fl-text);font-size:13.5px;font-weight:600;display:flex;align-items:center;justify-content:space-between;cursor:pointer}.fl-expander-head:hover{background:var(--fl-subtle)}.fl-expander-chev{transition:transform .18s;display:inline-flex}.fl-expander.is-collapsed .fl-expander-chev{transform:rotate(-90deg)}.fl-expander.is-collapsed .fl-expander-body{display:none}.fl-expander-body{padding:0 16px 14px}.fl-crumbs{display:flex;align-items:center;flex-wrap:wrap;gap:5px;font-size:12.5px;color:var(--fl-text-secondary)}.fl-crumbs a{padding:2px 7px;border-radius:4px}.fl-crumbs a:hover{background:var(--fl-subtle);color:var(--fl-accent)}.fl-crumbs .is-current{font-weight:600;color:var(--fl-text)}.fl-pagination{display:flex;align-items:center;flex-wrap:wrap;gap:4px;padding:8px 12px;border-radius:8px;background:var(--fl-layer);border:1px solid var(--fl-stroke)}.fl-page-btn{min-width:30px;height:30px;padding:0 9px;border-radius:5px;border:1px solid transparent;background:transparent;color:var(--fl-text);font-size:12.5px;font-weight:600;display:inline-flex;align-items:center;justify-content:center}.fl-page-btn:hover{background:var(--fl-subtle-hover)}.fl-page-btn.is-current{background:var(--fl-accent);color:var(--fl-accent-fg)}.fl-page-jump{margin-left:auto;display:inline-flex;align-items:center;gap:6px;font-size:12px;color:var(--fl-text-secondary)}.fl-page-jump input{width:52px;height:28px;text-align:center;border-radius:5px;border:1px solid var(--fl-stroke-strong);background:var(--fl-layer-solid);color:var(--fl-text)}.fl-scrim{position:fixed;inset:0;z-index:940;background:var(--fl-scrim);opacity:0;pointer-events:none;transition:opacity .2s}.fl-scrim.is-open{opacity:1;pointer-events:auto}.fl-settings-drawer{position:fixed;top:0;right:0;bottom:0;z-index:960;width:min(380px,92vw);background:var(--fl-acrylic);backdrop-filter:blur(34px);border-left:1px solid var(--fl-stroke);box-shadow:var(--fl-flyout-shadow);padding:20px;overflow-y:auto;display:flex;flex-direction:column;gap:14px;transform:translate(104%);transition:transform .24s var(--fl-ease)}.fl-settings-drawer.is-open{transform:translate(0)}.fl-setting-card{background:var(--fl-layer);border:1px solid var(--fl-stroke);border-radius:8px;padding:12px 14px;display:flex;flex-direction:column;gap:8px}.fl-swatch-row{display:flex;gap:9px}.fl-swatch{width:28px;height:28px;border-radius:6px;border:2px solid transparent;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;color:#fff}.fl-swatch.is-active{border-color:var(--fl-text);transform:scale(1.08)}.fl-popover{position:fixed;z-index:965;min-width:210px;border-radius:8px;padding:10px;background:var(--fl-acrylic);backdrop-filter:blur(28px);border:1px solid var(--fl-stroke);box-shadow:var(--fl-flyout-shadow);display:none}.fl-popover.is-open{display:block}.fl-menu-item{width:100%;padding:7px 10px;border-radius:5px;border:none;background:transparent;color:var(--fl-text);font-size:13px;text-align:left;display:flex;align-items:center;gap:8px;cursor:pointer}.fl-menu-item:hover{background:var(--fl-subtle-hover);color:var(--fl-accent)}.fl-toast{position:fixed;right:20px;bottom:20px;z-index:990;transform:translateY(14px);opacity:0;pointer-events:none;padding:10px 16px;border-radius:8px;background:var(--fl-acrylic);backdrop-filter:blur(24px);border:1px solid var(--fl-stroke);border-left:3px solid var(--fl-accent);box-shadow:var(--fl-flyout-shadow);font-size:13px;font-weight:600;transition:transform .2s var(--fl-ease),opacity .16s}.fl-toast.is-open{transform:translateY(0);opacity:1}.fl-lightbox{position:fixed;inset:0;z-index:985;background:#0c0e12e6;display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:20px;overflow:auto}.fl-lightbox.is-open{display:flex}.fl-lightbox img{max-width:92vw;max-height:82vh;object-fit:contain;border-radius:6px;cursor:zoom-in;margin:auto;flex-shrink:0}.fl-lightbox img.is-zoomed{max-width:none;max-height:none;cursor:zoom-out}.fl-lightbox-bar{position:sticky;bottom:0;display:flex;align-items:center;gap:8px;padding:5px 10px;border-radius:8px;background:#12141ac7;flex-shrink:0}.fl-native-host{background:var(--fl-layer);border:1px solid var(--fl-stroke);border-radius:8px;padding:16px 18px;overflow-x:auto;box-shadow:var(--fl-shadow)}.fl-native-host table{width:100%;border-collapse:collapse;background:transparent!important;color:inherit!important}.fl-native-host td,.fl-native-host th{padding:8px 10px;border-bottom:1px solid var(--fl-stroke);background:transparent!important;color:var(--fl-text)!important}.fl-native-host a{color:var(--fl-accent)!important}.fl-native-host input[type=text],.fl-native-host input[type=password],.fl-native-host textarea,.fl-native-host select{background:var(--fl-layer-solid)!important;color:var(--fl-text)!important;border:1px solid var(--fl-stroke)!important;border-bottom:1.5px solid var(--fl-stroke-strong)!important;border-radius:5px!important;padding:6px 10px!important}.fl-native-host input[type=submit],.fl-native-host button[type=submit]{background:var(--fl-accent)!important;color:var(--fl-accent-fg)!important;border:none!important;border-radius:6px!important;padding:7px 16px!important;font-weight:600!important;cursor:pointer}.fl-native-host #set-content-wrap{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(420px,100%),1fr));gap:16px}.fl-native-host .set-content-left,.fl-native-host .set-content-right{float:none!important;width:auto!important;margin:0!important}.fl-native-host th,.fl-native-host td{word-break:normal;overflow-wrap:break-word}#sp-fl2-shell .fl-crumbs a{color:var(--fl-text-secondary)}#sp-fl2-shell .fl-crumbs a.is-current,#sp-fl2-shell .fl-board-title,#sp-fl2-shell .fl-thread-title,#sp-fl2-shell .fl-wall-title,#sp-fl2-shell .fl-feed-link,#sp-fl2-shell .fl-page-btn{color:var(--fl-text)}#sp-fl2-shell a.fl-btn-accent{color:var(--fl-accent-fg)!important}@media(max-width:880px){.fl-nav{position:fixed;top:52px;left:0;bottom:0;z-index:960;width:min(268px,84vw)!important;height:calc(100vh - 52px);background:var(--fl-acrylic);backdrop-filter:blur(32px);box-shadow:var(--fl-flyout-shadow);transform:translate(-105%);transition:transform .24s var(--fl-ease)}#sp-fl2-shell.nav-mobile-open .fl-nav{transform:translate(0)}#sp-fl2-shell.nav-compact .fl-nav-label,#sp-fl2-shell.nav-compact .fl-tree-wrap,#sp-fl2-shell.nav-compact .fl-nav-heading{display:revert}.fl-main{padding:12px 12px 48px}}';

  // src/themes/fluent2/styles/pages.css
  var pages_default = '.fl-kpi-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:10px}@media(max-width:1120px){.fl-kpi-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(max-width:640px){.fl-kpi-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}.fl-kpi-card{background:var(--fl-layer);border:1px solid var(--fl-stroke);border-top-color:var(--fl-stroke-top);border-radius:8px;padding:12px 14px;box-shadow:var(--fl-shadow);display:flex;align-items:center;gap:11px;min-width:0;transition:background-color .14s,border-color .14s}.fl-kpi-card:hover{background:var(--fl-layer-hover);border-color:color-mix(in srgb,var(--fl-accent) 32%,var(--fl-stroke))}.fl-kpi-body{min-width:0;display:flex;flex-direction:column;gap:2px}.fl-kpi-label{font-size:11.5px;color:var(--fl-text-secondary);font-weight:500;white-space:nowrap}.fl-kpi-val{font-size:16.5px;font-weight:700;color:var(--fl-text);font-variant-numeric:tabular-nums;letter-spacing:-.02em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.fl-infobar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:10px 14px;border-radius:8px;background:var(--fl-layer);border:1px solid var(--fl-stroke);border-left:3px solid var(--fl-accent);box-shadow:var(--fl-shadow);font-size:13px;color:var(--fl-text-secondary)}.fl-infobar strong{color:var(--fl-text);font-weight:600}.fl-infobar a{color:var(--fl-accent);font-weight:500}.fl-infobar a:hover{text-decoration:underline}.fl-feeds-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-top:12px}.fl-feeds-grid:has(>:only-child){grid-template-columns:1fr}@media(max-width:1140px){.fl-feeds-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:680px){.fl-feeds-grid{grid-template-columns:1fr}}.fl-feed-col{background:var(--fl-subtle);border:1px solid var(--fl-stroke);border-radius:6px;padding:12px 13px;display:flex;flex-direction:column;gap:4px}.fl-feed-head{display:flex;justify-content:space-between;align-items:center;font-weight:600;font-size:13px;color:var(--fl-text);padding:0 3px 6px}.fl-feed-more-btn{border:none;background:transparent;color:var(--fl-text-secondary);font-family:inherit;font-size:12px;font-weight:500;cursor:pointer;padding:2px 6px;border-radius:4px}.fl-feed-more-btn:hover{background:var(--fl-subtle-hover);color:var(--fl-accent)}.fl-feed-link{display:flex;align-items:center;gap:8px;padding:5px 6px;border-radius:4px;font-size:12.5px;transition:background-color .12s,color .12s}.fl-feed-link:hover{background:var(--fl-layer-hover);color:var(--fl-accent)}.fl-feed-rank{width:20px;height:20px;border-radius:4px;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;background:var(--fl-tint);color:var(--fl-accent);font-size:11px;font-weight:600;font-variant-numeric:tabular-nums}.fl-feed-link-text{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.fl-board-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:10px}.fl-board-card{background:var(--fl-layer);border:1px solid var(--fl-stroke);border-top-color:var(--fl-stroke-top);border-radius:8px;padding:14px 16px;display:flex;flex-direction:column;gap:9px;transition:background-color .14s,border-color .14s}.fl-board-card:hover{background:var(--fl-layer-hover);border-color:color-mix(in srgb,var(--fl-accent) 42%,var(--fl-stroke))}.fl-board-tile{width:36px;height:36px;border-radius:6px;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;background:var(--fl-subtle);color:var(--fl-text-secondary)}.fl-board-tile.has-new{background:var(--fl-tint);color:var(--fl-accent)}.fl-board-title{font-size:14.5px;font-weight:700;display:block}.fl-board-title:hover{color:var(--fl-accent)}.fl-board-desc{font-size:12px;color:var(--fl-text-secondary);margin-top:2px}.fl-sub-wrap{display:flex;flex-wrap:wrap;gap:5px}.fl-sub-chip{padding:2px 8px;border-radius:4px;font-size:11.5px;font-weight:600;background:var(--fl-subtle);color:var(--fl-text-secondary);border:1px solid var(--fl-stroke)}.fl-sub-chip:hover{background:var(--fl-tint);color:var(--fl-accent);border-color:transparent}.fl-board-foot{margin-top:auto;padding-top:8px;border-top:1px solid var(--fl-stroke);display:flex;justify-content:space-between;gap:8px;font-size:12px;color:var(--fl-text-secondary)}.fl-board-last{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:right}.fl-board-last a{color:var(--fl-accent);font-weight:600}.fl-toolbar-row{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px}.fl-select{height:30px;padding:0 10px;border-radius:5px;border:1px solid var(--fl-stroke);border-bottom-color:var(--fl-stroke-strong);background:var(--fl-layer);color:var(--fl-text);font-size:12.5px}.fl-list-box{background:var(--fl-layer);border:1px solid var(--fl-stroke);border-radius:8px;overflow:hidden;box-shadow:var(--fl-shadow)}.fl-thread-row{display:flex;align-items:center;gap:12px;padding:11px 15px;border-bottom:1px solid var(--fl-stroke);transition:background-color .12s}.fl-thread-row:last-child{border-bottom:none}.fl-thread-row:hover{background:var(--fl-layer-hover)}html[data-fl-density=compact] .fl-thread-row{padding:8px 13px}.fl-thread-status{width:32px;height:32px;border-radius:6px;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;background:var(--fl-subtle);color:var(--fl-text-secondary)}.fl-thread-status.is-hot,.fl-thread-status.is-digest{background:var(--fl-tint);color:var(--fl-accent)}.fl-thread-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}.fl-thread-title-line{display:flex;align-items:center;flex-wrap:wrap;gap:5px}.fl-thread-title{font-size:14px;font-weight:600;line-height:1.4}.fl-thread-title:hover{color:var(--fl-accent)}.fl-thread-meta{display:flex;flex-wrap:wrap;gap:8px;font-size:12px;color:var(--fl-text-secondary)}.fl-thread-stats{display:flex;gap:6px;flex-shrink:0}.fl-wall-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}.fl-wall-card{background:var(--fl-layer);border:1px solid var(--fl-stroke);border-radius:8px;overflow:hidden;display:flex;flex-direction:column;box-shadow:var(--fl-shadow)}.fl-wall-media{position:relative;aspect-ratio:4/3;background:var(--fl-subtle);overflow:hidden}.fl-wall-media img{width:100%;height:100%;object-fit:cover;display:block}.fl-wall-grid.is-contain .fl-wall-media img{object-fit:contain}.fl-wall-overlay{position:absolute;top:7px;right:7px;display:flex;gap:5px;opacity:0;transition:opacity .14s}.fl-wall-card:hover .fl-wall-overlay{opacity:1}.fl-wall-float{width:30px;height:30px;border-radius:6px;border:none;background:#12141ac7;color:#fff;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}.fl-wall-body{padding:11px 13px;display:flex;flex-direction:column;gap:6px;flex:1}.fl-wall-title{font-size:13px;font-weight:600;line-height:1.42;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.fl-wall-foot{margin-top:auto;display:flex;justify-content:space-between;font-size:11.5px;color:var(--fl-text-secondary)}.fl-post-list{display:flex;flex-direction:column;gap:12px}.fl-post-card{background:var(--fl-layer);border:1px solid var(--fl-stroke);border-radius:8px;overflow:hidden;box-shadow:var(--fl-shadow)}.fl-post-card.is-op{border-left:3px solid var(--fl-accent)}.fl-post-head{padding:12px 16px;border-bottom:1px solid var(--fl-stroke);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}.fl-avatar-btn{width:40px;height:40px;padding:0;border-radius:50%;overflow:hidden;border:1px solid var(--fl-stroke-strong);background:var(--fl-subtle);cursor:pointer;flex-shrink:0}.fl-avatar-btn img{width:100%;height:100%;object-fit:cover;display:block}.fl-post-body{padding:16px 20px;font-size:var(--fl-post-size);line-height:1.75;word-break:break-word;overflow-wrap:anywhere}.fl-post-body a{color:var(--fl-accent)!important;text-decoration:underline}.fl-post-body img:not([src*="smile/"]){max-width:100%;height:auto;border-radius:6px;cursor:zoom-in;margin:5px 0}.fl-post-body blockquote,.fl-post-body .blockquote,.fl-post-body .quote{margin:10px 0;padding:10px 14px;border-radius:6px;background:var(--fl-subtle);border-left:3px solid var(--fl-accent);color:var(--fl-text-secondary)}.fl-buy-card{margin:12px 0;padding:14px 18px;border-radius:8px;background:var(--fl-tint);border:1px solid color-mix(in srgb,var(--fl-accent) 30%,transparent);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px}.fl-buy-card.is-unlocked{background:#107c101f;border-color:#107c104d}.fl-reply-banner{margin:10px 20px 0;padding:6px 11px;border-radius:6px;background:var(--fl-tint);color:var(--fl-accent);border:1px solid color-mix(in srgb,var(--fl-accent) 22%,transparent);display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:600;text-align:left;max-width:calc(100% - 40px)}button.fl-reply-banner{cursor:pointer;transition:filter .12s}button.fl-reply-banner:hover{filter:brightness(.95)}.fl-qreply-target{display:none;align-items:center;justify-content:space-between;gap:10px;padding:7px 11px;margin-bottom:10px;border-radius:6px;background:var(--fl-tint);color:var(--fl-accent);font-size:12.5px;font-weight:600}.fl-qreply-target.is-visible{display:flex}.fl-post-foot{padding:8px 16px;border-top:1px solid var(--fl-stroke);display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px}.fl-u-grid{display:grid;grid-template-columns:minmax(0,2fr) minmax(250px,1fr);gap:14px;align-items:start}.fl-settings-grid{display:grid;grid-template-columns:210px minmax(0,1fr);gap:14px;align-items:start}.fl-settings-nav{background:var(--fl-layer);border:1px solid var(--fl-stroke);border-radius:8px;padding:6px;display:flex;flex-direction:column;gap:2px}.fl-settings-nav a{position:relative;padding:8px 12px;border-radius:5px;font-size:13px;font-weight:500;color:var(--fl-text-secondary)}.fl-settings-nav a:hover{background:var(--fl-subtle);color:var(--fl-text)}.fl-settings-nav a.is-active{background:var(--fl-subtle-hover);color:var(--fl-accent);font-weight:600}.fl-settings-nav a.is-active:before{content:"";position:absolute;left:2px;top:7px;bottom:7px;width:3px;border-radius:99px;background:var(--fl-accent)}.fl-task-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:12px}.fl-task-card{background:var(--fl-layer);border:1px solid var(--fl-stroke);border-radius:8px;padding:14px 16px;display:flex;flex-direction:column;gap:10px;box-shadow:var(--fl-shadow)}.fl-auth-card{max-width:520px;width:100%;margin:28px auto;border-radius:10px;padding:24px 26px;display:flex;flex-direction:column;gap:14px}.fl-status-screen{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;position:relative;z-index:2}.fl-status-card{max-width:440px;width:100%;text-align:center;border-radius:10px;padding:28px 26px;display:flex;flex-direction:column;align-items:center;gap:12px}@media(max-width:860px){.fl-u-grid,.fl-settings-grid{grid-template-columns:1fr}}';

  // src/shared/dom.js
  var qs = (sel, root = document) => root ? root.querySelector(sel) : null;
  var qsa = (sel, root = document) => root ? Array.from(root.querySelectorAll(sel)) : [];
  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === "className") node.className = v;
      else if (k === "text") node.textContent = v;
      else if (k === "html") node.innerHTML = v;
      else if (k === "dataset" && typeof v === "object") Object.assign(node.dataset, v);
      else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2).toLowerCase(), v);
      else if (v === true) node.setAttribute(k, "");
      else node.setAttribute(k, String(v));
    }
    const list = Array.isArray(children) ? children : [children];
    for (const ch of list) {
      if (ch == null || ch === false) continue;
      node.appendChild(typeof ch === "string" ? document.createTextNode(ch) : ch);
    }
    return node;
  }
  function escapeHtml(str) {
    return String(str ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function htmlToLines(node) {
    if (!node) return [];
    const raw = (node.innerHTML || "").replace(/<br\s*\/?>/gi, "\n").replace(/<\/(p|div|li|tr|h[1-6])>/gi, "\n").replace(/<[^>]+>/g, "");
    const tmp = typeof document !== "undefined" ? document.createElement("textarea") : null;
    const decoded = tmp ? (tmp.innerHTML = raw, tmp.value) : raw;
    return decoded.split("\n").map((line) => line.replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim()).filter(Boolean);
  }
  function parseFidFromHref(href) {
    const m = String(href || "").match(/fid[-=](\d+)/i);
    return m ? m[1] : "";
  }
  function parseTidFromHref(href) {
    const m = String(href || "").match(/tid[-=](\d+)/i);
    return m ? m[1] : "";
  }
  function isAdElement(node) {
    if (!node || node.nodeType !== 1) return false;
    const text = (node.textContent || "").trim();
    const hasRealReadLink = !!node.querySelector('a[href*="read.php"], a[href*="thread.php"], a[href*="thread_new.php"]');
    if (hasRealReadLink) {
      const firstImg = node.querySelector('img[src*="ad/"], img[src*="/ads/"], img[src*="banner"]');
      if (firstImg && text.length < 4) return true;
      return false;
    }
    if (node.querySelector('iframe[src*="ad"], ins.adsbygoogle')) return true;
    if (node.querySelector('a[href*="goto="], a[href*="click."], a[target="_blank"] > img') && text.length === 0) {
      const imgs = node.querySelectorAll("img");
      if (imgs.length > 0 && !node.querySelector('a[href*="u.php"], a[href*="post.php"]')) return true;
    }
    if (/赞助商|推广链接|广告招租|点击进入广告/.test(text) && text.length < 80) return true;
    return false;
  }
  function onDocumentElementReady(cb) {
    if (document.documentElement) {
      cb(document.documentElement);
      return;
    }
    const obs = new MutationObserver(() => {
      if (document.documentElement) {
        obs.disconnect();
        cb(document.documentElement);
      }
    });
    obs.observe(document, { childList: true });
  }
  function injectStyle(id, cssText) {
    if (!cssText || typeof document === "undefined") return null;
    const parent = document.head || document.documentElement;
    if (!parent) return null;
    let style = document.getElementById(id);
    if (!style) {
      style = document.createElement("style");
      style.id = id;
      parent.appendChild(style);
    }
    if (style.textContent !== cssText) {
      style.textContent = cssText;
    }
    return style;
  }
  function ensureStylesLast(ids = []) {
    const head = document.head || document.documentElement;
    if (!head) return;
    for (const id of ids) {
      const node = document.getElementById(id);
      if (node && node.parentNode === head && head.lastElementChild !== node) {
        head.appendChild(node);
      }
    }
  }
  function prefersReducedMotion() {
    try {
      return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    } catch (_) {
      return false;
    }
  }
  function resolveColorMode(colorMode) {
    if (colorMode === "dark" || colorMode === "light") return colorMode;
    try {
      return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    } catch (_) {
      return "light";
    }
  }
  function watchSystemColorScheme(cb) {
    try {
      const mql = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)");
      if (mql && typeof mql.addEventListener === "function") {
        mql.addEventListener("change", cb);
      }
    } catch (_) {
    }
  }
  function isEditableTarget(target) {
    if (!target || target.nodeType !== 1) return false;
    const tag = target.tagName;
    return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable;
  }
  function triggerNativePeacemaker() {
    const nativeBtn = qs("#peacemakerconfig");
    if (nativeBtn) {
      nativeBtn.click();
      return true;
    }
    return false;
  }
  function isHtmlDocument(doc = document) {
    if (!doc) return false;
    const ct = String(doc.contentType || "");
    return !ct || /html/i.test(ct);
  }
  async function copyText(text) {
    const value = String(text ?? "");
    if (!value) return false;
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(value);
        return true;
      }
    } catch (_) {
    }
    try {
      if (typeof document !== "undefined" && document.body) {
        const ta = document.createElement("textarea");
        ta.value = value;
        ta.setAttribute("readonly", "");
        ta.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0;";
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand("copy");
        ta.remove();
        return Boolean(ok);
      }
    } catch (_) {
    }
    return false;
  }
  function scrollToHashFloor(doc = document, loc = typeof location !== "undefined" ? location : null) {
    const rawHash = String(loc?.hash || "").replace(/^#/, "").trim();
    if (!rawHash || !doc) return false;
    let key = rawHash;
    try {
      key = decodeURIComponent(rawHash);
    } catch (_) {
    }
    let target = doc.getElementById?.(`sp-floor-${key}`) || doc.getElementById?.(key) || null;
    if (!target && key === "a") {
      const floors = doc.querySelectorAll?.('[id^="sp-floor-"]') || [];
      if (floors.length) target = floors[floors.length - 1];
    }
    if (target && typeof target.scrollIntoView === "function") {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      return true;
    }
    return false;
  }
  function isJsOrHashLink(anchor) {
    if (!anchor) return false;
    const href = (anchor.getAttribute?.("href") || "").trim();
    const onclick = (anchor.getAttribute?.("onclick") || "").trim();
    return Boolean(onclick || !href || /^#/.test(href) || /^javascript:/i.test(href));
  }
  function triggerNativeActionLink(origA) {
    if (!origA) return false;
    const href = (origA.getAttribute?.("href") || "").trim();
    const onclick = (origA.getAttribute?.("onclick") || "").trim();
    if (!onclick && href && !/^#/.test(href) && !/^javascript:/i.test(href)) {
      if (typeof location !== "undefined") location.href = href;
      return true;
    }
    const preventNav = (ev) => ev.preventDefault();
    origA.addEventListener?.("click", preventNav, { once: true });
    try {
      origA.click?.();
    } finally {
      origA.removeEventListener?.("click", preventNav);
    }
    return true;
  }
  function triggerFloorReply(floor, quickReplyForm, qreplyEl, { onNotify, onTarget } = {}) {
    const origA = floor?.replyOrigA;
    const titleInput = quickReplyForm ? qs('input[name="atc_title"]', quickReplyForm) : null;
    const beforeVal = titleInput ? titleInput.value : "";
    if (origA) {
      const href = (origA.getAttribute?.("href") || "").trim();
      const onclick2 = (origA.getAttribute?.("onclick") || "").trim();
      if (!onclick2 && href && !/^#/.test(href) && !/^javascript:/i.test(href)) {
        if (typeof location !== "undefined") location.href = href;
        return;
      }
      triggerNativeActionLink(origA);
    }
    const onclick = origA?.getAttribute?.("onclick") || "";
    const m = onclick.match(/postreply\(\s*['"]([^'"]+)['"]/i);
    const fallbackTitle = m ? m[1] : floor?.floorText && floor?.authorName ? `回 ${floor.floorText}(${floor.authorName}) 的帖子` : "";
    if (titleInput && titleInput.value === beforeVal && fallbackTitle) {
      titleInput.value = /^Re:/i.test(fallbackTitle) ? fallbackTitle : `Re:${fallbackTitle}`;
    }
    const activeTitle = titleInput && titleInput.value.trim() || fallbackTitle;
    onTarget?.(activeTitle, titleInput);
    const ta = qreplyEl && qs("textarea", qreplyEl) || quickReplyForm && qs("textarea", quickReplyForm);
    if (ta) {
      (qreplyEl || ta).scrollIntoView?.({ behavior: "smooth", block: "center" });
      ta.focus?.();
    }
    if (floor?.authorName) {
      onNotify?.(`正在回复 ${floor.floorText || ""} (${floor.authorName})`.replace(/\s+/g, " ").trim());
    }
  }
  function findFloorAnchorByLabel(floors = [], label = "") {
    const raw = String(label || "").trim();
    if (!raw || !floors.length) return "";
    if (/^(?:楼主|GF|0楼?)$/i.test(raw)) {
      const op = floors.find((f) => f.isOP);
      return op ? op.anchorName : "";
    }
    const numM = raw.match(/(\d+)/);
    const targetNum = numM ? parseInt(numM[1], 10) : NaN;
    const exact = floors.find((f) => {
      const ft = String(f.floorText || "").trim();
      if (ft.toLowerCase() === raw.toLowerCase()) return true;
      if (!Number.isNaN(targetNum)) {
        const fm = ft.match(/(\d+)/);
        if (fm && parseInt(fm[1], 10) === targetNum) return true;
      }
      return false;
    });
    return exact ? exact.anchorName : "";
  }
  function createReplyBanner(rt, floors, cls, replyIconHtml) {
    if (!rt) return null;
    const label = rt.isReplyToFloor ? `回复 ${rt.floor}${rt.author ? ` · ${rt.author}` : ""}` : rt.raw;
    const anchor = rt.isReplyToFloor ? findFloorAnchorByLabel(floors, rt.floor) : "";
    const html = `${replyIconHtml}<span>${escapeHtml(label)}</span>`;
    if (!anchor) return el("div", { className: cls, html });
    return el("button", {
      type: "button",
      className: cls,
      title: `定位到 ${rt.floor}`,
      html,
      onClick: () => document.getElementById(`sp-floor-${anchor}`)?.scrollIntoView({ behavior: "smooth", block: "start" })
    });
  }
  function createActionLink(origA, cls, contentHtml, textOnly = "") {
    if (!origA) return null;
    const body = contentHtml ? { html: contentHtml } : { text: textOnly };
    if (isJsOrHashLink(origA)) {
      return el("button", { type: "button", className: cls, ...body, onClick: () => triggerNativeActionLink(origA) });
    }
    return el("a", { className: cls, href: origA.getAttribute("href") || "#", ...body });
  }
  function createQreplyTargetBar(quickReplyForm, { barCls, btnCls, closeIconHtml }) {
    const label = el("span");
    const bar = el("div", { className: barCls }, [
      label,
      el("button", {
        type: "button",
        className: btnCls,
        style: "width:24px;height:24px;",
        title: "取消指定楼层回复",
        html: closeIconHtml,
        onClick: () => {
          const inp = quickReplyForm && qs('input[name="atc_title"]', quickReplyForm);
          if (inp) inp.value = "";
          bar.classList.remove("is-visible");
        }
      })
    ]);
    const update = (title) => {
      const clean = String(title || "").replace(/^Re:\s*/i, "").trim();
      if (!clean) {
        bar.classList.remove("is-visible");
        return;
      }
      label.textContent = `回复目标：${clean}`;
      bar.classList.add("is-visible");
    };
    return { bar, update };
  }

  // src/shared/route.js
  function detectRoute(doc = document, loc = typeof location !== "undefined" ? location : { pathname: "/", href: "", search: "" }) {
    const q = (sel) => doc && typeof doc.querySelector === "function" ? doc.querySelector(sel) : null;
    const pathname = String(loc?.pathname || "/");
    const href = String(loc?.href || pathname);
    const file = (pathname.split("/").pop() || "").toLowerCase();
    const hasShell = Boolean(q("#wrapA") || q("#main") || q("#u-wrap") || q("#set-wrap"));
    const bodyText = doc?.body?.textContent || "";
    let type = "other";
    if (!hasShell && (q('meta[http-equiv="refresh"]') || /提示信息/.test(bodyText))) {
      type = "redirect";
    } else if (file === "login.php") {
      type = "login";
    } else if (file === "register.php") {
      type = "register";
    } else if (file === "post.php") {
      type = "post";
    } else if (file === "read.php") {
      type = "read";
    } else if (file === "thread_new.php") {
      type = "thread_wall";
    } else if (file === "thread.php") {
      type = "thread_list";
    } else if (file === "u.php") {
      type = "user";
    } else if (file === "userpay.php") {
      type = "userpay";
    } else if (file === "profile.php") {
      type = "profile";
    } else if (file === "message.php") {
      type = "message";
    } else if (/H_name[-=]tasks/i.test(href)) {
      type = "tasks";
    } else if (file === "search2.php") {
      type = "search_results";
    } else if (file === "search.php") {
      const searchTable = q("#main .t table");
      const searchHeader = searchTable ? searchTable.querySelector("tr.tr2")?.textContent || "" : "";
      const isSearchResults = Boolean(
        searchTable && /主题列表/.test(searchTable.textContent || "") && /状态/.test(searchHeader) && /标题/.test(searchHeader)
      );
      type = isSearchResults ? "search_results" : "search";
    } else if (file === "" || file === "index.php") {
      type = "index";
    } else {
      const isKnownContent = Boolean(
        q('tbody[id^="cate_"] tr[id^="fid_"]') || q("#ajaxtable") || q("#wall .stream li.dcsns-li") || q("table.js-post") || q("#read_tpc")
      );
      const searchTable = q("#main .t table");
      const searchHeader = searchTable ? searchTable.querySelector("tr.tr2")?.textContent || "" : "";
      const isSearchResults = Boolean(
        searchTable && /主题列表/.test(searchTable.textContent || "") && /状态/.test(searchHeader) && /标题/.test(searchHeader)
      );
      if (!isKnownContent && q('form[name="login"]')) {
        type = "login";
      } else if (!isKnownContent && q('form[name="register"]')) {
        type = "register";
      } else if (q('form[name="FORM"] #editor-content')) {
        type = "post";
      } else if (q("table.js-post") || q("#read_tpc")) {
        type = "read";
      } else if (q("#wall .stream li.dcsns-li")) {
        type = "thread_wall";
      } else if (q("#ajaxtable") && !q("#wall")) {
        type = "thread_list";
      } else if (q("#u-wrap")) {
        type = "user";
      } else if (q("#pay_begin") || q('#set-menu li.current a[href*="userpay.php"]')) {
        type = "userpay";
      } else if (q("#set-wrap #infolist") || q("#set-wrap #msg_receivebox") || q('#set-menu li.current a[href*="message.php"]')) {
        type = "message";
      } else if (q("#pro_modify") || q('#set-menu li.current a[href*="profile.php"]')) {
        type = "profile";
      } else if (q('#main a[href*="H_name-tasks"]') && /任务/.test(doc?.title || "")) {
        type = "tasks";
      } else if (isSearchResults) {
        type = "search_results";
      } else if (q('form[name="sF"]')) {
        type = "search";
      } else if (q('tbody[id^="cate_"] tr[id^="fid_"]')) {
        type = "index";
      }
    }
    let group = "other";
    if (type === "index") group = "index";
    else if (type === "thread_list" || type === "thread_wall") group = "forum";
    else if (type === "read") group = "read";
    else if (type === "post") group = "post";
    else if (type === "user") group = "user";
    else if (type === "message" || type === "profile" || type === "userpay") group = "settings";
    else if (type === "tasks") group = "tasks";
    else if (type === "search" || type === "search_results") group = "search";
    else if (type === "login" || type === "register") group = "auth";
    else if (type === "redirect") group = "redirect";
    return {
      type,
      group,
      isForum: group === "forum",
      isWall: type === "thread_wall",
      isSettingsCenter: group === "settings",
      isAuth: group === "auth"
    };
  }

  // src/shared/store.js
  function rawGet(key) {
    try {
      if (typeof GM_getValue === "function") {
        const val = GM_getValue(key, null);
        if (val !== null && val !== void 0) return val;
      }
    } catch (_) {
    }
    try {
      return localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }
  function rawSet(key, value) {
    try {
      if (typeof GM_setValue === "function") {
        GM_setValue(key, value);
      }
    } catch (_) {
    }
    try {
      localStorage.setItem(key, value);
    } catch (_) {
    }
  }
  function migrateLegacyPrefs(raw, defaults) {
    if (!raw || typeof raw !== "object") return { ...defaults };
    const merged = { ...defaults };
    for (const key of Object.keys(defaults)) {
      if (raw[key] !== void 0 && raw[key] !== null) {
        merged[key] = raw[key];
      }
    }
    return merged;
  }
  function createStore(storageKey, defaults, legacyKeys = []) {
    let state = null;
    const listeners = /* @__PURE__ */ new Set();
    function load() {
      if (state) return state;
      let parsed = null;
      const raw = rawGet(storageKey);
      if (raw) {
        try {
          parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
        } catch (_) {
          parsed = null;
        }
      }
      if (!parsed && Array.isArray(legacyKeys)) {
        for (const lk of legacyKeys) {
          const lraw = rawGet(lk);
          if (!lraw) continue;
          try {
            parsed = typeof lraw === "string" ? JSON.parse(lraw) : lraw;
            if (parsed) break;
          } catch (_) {
            parsed = null;
          }
        }
      }
      state = migrateLegacyPrefs(parsed, defaults);
      return state;
    }
    function persist() {
      try {
        rawSet(storageKey, JSON.stringify(state));
      } catch (_) {
      }
    }
    return {
      all() {
        return { ...load() };
      },
      get(key) {
        const s = load();
        return key in s ? s[key] : defaults[key];
      },
      set(key, value) {
        const s = load();
        if (s[key] === value) return;
        s[key] = value;
        persist();
        listeners.forEach((fn) => {
          try {
            fn(s, key, value);
          } catch (_) {
          }
        });
      },
      patch(partial) {
        const s = load();
        let changed = false;
        for (const [k, v] of Object.entries(partial || {})) {
          if (s[k] !== v) {
            s[k] = v;
            changed = true;
          }
        }
        if (!changed) return;
        persist();
        listeners.forEach((fn) => {
          try {
            fn(s, "*", partial);
          } catch (_) {
          }
        });
      },
      onChange(fn) {
        listeners.add(fn);
        return () => listeners.delete(fn);
      }
    };
  }
  function createCacheBox(storageKey) {
    return {
      get(fallback = null) {
        const raw = rawGet(storageKey);
        if (!raw) return fallback;
        try {
          return typeof raw === "string" ? JSON.parse(raw) : raw;
        } catch (_) {
          return fallback;
        }
      },
      set(val) {
        try {
          rawSet(storageKey, JSON.stringify(val));
        } catch (_) {
        }
      }
    };
  }

  // src/shared/icons.js
  var ICONS_24 = {
    home: '<path d="M10 19v-5h4v5c0 .55.45 1 1 1h3c.55 0 1-.45 1-1v-7h1.7c.46 0 .68-.57.33-.87L12.67 3.6c-.38-.34-.96-.34-1.34 0l-8.36 7.53c-.34.3-.13.87.33.87H5v7c0 .55.45 1 1 1h3c.55 0 1-.45 1-1z"/>',
    forum: '<path d="M20 6h-1v8c0 .55-.45 1-1 1H6v1c0 1.1.9 2 2 2h10l4 4V8c0-1.1-.9-2-2-2zm-3 5V4c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v13l4-4h9c1.1 0 2-.9 2-2z"/>',
    bolt: '<path d="M11 21h-1l1-7H7.5c-.58 0-.57-.32-.38-.66l4.8-8.38c.2-.35.73-.2.68.2L13 10h3.5c.49 0 .56.33.47.51l-.07.15-4.78 8.4c-.16.29-.44.94-1.12.94z"/>',
    search: '<path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>',
    task: '<path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1s-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm-2 14l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/>',
    mail: '<path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>',
    person: '<path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>',
    settings: '<path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/>',
    palette: '<path d="M12 3a9 9 0 0 0 0 18c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12zm3-4C8.67 8 8 7.33 8 6.5S8.67 5 9.5 5s1.5.67 1.5 1.5S10.33 8 9.5 8zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 5 14.5 5s1.5.67 1.5 1.5S15.33 8 14.5 8zm3 4c-.83 0-1.5-.67-1.5-1.5S16.67 9 17.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>',
    menu: '<path d="M4 18h16c.55 0 1-.45 1-1s-.45-1-1-1H4c-.55 0-1 .45-1 1s.45 1 1 1zm0-5h16c.55 0 1-.45 1-1s-.45-1-1-1H4c-.55 0-1 .45-1 1s.45 1 1 1zM3 7c0 .55.45 1 1 1h16c.55 0 1-.45 1-1s-.45-1-1-1H4c-.55 0-1 .45-1 1z"/>',
    menu_open: '<path d="M4 18h11c.55 0 1-.45 1-1s-.45-1-1-1H4c-.55 0-1 .45-1 1s.45 1 1 1zm0-5h8c.55 0 1-.45 1-1s-.45-1-1-1H4c-.55 0-1 .45-1 1s.45 1 1 1zM3 7c0 .55.45 1 1 1h11c.55 0 1-.45 1-1s-.45-1-1-1H4c-.55 0-1 .45-1 1zm17.3 7.88L17.42 12l2.88-2.88a.996.996 0 1 0-1.41-1.41L15.3 11.3a.996.996 0 0 0 0 1.41l3.59 3.59c.39.39 1.02.39 1.41 0 .38-.39.39-1.03 0-1.42z"/>',
    close: '<path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>',
    chevron_left: '<path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>',
    chevron_right: '<path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>',
    chevron_down: '<path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>',
    arrow_up: '<path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z"/>',
    edit: '<path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a.996.996 0 0 0 0-1.41l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>',
    reply: '<path d="M10 9V5l-7 7 7 7v-4.1c5 0 8.5 1.6 11 5.1-1-5-4-10-11-11z"/>',
    quote: '<path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z"/>',
    bookmark: '<path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2zm0 15l-5-2.18L7 18V5h10v13z"/>',
    bookmark_filled: '<path d="M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2z"/>',
    star: '<path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>',
    push_pin: '<path d="M16 9V4h1c.55 0 1-.45 1-1s-.45-1-1-1H7c-.55 0-1 .45-1 1s.45 1 1 1h1v5c0 1.66-1.34 3-3 3v2h5.97v7l1 1 1-1v-7H19v-2c-1.66 0-3-1.34-3-3z"/>',
    campaign: '<path d="M18 11v2h4v-2h-4zm-2 6.61c.96.71 2.21 1.65 3.2 2.39.4-.53.8-1.07 1.2-1.6-.99-.74-2.24-1.68-3.2-2.4-.4.54-.8 1.08-1.2 1.61zM20.4 5.6c-.4-.53-.8-1.07-1.2-1.6-.99.74-2.24 1.68-3.2 2.4.4.53.8 1.07 1.2 1.6.96-.72 2.21-1.65 3.2-2.4zM4 9c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2h1v4h2v-4h1l5 3V6L8 9H4zm11.5 3c0-1.33-.58-2.53-1.5-3.35v6.69c.92-.81 1.5-2.01 1.5-3.34z"/>',
    lock: '<path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1s3.1 1.39 3.1 3.1v2z"/>',
    check: '<path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>',
    coins: '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.41 16.09V20h-2.67v-1.93c-1.71-.36-3.16-1.46-3.27-3.4h1.96c.1 1.05.82 1.87 2.65 1.87 1.96 0 2.4-.98 2.4-1.59 0-.83-.44-1.61-2.67-2.14-2.48-.6-4.18-1.62-4.18-3.67 0-1.72 1.39-2.84 3.11-3.21V4h2.67v1.95c1.86.45 2.79 1.86 2.85 3.39H14.3c-.05-1.11-.64-1.87-2.22-1.87-1.5 0-2.4.68-2.4 1.64 0 .84.65 1.39 2.67 1.91s4.18 1.39 4.18 3.91c-.01 1.83-1.38 2.83-3.12 3.16z"/>',
    list: '<path d="M4 10.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zm0-6c-.83 0-1.5.67-1.5 1.5S3.17 7.5 4 7.5 5.5 6.83 5.5 6 4.83 4.5 4 4.5zm0 12c-.83 0-1.5.68-1.5 1.5s.68 1.5 1.5 1.5 1.5-.68 1.5-1.5-.67-1.5-1.5-1.5zM7 19h14v-2H7v2zm0-6h14v-2H7v2zm0-8v2h14V5H7z"/>',
    grid: '<path d="M4 11h5V5H4v6zm0 7h5v-6H4v6zm6 0h5v-6h-5v6zm6 0h5v-6h-5v6zm-6-7h5V5h-5v6zm6-6v6h5V5h-5z"/>',
    image: '<path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>',
    zoom_in: '<path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14zm.5-7H9v2H7v1h2v2h1v-2h2V9h-2V7z"/>',
    open_new: '<path d="M19 19H5V5h7V3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/>',
    copy: '<path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>',
    print: '<path d="M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3zm-3 11H8v-5h8v5zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-1-9H6v4h12V3z"/>',
    eye: '<path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>',
    rss: '<circle cx="6.18" cy="17.82" r="2.18"/><path d="M4 4.44v2.83c7.03 0 12.73 5.7 12.73 12.73h2.83c0-8.59-6.97-15.56-15.56-15.56zm0 5.66v2.83c3.9 0 7.07 3.17 7.07 7.07h2.83c0-5.47-4.43-9.9-9.9-9.9z"/>',
    history: '<path d="M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.954 8.954 0 0 0 13 21a9 9 0 0 0 0-18zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z"/>',
    light_mode: '<path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58a.996.996 0 0 0-1.41 0 .996.996 0 0 0 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37a.996.996 0 0 0-1.41 0 .996.996 0 0 0 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0a.996.996 0 0 0 0-1.41l-1.06-1.06zm1.06-10.96a.996.996 0 0 0 0-1.41.996.996 0 0 0-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06zM7.05 18.36a.996.996 0 0 0 0-1.41.996.996 0 0 0-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06z"/>',
    dark_mode: '<path d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z"/>',
    logout: '<path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/>',
    more_vert: '<path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>',
    shield: '<path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/>',
    sparkles: '<path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3z"/><path d="M19 14l.9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14z"/>',
    control_center: '<rect x="3" y="4" width="8" height="7" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="13" y="4" width="8" height="7" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="3" y="13" width="18" height="7" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.8"/>',
    sidebar_left: '<rect x="3" y="4" width="18" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><line x1="9" y1="4" x2="9" y2="20" stroke="currentColor" stroke-width="1.8"/>',
    command: '<path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z" fill="none" stroke="currentColor" stroke-width="1.8"/>',
    layers: '<path d="M11.99 18.54l-7.37-5.73L3 14.07l9 7 9-7-1.63-1.27-7.38 5.74zM12 16l7.36-5.73L21 9l-9-7-9 7 1.63 1.27L12 16z"/>',
    send: '<path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>',
    refresh: '<path d="M17.65 6.35A7.958 7.958 0 0 0 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/>'
  };
  function renderIcon24(name, cls = "sp-icon") {
    const body = ICONS_24[name] || ICONS_24.forum;
    return `<svg class="${cls}" viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">${body}</svg>`;
  }

  // src/themes/fluent2/state.js
  var FL2_ACCENTS = [
    { id: "blue", name: "蔚蓝", swatch: "#0F6CBD" },
    { id: "teal", name: "青碧", swatch: "#038387" },
    { id: "purple", name: "紫晶", swatch: "#7719AA" },
    { id: "crimson", name: "绯红", swatch: "#C4314B" },
    { id: "green", name: "森绿", swatch: "#107C10" }
  ];
  var FL2_DEFAULTS = {
    colorMode: "auto",
    accent: "blue",
    navExpanded: true,
    density: "comfortable",
    wallAspect: "cover",
    fontSize: "medium",
    wideMode: false,
    collapseNoticeByDefault: true,
    collapsePinnedByDefault: true
  };
  var CORE_BOARDS = [
    { name: "茶馆", href: "thread.php?fid-9.html", icon: "forum" },
    { name: "询问&求物", href: "thread.php?fid-48.html", icon: "search" },
    { name: "ACG交流", href: "thread.php?fid-178.html", icon: "bolt" },
    { name: "免空资源区", href: "thread.php?fid-170.html", icon: "grid" },
    { name: "GALGAME汉化区", href: "thread.php?fid-131.html", icon: "star" },
    { name: "AI交流 (beta)", href: "thread.php?fid-221.html", icon: "sparkles" }
  ];
  var store = createStore("sp_fl2_prefs_v2", FL2_DEFAULTS, ["sp_fl2_prefs_v1", "sp_fluent2_prefs_v1"]);
  var forumTreeCache = createCacheBox("sp_shared_forum_tree_v1");
  var userProfileCache = createCacheBox("sp_shared_user_profile_v1");
  var icon = (name, cls = "fl-icon") => renderIcon24(name, cls);
  function toneTile(iconName, tone = "azure", extraCls = "") {
    return el("span", {
      className: `fl-tone-tile fl-tone-${tone} ${extraCls}`.trim(),
      html: icon(iconName, "fl-icon-sm")
    });
  }
  function formatMetric(val) {
    const n = Number(String(val || "").replace(/,/g, ""));
    return Number.isFinite(n) && val !== "" ? n.toLocaleString("en-US") : String(val || "—");
  }
  function formatSp(sp) {
    const s = String(sp || "").trim();
    if (!s) return "";
    return /[a-z]/i.test(s) ? s : `${s} SP`;
  }
  function brandLogoSvg() {
    return `<svg class="fl-brand-svg" viewBox="0 0 32 32" width="26" height="26" aria-hidden="true">
    <defs>
      <linearGradient id="fl2BrandGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:var(--fl-logo-1)"/>
        <stop offset="52%" style="stop-color:var(--fl-logo-2)"/>
        <stop offset="100%" style="stop-color:var(--fl-logo-3)"/>
      </linearGradient>
      <linearGradient id="fl2BrandGloss" x1="0%" y1="0%" x2="80%" y2="100%">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.58"/>
        <stop offset="55%" stop-color="#FFFFFF" stop-opacity="0.10"/>
        <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.02"/>
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="28" height="28" rx="7.5" fill="url(#fl2BrandGrad)"/>
    <rect x="2.5" y="2.5" width="27" height="27" rx="7" fill="none" stroke="url(#fl2BrandGloss)" stroke-width="1"/>
    <rect x="7" y="7" width="7.5" height="7.5" rx="2.2" fill="#FFFFFF" opacity="0.96"/>
    <rect x="17.5" y="7" width="7.5" height="7.5" rx="2.2" fill="#FFFFFF" opacity="0.72"/>
    <rect x="7" y="17.5" width="7.5" height="7.5" rx="2.2" fill="#FFFFFF" opacity="0.72"/>
    <path d="M21.25 18.2V24.3M18.2 21.25H24.3" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
  </svg>`;
  }
  function applyThemeAttrs() {
    const html = document.documentElement;
    if (!html) return;
    const mode = resolveColorMode(store.get("colorMode"));
    html.setAttribute("data-fl-theme", mode);
    html.setAttribute("data-fl-accent", store.get("accent") || "blue");
    html.setAttribute("data-fl-density", store.get("density") || "comfortable");
    html.setAttribute("data-fl-font", store.get("fontSize") || "medium");
    html.setAttribute("data-fl-wide", store.get("wideMode") ? "true" : "false");
  }
  function installFluentReveal(root = document) {
    if (!root || root.__spFl2RevealBound) return;
    root.__spFl2RevealBound = true;
    root.addEventListener("pointermove", (e) => {
      if (prefersReducedMotion()) return;
      const card = e.target?.closest?.(".fl-reveal");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--fl-rx", `${Math.round(e.clientX - r.left)}px`);
      card.style.setProperty("--fl-ry", `${Math.round(e.clientY - r.top)}px`);
    }, { passive: true });
  }
  function attachPivotInk(pivotEl) {
    const ink = pivotEl.querySelector(".fl-pivot-ink");
    const sync = () => {
      const active = pivotEl.querySelector(".fl-pivot-tab.is-active");
      if (!ink || !active) return;
      ink.style.width = `${active.offsetWidth}px`;
      ink.style.transform = `translateX(${active.offsetLeft}px)`;
    };
    requestAnimationFrame(sync);
    if (typeof ResizeObserver === "function") {
      const ro = new ResizeObserver(() => requestAnimationFrame(sync));
      ro.observe(pivotEl);
    }
    return sync;
  }

  // src/shared/parsers.js
  var SMART_TAG_RULES = [
    { re: /【新汉化作品】/g, label: "新汉化", tone: "danger" },
    { re: /\[(自购|自购自扫|自压|自抓)\]/gi, label: "$1", tone: "primary" },
    { re: /\[(原创|首发|独家)\]/gi, label: "$1", tone: "primary" },
    { re: /\[(无码|无修正|步兵|流出)\]/gi, label: "$1", tone: "warn" },
    { re: /\[(合集|全集|打包|系列)\]/gi, label: "$1", tone: "secondary" },
    { re: /\[(AI汉化|机翻|精翻|汉化|中文|官中|繁中|简中)\]/gi, label: "$1", tone: "accent" },
    { re: /\[(百度|度盘|夸克|PikPak|MEGA|秒传|微云|蓝奏|115|OD|GD|网盘|直连)\]/gi, label: "$1", tone: "neutral" },
    { re: /\[(\d+(?:\.\d+)?\s*(?:GB|MB|G|M|KB|TB))\]/gi, label: "$1", tone: "neutral" },
    { re: /\b((?:RJ|VJ|BJ)\d{5,8})\b/gi, label: "$1", tone: "accent", keepInTitle: true }
  ];
  function parseSmartTitle(raw) {
    const text = String(raw || "").replace(/\s+/g, " ").trim();
    const tags = [];
    const seen = /* @__PURE__ */ new Set();
    let clean = text;
    for (const rule of SMART_TAG_RULES) {
      rule.re.lastIndex = 0;
      let m;
      while ((m = rule.re.exec(text)) !== null) {
        const label = rule.label.startsWith("$") ? (m[1] || m[0]).trim() : rule.label;
        const key = label.toLowerCase();
        if (label && !seen.has(key)) {
          seen.add(key);
          tags.push({ label, tone: rule.tone });
        }
      }
      if (!rule.keepInTitle) {
        clean = clean.replace(rule.re, " ");
      }
    }
    clean = clean.replace(/\s+/g, " ").replace(/^[\s\-/|·]+/, "").trim() || text;
    return { raw: text, clean, tags };
  }
  function extractUserContext(doc = document, cacheBox = null) {
    const loginEl = qs("#user-login", doc);
    const infoBox = qs("#infobox", doc);
    const ctx = {
      loggedIn: false,
      username: "游客",
      userHref: "login.php",
      hasUnreadMsg: false,
      avatar: "",
      uid: "",
      hp: "",
      sp: "",
      po: "",
      lastLogin: "",
      levelText: "",
      honorText: "",
      shortcuts: [],
      statsToday: "",
      statsYesterday: "",
      statsMax: "",
      statsTotal: "",
      onlineText: "",
      quitHref: "",
      myTopicHref: "u.php?action-topic.html",
      myPostHref: "u.php?action-post.html"
    };
    if (loginEl) {
      const links = qsa("a", loginEl);
      const userLink = links.find((a) => /u\.php/i.test(a.getAttribute("href") || ""));
      if (userLink) {
        ctx.loggedIn = true;
        ctx.username = userLink.textContent.trim() || "用户";
        ctx.userHref = userLink.getAttribute("href") || "u.php";
      }
      const quitLink = links.find((a) => /action-quit/i.test(a.getAttribute("href") || ""));
      if (quitLink) ctx.quitHref = quitLink.getAttribute("href") || "";
      const msgImg = qs("#td_msg img", loginEl) || qs('a[href*="message.php"] img', loginEl);
      if (msgImg) {
        ctx.hasUnreadMsg = !/no-shortmail/i.test(msgImg.getAttribute("src") || "");
      }
    }
    if (infoBox) {
      const avatarImg = qs("#user_info img", infoBox);
      if (avatarImg) ctx.avatar = avatarImg.getAttribute("src") || "";
      const showFace = qs("#showface", infoBox);
      if (showFace) {
        for (const line of htmlToLines(showFace)) {
          let m;
          if (m = line.match(/^UID:\s*(\d+)/i)) ctx.uid = m[1].trim();
          else if (m = line.match(/^HP:\s*(.+)$/i)) ctx.hp = m[1].trim();
          else if (m = line.match(/^SP币:\s*(.+)$/i)) ctx.sp = m[1].trim();
          else if (m = line.match(/^魄:\s*(.+)$/i)) ctx.po = m[1].trim();
          else if (m = line.match(/^最后登录:\s*(.+)$/i)) ctx.lastLogin = m[1].trim();
        }
      }
      const honorEl = qs("#honor", infoBox);
      if (honorEl) ctx.honorText = honorEl.textContent.trim();
      const levelSpan = qs("#user_info .gray2 > span.fl", infoBox);
      if (levelSpan) {
        ctx.levelText = levelSpan.textContent.replace(/我的主题.*$/, "").trim().replace(/,\s*$/, "");
      }
      qsa("#shortcutforum li a", infoBox).forEach((a) => {
        const name = a.textContent.trim();
        if (name) ctx.shortcuts.push({ name, href: a.getAttribute("href") || "#" });
      });
      const rightBox = qs(".fr.tar", infoBox) || qs("td:last-child", infoBox);
      if (rightBox && !qs("#shortcutforum", rightBox)) {
        const statText = rightBox.textContent.replace(/\s+/g, " ").trim();
        const tM = statText.match(/今日[:：]\s*(\d+)/);
        const yM = statText.match(/昨日[:：]\s*(\d+)/);
        const mM = statText.match(/最高日[:：]\s*(\d+)/);
        const thM = statText.match(/主题[:：]\s*(\d+)/);
        const poM = statText.match(/帖子[:：]\s*(\d+)/);
        const memM = statText.match(/会员[:：]\s*(\d+)/);
        if (tM) ctx.statsToday = tM[1];
        if (yM) ctx.statsYesterday = yM[1];
        if (mM) ctx.statsMax = mM[1];
        if (thM) ctx.statsTopics = thM[1];
        if (poM) ctx.statsPosts = poM[1];
        if (memM) ctx.statsMembers = memM[1];
        if (thM && poM && memM) ctx.statsTotal = `主题 ${thM[1]} · 帖子 ${poM[1]} · 会员 ${memM[1]}`;
      }
    }
    const onlineTd = qs("#cate_info .tr2 td", doc) || qs("#cate_info", doc);
    if (onlineTd) {
      const om = onlineTd.textContent.match(/共\s*\d+\s*人在线/);
      if (om) ctx.onlineText = om[0].replace(/\s+/g, " ");
    }
    if (ctx.loggedIn && cacheBox) {
      if (ctx.uid || ctx.sp) {
        cacheBox.set({
          username: ctx.username,
          avatar: ctx.avatar,
          uid: ctx.uid,
          hp: ctx.hp,
          sp: ctx.sp,
          po: ctx.po,
          lastLogin: ctx.lastLogin,
          levelText: ctx.levelText,
          honorText: ctx.honorText
        });
      } else {
        const cached = cacheBox.get(null);
        if (cached && cached.username === ctx.username) {
          ctx.avatar = ctx.avatar || cached.avatar || "";
          ctx.uid = ctx.uid || cached.uid || "";
          ctx.hp = ctx.hp || cached.hp || "";
          ctx.sp = ctx.sp || cached.sp || "";
          ctx.po = ctx.po || cached.po || "";
          ctx.lastLogin = ctx.lastLogin || cached.lastLogin || "";
          ctx.levelText = ctx.levelText || cached.levelText || "";
          if (!ctx.honorText && cached.honorText) ctx.honorText = cached.honorText;
        }
      }
    }
    return ctx;
  }
  function extractForumTree(doc = document, cacheBox = null) {
    const prevTree = cacheBox ? cacheBox.get([]) || [] : [];
    const prevSubsByFid = {};
    for (const cat of prevTree) {
      for (const b of cat.boards || []) {
        const fid = b.fid || parseFidFromHref(b.href);
        if (fid && Array.isArray(b.subs) && b.subs.length) prevSubsByFid[fid] = b.subs;
      }
    }
    const categories = [];
    const indexBoxes = qsa(".contentwrap .t", doc).filter((box) => qs('tr[id^="fid_"]', box));
    if (indexBoxes.length) {
      for (const box of indexBoxes) {
        const h2a = qs("th.h h2 a", box);
        if (!h2a) continue;
        const boards = qsa('tr[id^="fid_"]', box).map((tr) => {
          const fid = tr.id.replace("fid_", "");
          const link = qs(`#fn_${fid}`, tr) || qs("h3 a", tr);
          if (!link) return null;
          const subs = qsa('th > div a[href*="fid-"]', tr).map((sa) => {
            const href = sa.getAttribute("href") || "#";
            return { name: sa.textContent.trim(), href, fid: parseFidFromHref(href) };
          }).filter((s) => s.name && s.fid !== fid);
          return {
            fid,
            name: link.textContent.trim(),
            href: link.getAttribute("href") || "#",
            subs
          };
        }).filter(Boolean);
        categories.push({
          title: h2a.textContent.trim(),
          href: h2a.getAttribute("href") || "#",
          boards
        });
      }
    } else {
      const menuCate = qs("#menu_cate", doc);
      if (menuCate) {
        qsa("ul.ul3", menuCate).forEach((ul) => {
          const h2a = qs("h2 a", ul);
          if (!h2a) return;
          const boards = qsa("li a", ul).map((a) => {
            const href = a.getAttribute("href") || "#";
            const fid = parseFidFromHref(href);
            return {
              fid,
              name: a.textContent.trim(),
              href,
              subs: prevSubsByFid[fid] || []
            };
          }).filter((b) => b.name);
          categories.push({
            title: h2a.textContent.trim(),
            href: h2a.getAttribute("href") || "#",
            boards
          });
        });
      }
    }
    if (categories.length > 0) {
      cacheBox?.set(categories);
      return categories;
    }
    return prevTree;
  }
  function extractBreadcrumbs(doc = document) {
    const main = qs("#main", doc);
    const first = main && qs("#breadcrumbs", main) || qs("#breadcrumbs", doc);
    const info = {
      crumbs: [],
      rssHref: "",
      shortcutNode: null,
      modeLink: null,
      rawEl: first
    };
    if (!first) return info;
    const crumbItems = qsa(".crumbs-item", first);
    if (crumbItems.length) {
      crumbItems.forEach((item) => {
        if (qs("#td_cate", item)) return;
        if (item.tagName === "A") {
          info.crumbs.push({
            text: item.textContent.trim(),
            href: item.getAttribute("href") || "#",
            isCurrent: item.classList.contains("current")
          });
        } else {
          const strongA = qs("strong a", item) || qs("a", item);
          if (strongA) {
            info.crumbs.push({
              text: strongA.textContent.trim(),
              href: strongA.getAttribute("href") || "#",
              isCurrent: true
            });
          }
          const rssA = qs('a[href*="rss.php"]', item);
          if (rssA) info.rssHref = rssA.getAttribute("href") || "";
          const sc = qs("#shortcut", item);
          if (sc) info.shortcutNode = sc;
        }
      });
    } else {
      qsa("a[href]", first).forEach((a) => {
        const href = a.getAttribute("href") || "#";
        if (/rss\.php/i.test(href)) {
          info.rssHref = href;
          return;
        }
        const text = a.textContent.trim();
        if (text) info.crumbs.push({ text, href, isCurrent: false });
      });
    }
    const modeA = qs('span.fr a[href*="thread"]', first) || qs("span.fr a", first);
    if (modeA) {
      info.modeLink = {
        text: modeA.textContent.trim(),
        href: modeA.getAttribute("href") || "#"
      };
    }
    return info;
  }
  function extractPagination(root = document, ignoreSelector = "") {
    const isIgnored = (node) => Boolean(ignoreSelector && node?.closest?.(ignoreSelector));
    const candidateSet = /* @__PURE__ */ new Set();
    qsa('.t3 .pages, .pages, .page, [class*="pages"], .pagination, .pager, .pg', root).forEach((node) => {
      if (!isIgnored(node) && !node.closest?.("#breadcrumbs, .tpc_content, table.js-post")) candidateSet.add(node);
    });
    qsa("a[href]", root).forEach((a) => {
      if (isIgnored(a) || a.closest?.("#breadcrumbs, .tpc_content, table.js-post, #ajaxtable")) return;
      const href = (a.getAttribute("href") || "").trim();
      if (!/(?:-|&|\?)page[-=]\d+/i.test(href)) return;
      if (/action-previous|goto-(?:previous|next)/i.test(href)) return;
      const box = a.closest(".pages, .page, .pagination, .pager, .pg, ul");
      if (box && !isIgnored(box) && !box.closest?.("#breadcrumbs, .tpc_content, table.js-post")) candidateSet.add(box);
    });
    const candidates = Array.from(candidateSet);
    if (!candidates.length) return null;
    const parseJumpTemplate = (inp) => {
      if (!inp) return null;
      const attrs = [
        inp.getAttribute("onkeydown") || "",
        inp.getAttribute("onkeypress") || "",
        inp.getAttribute("onchange") || ""
      ].join(" ");
      const m = attrs.match(/(?:window\.)?location(?:\.href)?\s*=\s*['"]([^'"]+)['"](?:\s*\+\s*[^+;'"]+(?:\s*\+\s*['"]([^'"]*)['"])?)?/i);
      return m ? { prefix: m[1], suffix: m[2] || "" } : null;
    };
    const deriveTemplateFromHref = (href) => {
      if (!href || href === "#" || /^javascript:/i.test(href)) return null;
      let m = href.match(/^(.*?(?:-|&|\?)page-)(\d+)(.*)$/i);
      if (m) return { prefix: m[1], suffix: m[3] || "" };
      m = href.match(/^(.*?[?&]page=)(\d+)(.*)$/i);
      if (m) return { prefix: m[1], suffix: m[3] || "" };
      return null;
    };
    const isPaginationLinkLabel = (label, href) => {
      if (/^\d+$/.test(label)) return true;
      if (/^(?:[«»<>]+|首页|末页|上一页|下一页|上页|下页|\.\.\.)$/.test(label)) return true;
      return /(?:-|&|\?)page[-=]\d+/i.test(href);
    };
    const parseSingleBox = (pagesBox) => {
      if (pagesBox.querySelector?.("#breadcrumbs, table.js-post, #ajaxtable")) return null;
      const items = [];
      let summary = "";
      let currentPage = 0;
      let totalPages = 0;
      let goTemplate = null;
      const text = pagesBox.textContent || "";
      const textSummary = text.match(/Pages:\s*(\d+)\s*\/\s*(\d+)/i) || text.match(/(\d+)\s*\/\s*(\d+)\s*页/);
      if (textSummary) {
        currentPage = parseInt(textSummary[1], 10) || 0;
        totalPages = parseInt(textSummary[2], 10) || 0;
        summary = `${currentPage}/${totalPages}`;
      }
      const jumpInput = qs('input[type="text"], input[type="number"], input:not([type])', pagesBox);
      if (jumpInput) goTemplate = parseJumpTemplate(jumpInput);
      const ul = pagesBox.tagName === "UL" ? pagesBox : qs("ul", pagesBox);
      const nodes = ul ? qsa(":scope > li", ul) : Array.from(pagesBox.children || []);
      const pushLink = (a) => {
        const href = (a.getAttribute("href") || "").trim();
        const label = a.textContent.trim();
        if (!label || !href || /^javascript:/i.test(href)) return;
        if (/action-previous|goto-(?:previous|next)/i.test(href)) return;
        if (!isPaginationLinkLabel(label, href)) return;
        if (!goTemplate) {
          const derived = deriveTemplateFromHref(href);
          if (derived) goTemplate = derived;
        }
        items.push({ label, href, current: false });
      };
      const pushCurrent = (label) => {
        const clean = String(label || "").trim();
        if (!clean) return;
        const n = parseInt(clean, 10);
        if (n > 0 && !currentPage) currentPage = n;
        items.push({ label: clean, href: "", current: true });
      };
      for (const node of nodes) {
        if (node.classList?.contains("pagesone")) {
          const inp = qs("input", node);
          if (inp && !goTemplate) goTemplate = parseJumpTemplate(inp);
          continue;
        }
        const tag = node.tagName;
        if (tag === "LI") {
          const b = qs("b, strong", node);
          if (b && !qs("a", node)) {
            pushCurrent(b.textContent);
            continue;
          }
          const a = qs("a", node);
          if (a) {
            pushLink(a);
            continue;
          }
          if (node.classList?.contains("current") || /^\d+$/.test(node.textContent.trim())) {
            pushCurrent(node.textContent);
          }
        } else if (tag === "A") {
          pushLink(node);
        } else if (tag === "B" || tag === "STRONG") {
          pushCurrent(node.textContent);
        } else if (tag === "SPAN") {
          const innerA = qs("a", node);
          const innerB = qs("b, strong", node);
          if (innerA) pushLink(innerA);
          else if (innerB) pushCurrent(innerB.textContent);
          else if (/^\d+$/.test(node.textContent.trim())) pushCurrent(node.textContent);
        }
      }
      if (!items.length) {
        qsa("a, b, strong", pagesBox).forEach((elNode) => {
          if (elNode.closest?.(".pagesone")) return;
          if (elNode.tagName === "A") pushLink(elNode);
          else if (/^\d+$/.test(elNode.textContent.trim())) pushCurrent(elNode.textContent);
        });
      }
      if (!items.length) return null;
      const numPages = items.map((it) => /^\d+$/.test(it.label) ? parseInt(it.label, 10) : 0).filter((n) => n > 0);
      if (!totalPages && numPages.length) totalPages = Math.max(...numPages);
      if (!currentPage) {
        const curItem = items.find((it) => it.current && /^\d+$/.test(it.label));
        if (curItem) currentPage = parseInt(curItem.label, 10);
      }
      let hasPageLink = false;
      for (const it of items) {
        if (!it.href) continue;
        const pm = it.href.match(/(?:-|&|\?)page[-=](\d+)/i);
        if (pm) {
          hasPageLink = true;
          const n = parseInt(pm[1], 10);
          if (n > totalPages) totalPages = n;
        }
      }
      if (currentPage && totalPages) summary = `${currentPage}/${totalPages}`;
      const isPagination = totalPages > 1 || Boolean(goTemplate) || hasPageLink || numPages.length > 1;
      if (!isPagination) return null;
      const buildPageUrl = (page) => goTemplate ? `${goTemplate.prefix}${page}${goTemplate.suffix}` : "";
      const findNumHref = (n) => items.find((it) => it.label === String(n) && it.href)?.href || buildPageUrl(n);
      const prevHref = currentPage > 1 ? findNumHref(currentPage - 1) : "";
      const nextHref = totalPages > 0 && currentPage < totalPages ? findNumHref(currentPage + 1) : "";
      return { items, summary, currentPage, totalPages, goTemplate, prevHref, nextHref, buildPageUrl };
    };
    let best = null;
    for (const box of candidates) {
      const parsed = parseSingleBox(box);
      if (!parsed) continue;
      if (parsed.totalPages > 1 || parsed.items.length > 1 || parsed.items.some((i) => !i.current)) {
        if (!best || parsed.goTemplate && !best.goTemplate || parsed.items.length > best.items.length) {
          best = parsed;
        }
      }
    }
    return best;
  }
  function extractIndexData(doc = document) {
    const notices = qsa("#notice0 ul li a", doc).map((a) => ({
      text: a.textContent.trim(),
      href: a.getAttribute("href") || "notice.php"
    })).filter((n) => n.text);
    const feeds = [];
    const mainTs = qsa("#main > .t", doc);
    const feedBox = mainTs.find((box) => !box.closest(".contentwrap") && qs("tr.tr2 td", box) && qs("tr.tr3 td", box));
    if (feedBox) {
      const titles = qsa("tr.tr2 td", feedBox).map((td) => td.textContent.trim());
      const cells = qsa("tr.tr3 td", feedBox);
      titles.forEach((title, idx) => {
        const cell = cells[idx];
        if (!title || !cell) return;
        const scriptSrc = qs('script[src*="new.php"]', cell)?.getAttribute("src") || "";
        const seen = /* @__PURE__ */ new Set();
        const initialItems = [];
        qsa("a[href]", cell).forEach((a) => {
          const href = a.getAttribute("href") || "#";
          const t = (a.getAttribute("title") || a.textContent || "").replace(/^[\s●•·]+/, "").trim();
          if (!t) return;
          const key = parseTidFromHref(href) || href;
          if (seen.has(key)) return;
          seen.add(key);
          initialItems.push({ title: t, href, meta: "" });
        });
        let boardHref = "search2.php?orderway-postdate-asc-desc-newatc-1.html";
        if (/fidin=221/i.test(scriptSrc) || /GALGAME/i.test(title)) boardHref = "thread.php?fid-221.html";
        else if (/fidin=48/i.test(scriptSrc) || /求物/.test(title)) boardHref = "thread.php?fid-48.html";
        else if (/order=1/.test(scriptSrc) || /最新回复/.test(title)) boardHref = "thread.php?fid-9.html";
        feeds.push({ id: String(idx), title, scriptSrc, boardHref, initialItems });
      });
    }
    const categories = [];
    qsa(".contentwrap .t", doc).forEach((box) => {
      const rows = qsa('tr[id^="fid_"]', box);
      if (!rows.length) return;
      const h2a = qs("th.h h2 a", box);
      const title = h2a ? h2a.textContent.trim() : qs("th.h", box)?.textContent.trim() || "论坛分区";
      const href = h2a ? h2a.getAttribute("href") || "#" : "#";
      const boards = rows.map((tr) => {
        const fid = tr.id.replace("fid_", "");
        const titleA = qs(`#fn_${fid}`, tr) || qs("h3 a", tr);
        if (!titleA) return null;
        const iconSrc = qs("td.icon img", tr)?.getAttribute("src") || "";
        const hasNew = /new\.gif/i.test(iconSrc);
        const isLocked = /lock\.gif/i.test(iconSrc);
        const todayRaw = qs("span.s3", tr)?.textContent || "";
        const todayCount = todayRaw.replace(/[()\s]/g, "");
        const descEl = qs(`#desc_${fid}`, tr);
        const descHtml = descEl ? descEl.innerHTML.trim() : "";
        const subs = qsa('th > div a[href*="fid-"]', tr).map((sa) => ({
          name: sa.textContent.trim(),
          href: sa.getAttribute("href") || "#",
          fid: parseFidFromHref(sa.getAttribute("href") || "")
        })).filter((s) => s.name && s.fid !== fid);
        const cells = qsa(":scope > td, :scope > th", tr);
        const statsText = (cells[2]?.textContent || "").replace(/\s+/g, " ").trim();
        const lastCell = cells[3];
        const lastA = lastCell ? qs('a[href*="read.php"], a.a2', lastCell) : null;
        const lastMeta = lastCell ? qs("span.gray2, span.f10", lastCell)?.textContent.trim() || "" : "";
        const authOnly = !lastA && /认证论坛/.test(lastCell?.textContent || "");
        return {
          fid,
          name: titleA.textContent.trim(),
          href: titleA.getAttribute("href") || "#",
          hasNew,
          isLocked,
          todayCount: todayCount && todayCount !== "0" ? todayCount : "",
          descHtml,
          subs,
          statsText,
          lastTitle: lastA ? lastA.textContent.trim() : "",
          lastHref: lastA ? lastA.getAttribute("href") || "#" : "",
          lastMeta,
          authOnly
        };
      }).filter(Boolean);
      categories.push({ title, href, boards });
    });
    const friendLinks = [];
    const friendBox = mainTs.find((b) => /友情链接/.test(b.textContent || ""));
    if (friendBox) {
      qsa("a[href]", friendBox).forEach((a) => {
        const name = a.textContent.trim();
        const href = a.getAttribute("href") || "";
        if (name && href && !/^javascript:/i.test(href)) {
          friendLinks.push({ name, href });
        }
      });
    }
    return { notices, feeds, categories, friendLinks };
  }
  function extractSubForums(doc = document) {
    const childTbody = qs("#cate_children", doc);
    if (!childTbody) return [];
    const subCards = [];
    const seenFids = /* @__PURE__ */ new Set();
    const parseScope = (scopeEl, isCellMode) => {
      const titleA = qs("h2 a, h3 a", scopeEl);
      if (!titleA) return null;
      const href = titleA.getAttribute("href") || "#";
      const fid = parseFidFromHref(href) || titleA.textContent.trim();
      if (seenFids.has(fid)) return null;
      seenFids.add(fid);
      const iconSrc = qs('td.icon img, img[src*="new.gif"], img[src*="old.gif"], img[src*="lock.gif"]', scopeEl)?.getAttribute("src") || "";
      const hasNew = /new\.gif/i.test(iconSrc);
      const isLocked = /lock\.gif/i.test(iconSrc);
      const todayRaw = qs("span.s3", scopeEl)?.textContent.replace(/[()\s]/g, "") || "";
      const titleCell = titleA.closest("th, td") || scopeEl;
      const descEl = qs('.smalltxt, [id^="desc_"], p, span.gray', titleCell);
      let descHtml = descEl && descEl.innerHTML.trim() ? descEl.innerHTML.trim() : "";
      if (!descHtml) {
        const clone = titleCell.cloneNode(true);
        qsa('h2, h3, span.s3, .smalltxt, a[href*="fid"]', clone).forEach((n) => n.remove());
        const plain = clone.textContent.replace(/子版块\s*[:：]?/g, "").replace(/\s+/g, " ").trim();
        if (plain.length > 1) descHtml = escapeHtml(plain);
      }
      const nestedSubs = qsa('a[href*="thread.php?fid-"], a[href*="thread_new.php?fid-"]', titleCell).filter((a) => a !== titleA && a.textContent.trim()).map((a) => ({ name: a.textContent.trim(), href: a.getAttribute("href") || "#" }));
      let statsText = "";
      let lastA = null;
      let lastMeta = "";
      if (!isCellMode) {
        const statsTd = qs("td.f10, td.y-style.f10", scopeEl);
        if (statsTd) statsText = statsTd.textContent.replace(/\s+/g, " ").trim();
        lastA = qsa('a[href*="read.php"], a.a2', scopeEl).find((a) => a !== titleA) || null;
        if (lastA) {
          const lastCell = lastA.closest("th, td");
          lastMeta = lastCell ? qs("span.gray2, span.f10", lastCell)?.textContent.trim() || "" : "";
        }
      } else {
        const statsSpan = qs(".f10, .gray", scopeEl);
        if (statsSpan && statsSpan !== descEl && /\d/.test(statsSpan.textContent)) {
          statsText = statsSpan.textContent.replace(/\s+/g, " ").trim();
        }
        lastA = qs('a[href*="read.php"], a.a2', scopeEl);
      }
      return {
        fid,
        name: titleA.textContent.trim(),
        href,
        hasNew,
        isLocked,
        todayCount: todayRaw && todayRaw !== "0" ? todayRaw : "",
        descHtml,
        nestedSubs,
        statsText,
        lastTitle: lastA ? lastA.textContent.trim() : "",
        lastHref: lastA ? lastA.getAttribute("href") || "#" : "",
        lastMeta
      };
    };
    const rows = qsa("tr.tr3", childTbody);
    (rows.length ? rows : qsa("tr", childTbody)).forEach((tr) => {
      const directCells = qsa(":scope > td, :scope > th", tr);
      const h2Cells = directCells.filter((c) => qs("h2 a", c));
      if (h2Cells.length >= 2) {
        h2Cells.forEach((cell) => {
          const item = parseScope(cell, true);
          if (item) subCards.push(item);
        });
      } else {
        const item = parseScope(tr, false);
        if (item) subCards.push(item);
      }
    });
    return subCards;
  }
  function extractForumHeaderData(doc = document, crumbsInfo = null, isWall = false) {
    const crumbs = crumbsInfo || extractBreadcrumbs(doc);
    const forumCrumb = crumbs.crumbs[crumbs.crumbs.length - 1];
    const title = forumCrumb ? forumCrumb.text : (doc.title || "").split("-")[0].trim();
    const postBtnA = qs("#td_post", doc)?.closest("a") || qs('a[href^="post.php?fid-"]', doc);
    let listHref = "";
    let wallHref = "";
    if (crumbs.modeLink) {
      if (isWall) {
        wallHref = typeof location !== "undefined" ? location.href : "#";
        listHref = crumbs.modeLink.href;
      } else {
        listHref = typeof location !== "undefined" ? location.href : "#";
        wallHref = crumbs.modeLink.href;
      }
    }
    let shortcutFid = "";
    let shortcutOrigA = null;
    if (crumbs.shortcutNode) {
      shortcutOrigA = qs("a", crumbs.shortcutNode);
      const onclickAttr = shortcutOrigA?.getAttribute("onclick") || "";
      shortcutFid = (onclickAttr.match(/fid=(\d+)/i) || [])[1] || parseFidFromHref(typeof location !== "undefined" ? location.href : "");
    }
    const noticeEl = qs("#cate_thread #tab_1", doc) || qs("#tab_1", doc) || qs("div.gonggao", doc);
    const subForums = extractSubForums(doc);
    const filterChips = qsa(".threadlist li", doc).map((li) => {
      const a = qs("a", li);
      if (!a) return null;
      return {
        text: a.textContent.trim(),
        href: a.getAttribute("href") || "#",
        active: li.classList.contains("current")
      };
    }).filter(Boolean);
    const sortForm = qs('form[action*="thread.php"]', doc);
    const readlogBtn = qs("#readlog", doc);
    return {
      title,
      isWall,
      postHref: postBtnA ? postBtnA.getAttribute("href") || "" : "",
      listHref,
      wallHref,
      shortcutFid,
      shortcutOrigA,
      rssHref: crumbs.rssHref,
      noticeEl: noticeEl && noticeEl.textContent.trim() ? noticeEl : null,
      subForums,
      filterChips,
      sortForm,
      readlogBtn
    };
  }
  function parseThreadRow(tr) {
    if (!tr || isAdElement(tr)) return null;
    const cells = qsa(":scope > td, :scope > th", tr);
    if (cells.length < 4) return null;
    const iconCell = cells[0];
    const titleCell = cells[1];
    const authorCell = cells[2];
    const statCell = cells[3];
    const lastCell = cells[4] || null;
    const titleA = qs('h3 a[href*="read.php"]', titleCell) || qs('a[id^="a_ajax_"]', titleCell) || qs("h3 a", titleCell) || qs('a[href*="read.php"]', titleCell) || qs('a[href*="notice.php"]', titleCell);
    if (!titleA) return null;
    const href = titleA.getAttribute("href") || "#";
    const tid = parseTidFromHref(href);
    const rawTitle = titleA.textContent.replace(/\s+/g, " ").trim();
    if (!rawTitle) return null;
    const parsed = parseSmartTitle(rawTitle);
    const iconSrc = (qs("img", iconCell)?.getAttribute("src") || "").toLowerCase();
    const isNotice = /anc\.gif/.test(iconSrc) || /notice\.php/i.test(href) || /论坛公告/.test(titleCell.textContent);
    const isSticky = /headtopic|topichd|top\./.test(iconSrc);
    const isLocked = /lock/.test(iconSrc);
    const isDigest = /digest/.test(iconSrc) || !!qs('img[src*="digest"]', titleCell);
    const isHot = /hot/.test(iconSrc);
    const typeA = qsa('a.s8, a[href*="-type-"]', titleCell).find((a) => a !== titleA);
    const typeTag = typeA ? typeA.textContent.replace(/^\[|\]$/g, "").trim() : "";
    const hasImg = !!qs('img[src*="img.gif"]', titleCell);
    const hasAtt = !!qs('img[src*="file.gif"], img[src*="att"]', titleCell);
    const isNew = !!qs('img[src*="new.gif"]', titleCell);
    const pageLinks = qsa(".tpage a", titleCell).map((a) => ({
      label: a.textContent.trim(),
      href: a.getAttribute("href") || "#"
    }));
    const authorA = qs("a", authorCell);
    const authorName = authorA ? authorA.textContent.trim() : authorCell.textContent.replace(/\s+/g, " ").trim();
    const authorHref = authorA ? authorA.getAttribute("href") || "" : "";
    const dateText = qs(".f10, .gray2, div", authorCell)?.textContent.trim() || "";
    const statRaw = (statCell?.textContent || "").replace(/\s+/g, " ").trim();
    const statM = statRaw.match(/(\d+)\s*\/\s*(\d+)/);
    const replies = statM ? parseInt(statM[1], 10) : parseInt(statRaw, 10) || 0;
    const views = statM ? parseInt(statM[2], 10) : 0;
    let lastTime = "";
    let lastHref = "";
    let lastAuthor = "";
    if (lastCell) {
      const la = qs("a", lastCell);
      if (la) {
        lastTime = la.textContent.trim();
        lastHref = la.getAttribute("href") || "";
      }
      const byM = lastCell.textContent.match(/by[:：]\s*(.+)$/i);
      if (byM) lastAuthor = byM[1].trim();
    }
    let statusTone = "normal";
    let statusIcon = "forum";
    if (isNotice) {
      statusTone = "notice";
      statusIcon = "campaign";
    } else if (isSticky) {
      statusTone = "pin";
      statusIcon = "push_pin";
    } else if (isLocked) {
      statusTone = "lock";
      statusIcon = "lock";
    } else if (isDigest) {
      statusTone = "digest";
      statusIcon = "star";
    } else if (isHot || replies >= 30) {
      statusTone = "hot";
      statusIcon = "bolt";
    }
    return {
      tid,
      href,
      rawTitle,
      cleanTitle: parsed.clean,
      tags: parsed.tags,
      typeTag,
      isNotice,
      isSticky,
      isPinned: isNotice || isSticky,
      isLocked,
      isDigest,
      isHot,
      hasImg,
      hasAtt,
      isNew,
      pageLinks,
      authorName,
      authorHref,
      dateText,
      replies,
      views,
      lastTime,
      lastHref,
      lastAuthor,
      statusTone,
      statusIcon,
      filterText: `${rawTitle} ${typeTag} ${authorName} ${lastAuthor}`.toLowerCase()
    };
  }
  function extractThreadListData(doc = document, ignoreSelector = "") {
    const table = qs("#ajaxtable", doc);
    const pinned = [];
    const normals = [];
    const pag = extractPagination(doc, ignoreSelector);
    if (table) {
      const rows = qsa("tr", table);
      const hasDivider = rows.some((r) => r.classList.contains("tr2") && /普通主题/.test(r.textContent || ""));
      let inNormal = !hasDivider;
      for (const tr of rows) {
        if (tr.classList.contains("tr2")) {
          if (/普通主题/.test(tr.textContent || "")) inNormal = true;
          continue;
        }
        if (!tr.classList.contains("tr3")) continue;
        const item = parseThreadRow(tr);
        if (!item) continue;
        if (!inNormal || item.isPinned) pinned.push(item);
        else normals.push(item);
      }
    }
    return {
      pinned,
      normals,
      pagination: pag,
      nextPageHref: pag?.nextHref || ""
    };
  }
  function extractThreadWallData(doc = document, ignoreSelector = "") {
    const pinned = [];
    qsa("#ajaxtable tr.tr3", doc).forEach((tr) => {
      const item = parseThreadRow(tr);
      if (item) pinned.push(item);
    });
    const wallImages = [];
    const cards = [];
    qsa("#wall .stream li.dcsns-li", doc).forEach((li) => {
      const titleA = qs(".section-title a", li);
      if (!titleA) return;
      const href = titleA.getAttribute("href") || "#";
      const tid = parseTidFromHref(href);
      const imgSrc = qs(".section-text img", li)?.getAttribute("src") || "";
      const isNoImg = !imgSrc || /noimageavailble/i.test(imgSrc);
      let imgIndex = -1;
      if (!isNoImg) {
        imgIndex = wallImages.length;
        wallImages.push(imgSrc);
      }
      const parsed = parseSmartTitle(titleA.textContent);
      const textWrap = qs(".section-text", li);
      const statsM = textWrap ? textWrap.textContent.match(/回复\/人气[:：]\s*([\d]+\s*\/\s*[\d]+)/) : null;
      const authorA = qs(".section-intro a", li);
      const dateTd = qsa(".section-intro td", li)[1];
      cards.push({
        tid,
        href,
        imgSrc,
        isNoImg,
        imgIndex,
        parsed,
        statsStr: statsM ? statsM[1].replace(/\s+/g, "") : "",
        authorName: authorA ? authorA.textContent.trim() : "",
        authorHref: authorA ? authorA.getAttribute("href") || "#" : "",
        dateStr: dateTd ? dateTd.textContent.trim() : "",
        filterText: `${parsed.raw} ${authorA ? authorA.textContent : ""}`.toLowerCase()
      });
    });
    return {
      pinned,
      cards,
      wallImages,
      pagination: extractPagination(doc, ignoreSelector)
    };
  }
  function parseReplyTarget(subjectText, threadTitle = "") {
    const raw = String(subjectText || "").replace(/\s+/g, " ").trim();
    if (!raw) return null;
    const cleanThread = String(threadTitle || "").replace(/\s+/g, " ").trim();
    const withoutRe = raw.replace(/^Re:\s*/i, "").trim();
    if (!withoutRe || cleanThread && withoutRe === cleanThread) return null;
    const floorReply = withoutRe.match(/^回\s*([^\s(（]+)\s*[（(]([^)）]+)[)）]\s*(?:的帖子|的贴子)?$/i) || withoutRe.match(/^回\s*([^\s(（]+)\s*[（(]([^)）]+)[)）]/i);
    if (floorReply) {
      return {
        isReplyToFloor: true,
        floor: floorReply[1].trim(),
        author: floorReply[2].trim(),
        raw: withoutRe
      };
    }
    const simpleFloorReply = withoutRe.match(/^回(?:复)?\s*(\d+\s*楼|B\d+F?|GF|楼主)\s*(?:的帖子|的贴子)?$/i);
    if (simpleFloorReply) {
      return {
        isReplyToFloor: true,
        floor: simpleFloorReply[1].replace(/\s+/g, ""),
        author: "",
        raw: withoutRe
      };
    }
    return {
      isReplyToFloor: false,
      floor: "",
      author: "",
      raw: withoutRe
    };
  }
  function extractReadData(doc = document, ignoreSelector = "") {
    const subjectH1 = qs("#subject_tpc", doc);
    const rawTitle = subjectH1 ? subjectH1.textContent.trim() : (doc.title || "").split("|")[0].split("-")[0].trim();
    const parsedTitle = parseSmartTitle(rawTitle);
    const prevThreadHref = qs('a[href*="goto-previous"]', doc)?.getAttribute("href") || "";
    const nextThreadHref = qs('a[href*="goto-next"]', doc)?.getAttribute("href") || "";
    const newPostHref = (qs("#td_post", doc)?.closest("a") || qs('a[href^="post.php?fid-"]', doc))?.getAttribute("href") || "";
    const replyPageHref = qs('a[href*="post.php?action-reply"]', doc)?.getAttribute("href") || "";
    const printHref = qs('.h2 a[href*="/simple/"]', doc)?.getAttribute("href") || "";
    const opOnlyHref = qs('.tiptop a[href*="read.php?tid-"][href*="-uid-"]', doc)?.getAttribute("href") || "";
    const tid = parseTidFromHref(typeof location !== "undefined" ? location.href : "") || qs('input[name="tid"]', doc)?.value || "";
    const allImages = [];
    const floors = [];
    let opAuthorName = "";
    qsa("table.js-post", doc).forEach((tbl, idx) => {
      const tpcContent = qs('.tpc_content [id^="read_"]', tbl);
      if (!tpcContent) return;
      const pid = tpcContent.id.replace("read_", "");
      const isOP = pid === "tpc";
      const prevAnchor = tbl.parentElement?.previousElementSibling;
      const anchorName = prevAnchor && prevAnchor.tagName === "A" && prevAnchor.getAttribute("name") || pid;
      const authorLink = qs('th.r_two div[align="center"] a', tbl) || qs("th.r_two strong a", tbl) || qs('th.r_two a[href*="u.php"]', tbl);
      const authorName = authorLink ? authorLink.textContent.trim() : "匿名用户";
      const authorHref = authorLink ? authorLink.getAttribute("href") || "" : "";
      if (isOP) opAuthorName = authorName;
      const avatarSrc = qs(".user-pic img", tbl)?.getAttribute("src") || "";
      const showFace = qs('[id^="showface_"]', tbl);
      const floorText = qs(".tiptop a.s3", tbl)?.textContent.trim() || (isOP ? "GF" : `B${idx}F`);
      const timeText = qs(".tiptop span.fl.gray", tbl)?.textContent.trim() || "";
      const bianjiEl = qs(".tiptop .bianji", tbl);
      const editOrigA = qs('.tiptop .bianji a[href*="action-modify"], .tiptop a[id^="modify_"], a[href*="post.php?action-modify"]', tbl);
      const editHref = editOrigA ? editOrigA.getAttribute("href") || "" : "";
      const bianjiActions = bianjiEl ? qsa("a[href]", bianjiEl).filter((a) => a !== editOrigA).map((a) => ({ text: a.textContent.trim(), href: a.getAttribute("href") || "#", origA: a })).filter((a) => a.text) : [];
      let bianjiText = "";
      if (bianjiEl) {
        const clone = bianjiEl.cloneNode(true);
        qsa("a", clone).forEach((a) => a.remove());
        bianjiText = clone.textContent.replace(/[\s|｜]+/g, " ").trim();
      }
      const onlyAuthorHref = qs('.tiptop .fr a[href*="-uid-"]', tbl)?.getAttribute("href") || "";
      const peacemakers = qsa(".apeacemaker", tbl);
      const tdEl = qs(`#td_${pid}`, tbl);
      const floorSubjectEl = qs(`#subject_${pid}`, tbl) || (pid !== "tpc" ? qs('[id^="subject_"]', tbl) : null) || (tdEl ? qsa("h1, .h1, .tpc_title", tdEl).find((n) => !n.closest?.(".tpc_content")) : null);
      const floorSubject = floorSubjectEl ? floorSubjectEl.textContent.replace(/\s+/g, " ").trim() : "";
      const replyTarget = !isOP ? parseReplyTarget(floorSubject, rawTitle) : null;
      const contentBox = qs(`#td_${pid} .tpc_content`, tbl) || tpcContent.parentElement;
      const floorImages = [];
      if (contentBox) {
        qsa("img", contentBox).forEach((img) => {
          const src = img.getAttribute("data-original-src") || img.getAttribute("src") || "";
          if (!src || /smile\//i.test(src)) return;
          const imgIdx = allImages.length;
          allImages.push(src);
          floorImages.push({ img, src, imgIdx });
        });
      }
      const buyBlocks = contentBox ? qsa("h6.quote.jumbotron", contentBox).map((hq) => {
        const text = qs("span", hq)?.textContent.trim() || hq.textContent.trim();
        const origBtn = qs('input[type="button"], button', hq);
        const onclickCode = origBtn?.getAttribute("onclick") || "";
        const hasBuyAction = Boolean(origBtn || /location\.href\s*=/.test(hq.innerHTML));
        return { node: hq, text, origBtn, onclickCode, hasBuyAction };
      }) : [];
      const markEl = qs(`#mark_${pid}`, tbl) || qs("div.tips.tal", tbl);
      const commentEl = qs(`#comment_${pid}`, tbl);
      floors.push({
        pid,
        idx,
        isOP,
        isSameAuthorAsOP: Boolean(opAuthorName && authorName === opAuthorName),
        anchorName,
        authorName,
        authorHref,
        avatarSrc,
        showFace,
        floorText,
        timeText,
        bianjiText,
        editHref,
        editOrigA,
        bianjiActions,
        onlyAuthorHref,
        peacemakers,
        floorSubject,
        replyTarget,
        contentBox,
        floorImages,
        buyBlocks,
        markEl: markEl && markEl.textContent.trim() ? markEl : null,
        commentEl: commentEl && commentEl.textContent.trim() ? commentEl : null,
        replyOrigA: qs(".readbot .huifu a", tbl),
        quoteOrigA: qs(".readbot .yinyong a", tbl),
        favorOrigA: qs(".readbot .shou a", tbl),
        shareOrigA: qs(`#recommend_${pid}`, doc)
      });
    });
    const quickReplyForm = qs('form[name="FORM"]', doc);
    return {
      rawTitle,
      parsedTitle,
      tid,
      prevThreadHref,
      nextThreadHref,
      newPostHref,
      replyPageHref,
      printHref,
      opOnlyHref,
      pagination: extractPagination(doc, ignoreSelector),
      allImages,
      floors,
      quickReplyForm
    };
  }
  function extractPostData(doc = document, crumbsInfo = null) {
    const form = qs('form[name="FORM"]', doc);
    const crumbs = crumbsInfo || extractBreadcrumbs(doc);
    const actionVal = qs('input[name="action"]', form)?.value || "new";
    const modeTitle = actionVal === "reply" ? "发表回复" : actionVal === "modify" ? "编辑帖子" : "发表新主题";
    const forumCrumb = crumbs.crumbs[crumbs.crumbs.length - 1];
    return {
      form,
      actionVal,
      modeTitle,
      forumName: forumCrumb ? forumCrumb.text : "",
      backHref: forumCrumb ? forumCrumb.href : "index.php",
      postRuleEl: qs("#postrule", form || doc),
      previewForm: qs('form[name="preview"]', doc)
    };
  }
  function extractUserSpaceData(doc = document, userCtx = {}) {
    const profileName = (qs("#u-top h1.u-h1, h1.u-h1", doc)?.textContent || "").replace(/\s+/g, " ").trim() || userCtx.username || "个人中心";
    const avatarSrc = qs("#u-portrait img.pic, #u-portrait img", doc)?.getAttribute("src") || userCtx.avatar || "images/face/none.gif";
    const honorEl = qs("#honor", doc);
    const setHonorEl = qs("#sethonor", doc);
    const actions = [];
    const seen = /* @__PURE__ */ new Set();
    qsa("#u-sidebar a[href]", doc).forEach((a) => {
      const text = a.textContent.replace(/\s+/g, " ").trim();
      const href = a.getAttribute("href") || "#";
      if (!text || seen.has(href) || /u\.php$/i.test(href)) return;
      seen.add(href);
      actions.push({ text, href });
    });
    const statLines = htmlToLines(qs("#u-sidebar", doc)).filter((l) => /(UID|等级|级别|发帖|威望|SP币|HP|注册|最后登录)/i.test(l)).slice(0, 6);
    const tabs = qsa("#u-top-nav ul li a", doc).map((a) => {
      const li = a.closest("li");
      return {
        text: a.textContent.trim(),
        href: a.getAttribute("href") || "#",
        active: Boolean(li && (li.classList.contains("current") || li.id === "current"))
      };
    });
    return {
      profileName,
      avatarSrc,
      honorEl,
      setHonorEl,
      actions,
      statLines,
      tabs,
      uMain: qs("#u-contentmain", doc),
      uSide: qs("#u-contentside", doc),
      uProfileMain: qs("#u-profile, .u-content-66", doc),
      uProfileSide: qs("#u-profile-s, .u-content-33", doc),
      uContent: qs("#u-content", doc)
    };
  }
  function extractSettingsCenterData(doc = document, crumbsInfo = null, routeType = "profile") {
    const crumbs = crumbsInfo || extractBreadcrumbs(doc);
    const search = typeof location !== "undefined" ? location.search || "" : "";
    const menuItems = qsa("#set-menu a[href]", doc).map((a) => {
      const li = a.closest("li");
      const href = a.getAttribute("href") || "#";
      const active = Boolean(
        li && li.classList.contains("current") || a.classList.contains("current") || search && href.includes(search)
      );
      return { text: a.textContent.trim(), href, active };
    });
    const contentWrap = qs("#set-content-wrap", doc) || qs("#set-content", doc);
    const currentNav = qs("#set-menu li.current a", doc)?.textContent.trim() || "";
    const crumbTitle = crumbs.crumbs[crumbs.crumbs.length - 1]?.text || "";
    const writeHref = qs('#set-menu a[href*="write"], #set-menu a[href*="post"]', doc)?.getAttribute("href") || "message.php?action-write.html";
    const metaByRoute = {
      message: { title: "短消息中心", desc: "收发站内私信、系统通知与消息管理", icon: "mail", actionLabel: "发送短消息", actionHref: writeHref },
      userpay: { title: "积分与钱包管理", desc: "查看 SP币 / HP / 魄 余额、充值转账与积分日志", icon: "coins", actionLabel: "返回设置中心", actionHref: "profile.php" },
      profile: { title: currentNav || (crumbTitle && crumbTitle !== "设置首页" ? crumbTitle : "账号与设置中心"), desc: "管理个人资料、签名头像、论坛偏好、权限与积分转换", icon: "settings", actionLabel: "个人中心", actionHref: "u.php" }
    };
    return {
      ...metaByRoute[routeType] || metaByRoute.profile,
      menuItems,
      contentWrap,
      hasSplit: Boolean(contentWrap && qs(".set-content-left", contentWrap) && qs(".set-content-right", contentWrap))
    };
  }
  function extractTasksData(doc = document) {
    const outerTable = qs("#main table", doc);
    const sideBoxes = outerTable ? qsa('td[width="20%"] .t', outerTable) : [];
    const introBox = sideBoxes.find((b) => /功能简介/.test(b.textContent || ""));
    const opsBox = sideBoxes.find((b) => /操作/.test(b.textContent || ""));
    const copyBox = sideBoxes.find((b) => /版权/.test(b.textContent || ""));
    const introLines = introBox ? htmlToLines(qs("tr:last-child, .f_one", introBox) || introBox).filter((l) => !/功能简介/.test(l)) : [];
    const curHref = typeof location !== "undefined" ? location.href : "";
    const opsTabs = opsBox ? qsa("a[href]", opsBox).map((a) => {
      const href = a.getAttribute("href") || "#";
      const cleanHref = href.replace(/\.html\.html$/i, ".html");
      const isBold = Boolean(qs("b, strong", a) || a.closest("b, strong"));
      return {
        text: a.textContent.trim(),
        href: cleanHref,
        active: isBold || curHref && curHref.includes(cleanHref)
      };
    }) : [];
    const rightTd = outerTable ? qsa(":scope > tbody > tr > td, :scope > tr > td", outerTable).find((td) => td.getAttribute("width") !== "20%") : null;
    const taskBox = rightTd ? qs(".t", rightTd) : null;
    const taskRows = taskBox ? qsa("tr.f_one, tr.tr3", taskBox) : [];
    const tasks = [];
    for (let i = 0; i < taskRows.length; i++) {
      const row = taskRows[i];
      if (qs("td.li", row)) continue;
      const cells = qsa(":scope > td, :scope > th", row);
      if (cells.length < 3) continue;
      const iconSrc = qs("img", cells[0])?.getAttribute("src") || "";
      const infoCell = cells[1];
      const rewardCell = cells[2];
      const actionCell = cells[3] || cells[cells.length - 1];
      const rawInfo = infoCell.textContent.replace(/\s+/g, " ").trim();
      const title = qs("b, strong, a", infoCell)?.textContent.trim() || rawInfo.split(/\s+/)[0] || "";
      if (!title) continue;
      const popMatch = rawInfo.match(/人气\s*[:：]\s*(\d+)/);
      const validText = qs("font", infoCell)?.textContent.trim() || "";
      let descText = "";
      const nextRow = taskRows[i + 1];
      if (nextRow && !qs("td.li", nextRow)) {
        const nextCells = qsa(":scope > td, :scope > th", nextRow);
        if (nextCells.length <= 2) {
          descText = nextRow.textContent.replace(/\s+/g, " ").trim();
          i++;
        }
      }
      const rewardText = rewardCell ? rewardCell.textContent.replace(/\s+/g, " ").trim() : "";
      tasks.push({
        title,
        iconSrc,
        popularity: popMatch ? `人气 ${popMatch[1]}` : "",
        validity: validText,
        descText,
        rewardText,
        actionCell,
        filterText: `${title} ${descText} ${rewardText}`.toLowerCase()
      });
    }
    const copyLines = copyBox ? htmlToLines(copyBox).filter((l) => l !== "版权") : [];
    return {
      introLines,
      opsTabs,
      tasks,
      emptyText: !tasks.length && rightTd ? rightTd.textContent.replace(/\s+/g, " ").trim() : "",
      copyLines
    };
  }
  function extractSearchResultsData(doc = document, crumbsInfo = null, ignoreSelector = "") {
    const table = qs("#main .t table", doc) || qs("#main table", doc);
    const rows = [];
    if (table) {
      qsa("tr", table).forEach((tr) => {
        if (tr.classList.contains("tr2") || tr.classList.contains("h") || qs("th.h", tr) || isAdElement(tr)) return;
        const cells = qsa(":scope > td, :scope > th", tr);
        if (cells.length < 5) return;
        const statusSrc = (qs("img", cells[0])?.getAttribute("src") || "").toLowerCase();
        const titleA = qs('a[href*="read.php"]', cells[1]) || qs("h3 a", cells[1]) || qs("a", cells[1]);
        if (!titleA) return;
        const rawTitle = titleA.textContent.replace(/\s+/g, " ").trim();
        const parsed = parseSmartTitle(rawTitle);
        const forumA = qs("a", cells[2]);
        const forumName = forumA ? forumA.textContent.trim() : cells[2].textContent.trim();
        const forumHref = forumA ? forumA.getAttribute("href") || "#" : "";
        const authorA = qs("a", cells[3]);
        const authorName = authorA ? authorA.textContent.trim() : cells[3].textContent.replace(/\s+/g, " ").trim();
        const replies = parseInt(cells[4]?.textContent.trim() || "0", 10) || 0;
        const views = cells[5] ? parseInt(cells[5].textContent.trim(), 10) || 0 : 0;
        const lastInfo = cells[6] ? cells[6].textContent.replace(/\s+/g, " ").replace(/\s*by\s*[:：]\s*/i, " · by ").trim() : "";
        let statusTone = "normal";
        let statusIcon = "forum";
        if (/lock/.test(statusSrc)) {
          statusTone = "lock";
          statusIcon = "lock";
        } else if (/top|head/.test(statusSrc)) {
          statusTone = "pin";
          statusIcon = "push_pin";
        } else if (/digest/.test(statusSrc)) {
          statusTone = "digest";
          statusIcon = "star";
        } else if (/hot/.test(statusSrc) || replies >= 20) {
          statusTone = "hot";
          statusIcon = "bolt";
        }
        rows.push({
          href: titleA.getAttribute("href") || "#",
          rawTitle,
          parsed,
          forumName,
          forumHref,
          authorName,
          replies,
          views,
          lastInfo,
          statusTone,
          statusIcon,
          filterText: `${rawTitle} ${forumName} ${authorName}`.toLowerCase()
        });
      });
    }
    const crumbs = crumbsInfo || extractBreadcrumbs(doc);
    return {
      title: crumbs.crumbs[crumbs.crumbs.length - 1]?.text || "搜索结果",
      rows,
      pagination: extractPagination(doc, ignoreSelector)
    };
  }
  function extractAuthData(doc = document) {
    const form = qs('form[name="login"]', doc) || qs('form[name="register"]', doc) || qs("#main > form", doc);
    const isRegister = Boolean(form && form.getAttribute("name") === "register");
    return { form, isRegister };
  }
  function extractRedirectData(doc = document) {
    const refreshMeta = qs('meta[http-equiv="refresh"]', doc)?.getAttribute("content") || "";
    const metaUrlMatch = refreshMeta.match(/url\s*=\s*([^;\s'"]+)/i);
    const links = qsa("a[href]", doc);
    const targetLink = links.find((a) => /跳转|点击这里|返回/.test(a.textContent || "")) || links.find((a) => /(?:read|thread|u|message|profile|userpay|plugin)\.php/i.test(a.getAttribute("href") || "")) || links.find((a) => {
      const h = a.getAttribute("href") || "";
      return h && !/^index\.php$/i.test(h) && !/^javascript:/i.test(h);
    });
    const targetHref = metaUrlMatch && metaUrlMatch[1] || targetLink?.getAttribute("href") || "index.php";
    const rawBox = qs("center div", doc) || qs("center", doc) || doc.body;
    const lines = htmlToLines(rawBox).filter((l) => l && !/提示信息/.test(l) && !/如果您的浏览器/.test(l));
    return {
      targetHref,
      statusTitle: lines[0] || "操作已完成",
      statusSub: lines.slice(1).join(" · ") || "正在为您跳转到目标页面..."
    };
  }

  // src/themes/fluent2/overlays.js
  var toastTimer = null;
  function showToast(msg) {
    let bar = qs("#sp-fl2-toast");
    if (!bar) {
      bar = el("div", { id: "sp-fl2-toast", className: "fl-toast", role: "status" });
      document.body.appendChild(bar);
    }
    bar.textContent = msg;
    bar.classList.add("is-open");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => bar.classList.remove("is-open"), 2500);
  }
  var popovers = /* @__PURE__ */ new Set();
  function closeAllPopovers() {
    popovers.forEach((p) => p.classList.remove("is-open"));
  }
  function openPopoverNear(pop, anchor) {
    closeAllPopovers();
    popovers.add(pop);
    pop.classList.add("is-open");
    const r = anchor.getBoundingClientRect();
    const pw = pop.offsetWidth || 220;
    const ph = pop.offsetHeight || 160;
    pop.style.left = `${Math.min(window.innerWidth - pw - 12, Math.max(12, r.left))}px`;
    pop.style.top = `${r.bottom + ph + 10 > window.innerHeight ? Math.max(12, r.top - ph - 8) : r.bottom + 6}px`;
  }
  var Lightbox = {
    images: [],
    idx: 0,
    root: null,
    imgEl: null,
    counterEl: null,
    openLink: null,
    ensure() {
      if (this.root) return;
      this.imgEl = el("img", { referrerpolicy: "no-referrer", alt: "Preview" });
      this.imgEl.addEventListener("click", () => this.imgEl.classList.toggle("is-zoomed"));
      this.counterEl = el("span", { style: "font-size:13px;font-weight:600;font-family:var(--fl-font-mono);color:#fff;" });
      this.openLink = el("a", { className: "fl-icon-btn", target: "_blank", rel: "noopener", style: "color:#fff;", title: "打开原图", html: icon("open_new") });
      this.root = el("div", { className: "fl-lightbox", id: "sp-fl2-lightbox" }, [
        this.imgEl,
        el("div", { className: "fl-lightbox-bar" }, [
          el("button", { type: "button", className: "fl-icon-btn", style: "color:#fff;", html: icon("chevron_left"), onClick: () => this.step(-1) }),
          this.counterEl,
          el("button", { type: "button", className: "fl-icon-btn", style: "color:#fff;", html: icon("chevron_right"), onClick: () => this.step(1) }),
          this.openLink,
          el("button", { type: "button", className: "fl-icon-btn", style: "color:#fff;", html: icon("close"), onClick: () => this.close() })
        ])
      ]);
      this.root.addEventListener("click", (e) => {
        if (e.target === this.root) this.close();
      });
      document.body.appendChild(this.root);
    },
    open(list, index = 0) {
      if (!list?.length) return;
      this.ensure();
      this.images = list;
      this.idx = Math.max(0, Math.min(index, list.length - 1));
      this.sync();
      this.root.classList.add("is-open");
    },
    step(d) {
      if (!this.images.length) return;
      this.idx = (this.idx + d + this.images.length) % this.images.length;
      this.sync();
    },
    sync() {
      const src = this.images[this.idx];
      this.imgEl.classList.remove("is-zoomed");
      this.imgEl.src = src;
      this.openLink.href = src;
      this.counterEl.textContent = `${this.idx + 1} / ${this.images.length}`;
    },
    close() {
      this.root?.classList.remove("is-open");
    },
    isOpen() {
      return Boolean(this.root?.classList.contains("is-open"));
    }
  };
  function renderPagination(pag) {
    if (!pag) return null;
    const nav = el("nav", { className: "fl-pagination", "aria-label": "分页" });
    const push = (label, href, cur = false) => {
      nav.appendChild(cur ? el("span", { className: "fl-page-btn is-current", text: label }) : el("a", { className: "fl-page-btn", href, text: label }));
    };
    if (pag.prevHref) push("上一页", pag.prevHref);
    if (pag.currentPage > 3 && pag.buildPageUrl(1)) push("首页", pag.buildPageUrl(1));
    pag.items.forEach((it) => {
      if (!/^[«»<>]+$/.test(it.label)) push(it.label, it.href, it.current);
    });
    if (pag.totalPages > 0 && pag.currentPage < pag.totalPages - 2 && pag.buildPageUrl(pag.totalPages)) push("末页", pag.buildPageUrl(pag.totalPages));
    if (pag.nextHref) push("下一页", pag.nextHref);
    if (pag.goTemplate || pag.summary) {
      const jump = el("div", { className: "fl-page-jump" });
      if (pag.summary) jump.appendChild(el("span", { text: pag.summary }));
      if (pag.goTemplate) {
        const inp = el("input", { type: "number", min: "1", max: String(pag.totalPages || 9999), placeholder: "页" });
        const go = () => {
          const n = parseInt(inp.value, 10);
          if (!n || n < 1 || pag.totalPages && n > pag.totalPages) {
            showToast(`页码范围 1–${pag.totalPages || 9999}`);
            return;
          }
          location.href = pag.buildPageUrl(n);
        };
        inp.addEventListener("keydown", (e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            go();
          }
        });
        jump.appendChild(inp);
        jump.appendChild(el("button", { type: "button", className: "fl-btn", text: "跳转", onClick: go }));
      }
      nav.appendChild(jump);
    }
    return nav;
  }
  function createSettingsDrawer(onClose) {
    const seg = (key, opts) => {
      const wrap = el("div", { style: "display:flex;gap:6px;flex-wrap:wrap;" });
      const buttons = [];
      opts.forEach(({ val, label }) => {
        const btn = el("button", {
          type: "button",
          className: `fl-btn ${store.get(key) === val ? "fl-btn-accent" : ""}`,
          dataset: { val },
          style: "flex:1;",
          text: label,
          onClick: () => {
            store.set(key, val);
            applyThemeAttrs();
          }
        });
        buttons.push(btn);
        wrap.appendChild(btn);
      });
      store.onChange((_, changedKey) => {
        if (changedKey === key || changedKey === "*") {
          const cur = store.get(key);
          buttons.forEach((b) => b.classList.toggle("fl-btn-accent", b.dataset.val === cur));
        }
      });
      return wrap;
    };
    const swatchRow = el("div", { className: "fl-swatch-row" });
    FL2_ACCENTS.forEach((a) => {
      const btn = el("button", {
        type: "button",
        className: `fl-swatch ${store.get("accent") === a.id ? "is-active" : ""}`,
        title: a.name,
        style: `background:${a.swatch};`,
        html: store.get("accent") === a.id ? icon("check") : "",
        onClick: () => {
          store.set("accent", a.id);
          applyThemeAttrs();
          qsa(".fl-swatch", swatchRow).forEach((s, i) => {
            const act = FL2_ACCENTS[i].id === a.id;
            s.classList.toggle("is-active", act);
            s.innerHTML = act ? icon("check") : "";
          });
          showToast(`Bloom 强调色：${a.name}`);
        }
      });
      swatchRow.appendChild(btn);
    });
    const makeToggle = (key, label) => {
      const btn = el("button", {
        type: "button",
        className: `fl-btn ${store.get(key) ? "fl-btn-accent" : ""}`,
        style: "flex:1;",
        text: label,
        onClick: () => {
          const next = !store.get(key);
          store.set(key, next);
          applyThemeAttrs();
          btn.className = `fl-btn ${next ? "fl-btn-accent" : ""}`;
        }
      });
      return btn;
    };
    return el("aside", { className: "fl-settings-drawer", id: "sp-fl2-settings", "aria-label": "Win11 设置抽屉" }, [
      el("div", { style: "display:flex;align-items:center;justify-content:space-between;" }, [
        el("strong", { text: "Fluent 2 外观设置", style: "font-size:16px;" }),
        el("button", { type: "button", className: "fl-icon-btn", html: icon("close"), onClick: onClose })
      ]),
      el("div", { className: "fl-setting-card" }, [
        el("span", { text: "颜色模式", style: "font-size:12px;font-weight:600;color:var(--fl-text-secondary);" }),
        seg("colorMode", [{ val: "auto", label: "跟随系统" }, { val: "light", label: "浅色" }, { val: "dark", label: "深色" }])
      ]),
      el("div", { className: "fl-setting-card" }, [
        el("span", { text: "Bloom Mica 强调色", style: "font-size:12px;font-weight:600;color:var(--fl-text-secondary);" }),
        swatchRow
      ]),
      el("div", { className: "fl-setting-card" }, [
        el("span", { text: "界面密度", style: "font-size:12px;font-weight:600;color:var(--fl-text-secondary);" }),
        seg("density", [{ val: "comfortable", label: "舒适" }, { val: "compact", label: "紧凑" }])
      ]),
      el("div", { className: "fl-setting-card" }, [
        el("span", { text: "看帖字号", style: "font-size:12px;font-weight:600;color:var(--fl-text-secondary);" }),
        seg("fontSize", [{ val: "small", label: "小" }, { val: "medium", label: "中" }, { val: "large", label: "大" }])
      ]),
      el("div", { className: "fl-setting-card" }, [
        el("span", { text: "布局与折叠", style: "font-size:12px;font-weight:600;color:var(--fl-text-secondary);" }),
        el("div", { style: "display:flex;gap:8px;" }, [
          makeToggle("wideMode", "宽屏画布"),
          makeToggle("collapseNoticeByDefault", "折叠公告"),
          makeToggle("collapsePinnedByDefault", "折叠置顶")
        ])
      ])
    ]);
  }

  // src/shared/ajax.js
  function getVerifyHash(doc = document) {
    const inp = qs('input[name="verify"]', doc);
    if (inp?.value) return inp.value.trim();
    const a = qs('a[href*="verify-"], a[href*="verify="]', doc);
    const href = a?.getAttribute("href") || "";
    const m = href.match(/verify[-=]([a-z0-9]+)/i);
    if (m) return m[1];
    const html = doc?.documentElement?.innerHTML || "";
    const hm = html.match(/verifyhash\s*=\s*['"]([a-z0-9]+)['"]/i);
    return hm ? hm[1] : "";
  }
  function parseAjaxText(raw) {
    if (!raw) return "";
    const cdata = raw.match(/<!\[CDATA\[([\s\S]*?)\]\]>/i);
    const body = cdata ? cdata[1] : raw;
    return body.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  }
  function toSameOriginUrl(relOrAbs) {
    if (!relOrAbs) return "";
    try {
      const hasHttpLoc = typeof location !== "undefined" && /^https?:$/i.test(location.protocol);
      const base = hasHttpLoc ? `${location.origin}${location.pathname.replace(/[^/]*$/, "")}` : "https://south-plus.net/";
      const u = new URL(relOrAbs, base);
      if (hasHttpLoc && u.origin !== location.origin) {
        return `${location.origin}${u.pathname}${u.search}${u.hash}`;
      }
      return u.href;
    } catch (_) {
      return relOrAbs;
    }
  }
  function classifyFavorResponse(txt, httpOk = true) {
    const clean = String(txt || "").trim();
    if (/未登录|没有登录|请先登录|请登录|失败|错误|非法|无权|没有权限|不存在|无法|不能/.test(clean)) {
      return { ok: false, message: clean || "收藏请求未生效，请先登录" };
    }
    if (/已收藏|已经收藏|重复/.test(clean)) {
      return { ok: true, duplicate: true, message: clean || "该主题已在收藏夹中" };
    }
    if (/成功|收藏/.test(clean)) {
      return { ok: true, duplicate: false, message: clean || "已加入个人收藏" };
    }
    return { ok: false, message: clean || (httpOk ? "收藏请求未生效，请先登录" : "收藏请求失败") };
  }
  async function favorThread(tid, { onNotify, onDone } = {}) {
    if (!tid) return false;
    const verify = getVerifyHash();
    const url = toSameOriginUrl(`pw_ajax.php?action=favor&tid=${encodeURIComponent(tid)}${verify ? `&verify=${encodeURIComponent(verify)}` : ""}&nowtime=${Date.now()}`);
    try {
      const res = await fetch(url, { credentials: "include" });
      const txt = parseAjaxText(await res.text());
      const result = classifyFavorResponse(txt, res.ok);
      if (result.ok) {
        onDone?.(true);
        onNotify?.(result.message);
        return true;
      }
      onNotify?.(result.message);
      return false;
    } catch (_) {
      onNotify?.("网络异常，收藏失败");
      return false;
    }
  }
  async function toggleForumShortcut(fid, origAnchor, { onNotify, onDone } = {}) {
    if (origAnchor && typeof origAnchor.onclick === "function") {
      try {
        origAnchor.click();
        onDone?.(true);
        onNotify?.("已触发版块收藏切换");
        return true;
      } catch (_) {
      }
    }
    if (!fid) return false;
    const verify = getVerifyHash();
    const url = toSameOriginUrl(`pw_ajax.php?action=shortcut&fid=${encodeURIComponent(fid)}${verify ? `&verify=${encodeURIComponent(verify)}` : ""}&nowtime=${Date.now()}`);
    try {
      const res = await fetch(url, { credentials: "include" });
      const txt = parseAjaxText(await res.text());
      onDone?.(true);
      onNotify?.(txt || "已更新常用版块");
      return true;
    } catch (_) {
      onNotify?.("版块收藏操作失败");
      return false;
    }
  }
  function cleanFeedTitle(txt) {
    return String(txt || "").replace(/^[\s●•·]+/, "").trim();
  }
  function parseDocumentWriteFeed(scriptText) {
    const items = [];
    const seen = /* @__PURE__ */ new Set();
    const normalized = String(scriptText || "").replace(/\\(["'])/g, "$1");
    const tmp = typeof document !== "undefined" ? document.createElement("textarea") : null;
    for (const m of normalized.matchAll(/<a\s+[^>]*href=(?:['"]([^'"]+)['"]|([^\s>]+))[^>]*>([\s\S]*?)<\/a>/gi)) {
      const href = m[1] || m[2] || "";
      const raw = m[3] || "";
      const stripped = raw.replace(/<[^>]+>/g, "");
      const title = cleanFeedTitle(tmp ? (tmp.innerHTML = stripped, tmp.value) : stripped);
      if (!title || !href) continue;
      const key = parseTidFromHref(href) || href;
      if (seen.has(key)) continue;
      seen.add(key);
      items.push({ title, href, meta: "" });
    }
    return items;
  }
  var FEEDS_CACHE_KEY = "sp_shared_feeds_v2";
  function writeFeedsSessionCache(mapObj) {
    try {
      sessionStorage.setItem(FEEDS_CACHE_KEY, JSON.stringify({ ts: Date.now(), data: mapObj }));
    } catch (_) {
    }
  }
  async function loadExpandedFeedItems(feedState, maxCount = 16) {
    const merged = [];
    const byKey = /* @__PURE__ */ new Map();
    const upsert = (item) => {
      if (!item?.title) return;
      const key = parseTidFromHref(item.href) || item.href;
      const existing = byKey.get(key);
      if (!existing) {
        const entry = { title: item.title, href: item.href, meta: item.meta || "" };
        byKey.set(key, entry);
        merged.push(entry);
      } else if (/\.\.$/.test(existing.title) && item.title.length > existing.title.length && !/\.\.$/.test(item.title)) {
        existing.title = item.title;
      }
    };
    try {
      if (feedState.scriptSrc) {
        const expandedSrc = toSameOriginUrl(
          feedState.scriptSrc.replace(/num=\d+/i, `num=${maxCount}`).replace(/length=\d+/i, "length=96")
        );
        const res = await fetch(expandedSrc, { credentials: "include" });
        if (res.ok) {
          parseDocumentWriteFeed(await res.text()).forEach(upsert);
        }
      }
    } catch (_) {
    }
    (feedState.initialItems || []).forEach(upsert);
    if (merged.length < 8 && feedState.boardHref) {
      try {
        const res = await fetch(toSameOriginUrl(feedState.boardHref), { credentials: "include" });
        if (res.ok) {
          const doc = new DOMParser().parseFromString(await res.text(), "text/html");
          const rows = qsa("#ajaxtable tr", doc);
          let inNormal = !rows.some((r) => r.classList.contains("tr2") && /普通主题/.test(r.textContent));
          for (const tr of rows) {
            if (tr.classList.contains("tr2")) {
              if (/普通主题/.test(tr.textContent)) inNormal = true;
              continue;
            }
            if (!tr.classList.contains("tr3") || !inNormal || isAdElement(tr)) continue;
            const cells = qsa(":scope > td, :scope > th", tr);
            if (cells.length < 4) continue;
            const titleA = qs("h3 a", cells[1]) || qs("a", cells[1]);
            if (!titleA) continue;
            const author = qs("a", cells[2])?.textContent.trim() || "";
            const stat = cells[3]?.textContent.replace(/\s+/g, " ").trim() || "";
            upsert({
              title: cleanFeedTitle(titleA.textContent),
              href: titleA.getAttribute("href") || "#",
              meta: [author, stat].filter(Boolean).join(" · ")
            });
            if (merged.length >= maxCount) break;
          }
        }
      } catch (_) {
      }
    }
    return merged.slice(0, maxCount);
  }
  var FEEDS_CACHE_TTL = 5 * 60 * 1e3;
  var FEEDS_REVALIDATE_MS = 30 * 1e3;
  function createFeedsController(feeds, onChange) {
    let cachedTs = 0;
    let cached = {};
    try {
      const raw = sessionStorage.getItem(FEEDS_CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Date.now() - parsed.ts < FEEDS_CACHE_TTL && parsed.data) {
          cachedTs = parsed.ts;
          cached = parsed.data;
        }
      }
    } catch (_) {
    }
    const itemsById = /* @__PURE__ */ new Map();
    const readyIds = /* @__PURE__ */ new Set();
    feeds.forEach((f) => {
      if (Array.isArray(cached[f.id]) && cached[f.id].length >= 6) {
        itemsById.set(f.id, cached[f.id]);
        readyIds.add(f.id);
      } else {
        itemsById.set(f.id, f.initialItems || []);
      }
    });
    const prefetchTargets = (targets) => {
      if (!targets.length) return;
      Promise.all(targets.map(async (f) => {
        const full = await loadExpandedFeedItems(f, 16);
        if (full.length) {
          itemsById.set(f.id, full);
          readyIds.add(f.id);
        }
      })).then(() => {
        const snap = {};
        itemsById.forEach((val, key) => {
          if (readyIds.has(key)) snap[key] = val;
        });
        if (Object.keys(snap).length) writeFeedsSessionCache(snap);
        onChange?.();
      }).catch(() => {
      });
    };
    const coldTargets = feeds.filter((f) => !readyIds.has(f.id) && f.scriptSrc);
    if (coldTargets.length) {
      prefetchTargets(coldTargets);
    } else if (Date.now() - cachedTs > FEEDS_REVALIDATE_MS) {
      prefetchTargets(feeds.filter((f) => f.scriptSrc));
    }
    return {
      getItems(feedId, overviewLimit = 5) {
        const list = itemsById.get(feedId) || [];
        return overviewLimit > 0 ? list.slice(0, overviewLimit) : list;
      },
      isReady(feedId) {
        return readyIds.has(feedId);
      }
    };
  }

  // src/themes/fluent2/pages.js
  var SHELL_SEL = "#sp-fl2-shell";
  var renderTags = (tags = []) => tags.map((t) => el("span", { className: `fl-badge fl-badge-${t.tone}`, text: t.label }));
  function renderBoardCard(b) {
    const subs = b.subs || b.nestedSubs || [];
    return el("article", {
      className: "fl-board-card fl-reveal",
      dataset: { filterText: `${b.name} ${subs.map((s) => s.name).join(" ")}`.toLowerCase() }
    }, [
      el("div", { style: "display:flex;align-items:flex-start;justify-content:space-between;gap:10px;" }, [
        el("div", { style: "display:flex;align-items:flex-start;gap:10px;min-width:0;" }, [
          el("div", { className: `fl-board-tile ${b.hasNew ? "has-new" : ""}`, html: icon(b.isLocked ? "lock" : "forum") }),
          el("div", { style: "min-width:0;" }, [
            el("a", { className: "fl-board-title", href: b.href, text: b.name }),
            b.descHtml ? el("div", { className: "fl-board-desc", html: b.descHtml }) : null
          ])
        ]),
        b.todayCount ? el("span", { className: "fl-badge fl-badge-primary", text: `今日 +${b.todayCount}` }) : null
      ]),
      subs.length ? el("div", { className: "fl-sub-wrap" }, subs.map((s) => el("a", { className: "fl-sub-chip", href: s.href, text: s.name }))) : null,
      b.statsText || b.lastTitle || b.authOnly ? el("div", { className: "fl-board-foot" }, [
        el("span", { text: b.statsText || (b.authOnly ? "认证论坛" : ""), style: "flex-shrink:0;" }),
        b.lastTitle ? el("div", { className: "fl-board-last", title: b.lastTitle }, [
          el("a", { href: b.lastHref, text: b.lastTitle }),
          b.lastMeta ? el("span", { text: ` · ${b.lastMeta}` }) : null
        ]) : null
      ]) : null
    ]);
  }
  function renderThreadRow(item) {
    return el("article", { className: "fl-thread-row", dataset: { filterText: item.filterText } }, [
      el("div", { className: `fl-thread-status is-${item.statusTone}`, html: icon(item.statusIcon) }),
      el("div", { className: "fl-thread-main" }, [
        el("div", { className: "fl-thread-title-line" }, [
          item.typeTag ? el("span", { className: "fl-badge fl-badge-secondary", text: item.typeTag }) : null,
          el("a", { className: "fl-thread-title", href: item.href, text: item.cleanTitle }),
          item.isNew ? el("span", { className: "fl-badge fl-badge-danger", text: "NEW" }) : null,
          ...renderTags(item.tags.slice(0, 4)),
          ...item.pageLinks.slice(0, 4).map((p) => el("a", { className: "fl-sub-chip", href: p.href, text: p.label }))
        ]),
        el("div", { className: "fl-thread-meta" }, [
          item.authorHref ? el("a", { href: item.authorHref, text: item.authorName }) : el("span", { text: item.authorName }),
          item.dateText ? el("span", { text: `· ${item.dateText}` }) : null,
          item.lastTime ? el("span", { text: `· 最新 ${item.lastTime}${item.lastAuthor ? ` (${item.lastAuthor})` : ""}` }) : null
        ])
      ]),
      el("div", { className: "fl-thread-stats" }, [
        el("span", { className: "fl-badge fl-badge-primary", text: `回复 ${item.replies}` }),
        item.views ? el("span", { className: "fl-badge fl-badge-neutral", text: `人气 ${item.views}` }) : null
      ])
    ]);
  }
  function renderIndexPage(mount, userCtx) {
    const data = extractIndexData();
    mount.appendChild(el("section", { className: "fl-hero fl-reveal" }, [
      el("div", {}, [
        el("h1", { className: "fl-hero-title", text: userCtx.loggedIn ? `欢迎回来，${userCtx.username}` : "欢迎来到 南+ South Plus" }),
        el("p", { className: "fl-hero-sub", text: userCtx.onlineText ? `Microsoft Fluent 2 现代社区工作台 · ${userCtx.onlineText}` : "Microsoft Fluent 2 现代社区工作台" })
      ]),
      el("div", { style: "display:flex;gap:8px;flex-wrap:wrap;" }, [
        el("a", { className: "fl-btn fl-btn-accent", href: "search2.php?orderway-postdate-asc-desc-newatc-1.html", html: `${icon("bolt")}<span>最新帖子</span>` }),
        el("a", { className: "fl-btn", href: "job.php?action-sign.html", html: `${icon("check")}<span>标记已读</span>` }),
        el("a", { className: "fl-btn", href: "plugin.php?H_name-tasks.html", html: `${icon("task")}<span>社区任务</span>` })
      ])
    ]));
    const kpis = [
      { label: "今日发帖", val: userCtx.statsToday, icon: "bolt", tone: "azure" },
      { label: "昨日发帖", val: userCtx.statsYesterday, icon: "history", tone: "teal" },
      { label: "最高日", val: userCtx.statsMax, icon: "star", tone: "amber" },
      { label: "总主题", val: userCtx.statsTopics, icon: "list", tone: "indigo" },
      { label: "总帖子", val: userCtx.statsPosts, icon: "forum", tone: "violet" },
      { label: "注册会员", val: userCtx.statsMembers, icon: "person", tone: "emerald" }
    ].filter((k) => Boolean(k.val));
    if (kpis.length) {
      mount.appendChild(el("section", { className: "fl-kpi-grid", "aria-label": "社区数据概览" }, kpis.map((k) => el("div", { className: "fl-kpi-card fl-reveal" }, [
        toneTile(k.icon, k.tone),
        el("div", { className: "fl-kpi-body" }, [
          el("span", { className: "fl-kpi-label", text: k.label }),
          el("span", { className: "fl-kpi-val", text: formatMetric(k.val) })
        ])
      ]))));
    }
    if (data.notices.length) {
      mount.appendChild(el("div", { className: "fl-infobar" }, [
        el("span", { html: icon("campaign"), style: "color:var(--fl-accent);display:inline-flex;" }),
        el("strong", { text: "站点公告" }),
        ...data.notices.map((n) => el("a", { href: n.href, text: n.text }))
      ]));
    }
    if (data.feeds.length) {
      const pivot = el("div", { className: "fl-pivot" }, [el("span", { className: "fl-pivot-ink" })]);
      const grid = el("div", { className: "fl-feeds-grid" });
      let activeTab = "all";
      const syncInk = attachPivotInk(pivot);
      const selectTab = (tabId) => {
        activeTab = tabId;
        qsa(".fl-pivot-tab", pivot).forEach((b) => b.classList.toggle("is-active", b.dataset.tabId === tabId));
        syncInk();
        renderFeeds();
      };
      const renderFeeds = () => {
        grid.innerHTML = "";
        (activeTab === "all" ? data.feeds : data.feeds.filter((f) => f.id === activeTab)).forEach((f) => {
          const list = feedsCtrl.getItems(f.id, activeTab === "all" ? 5 : 15);
          grid.appendChild(el("div", { className: "fl-feed-col" }, [
            el("div", { className: "fl-feed-head" }, [
              el("span", { text: f.title }),
              activeTab === "all" ? el("button", { type: "button", className: "fl-feed-more-btn", text: "更多", onClick: () => selectTab(f.id) }) : el("a", { href: f.boardHref, className: "fl-feed-more-btn", text: "进入版块 ›" })
            ]),
            ...list.map((it, idx) => el("a", { className: "fl-feed-link", href: it.href, target: "_blank", title: it.title }, [
              el("span", { className: "fl-feed-rank", text: String(idx + 1) }),
              el("span", { className: "fl-feed-link-text", text: it.title }),
              it.meta ? el("span", { style: "font-size:11px;color:var(--fl-text-secondary);flex-shrink:0;", text: it.meta }) : null
            ]))
          ]));
        });
      };
      const feedsCtrl = createFeedsController(data.feeds, () => renderFeeds());
      [{ id: "all", title: "四栏总览" }, ...data.feeds].forEach((t) => {
        pivot.appendChild(el("button", {
          type: "button",
          className: `fl-pivot-tab ${t.id === "all" ? "is-active" : ""}`,
          dataset: { tabId: t.id },
          text: t.title,
          onClick: () => selectTab(t.id)
        }));
      });
      renderFeeds();
      mount.appendChild(el("section", { className: "fl-card" }, [pivot, grid]));
    }
    const catTones = ["azure", "teal", "indigo", "violet", "emerald", "amber"];
    data.categories.forEach((cat, idx) => {
      const exp = el("section", { className: "fl-expander" }, [
        el("button", { type: "button", className: "fl-expander-head", onClick: () => exp.classList.toggle("is-collapsed") }, [
          el("span", { style: "display:inline-flex;align-items:center;gap:9px;" }, [
            toneTile("grid", catTones[idx % catTones.length], "fl-tone-sm"),
            el("span", { text: cat.title }),
            el("span", { className: "fl-badge fl-badge-neutral", text: String(cat.boards.length) })
          ]),
          el("span", { className: "fl-expander-chev", html: icon("chevron_down") })
        ]),
        el("div", { className: "fl-expander-body" }, [el("div", { className: "fl-board-grid" }, cat.boards.map(renderBoardCard))])
      ]);
      mount.appendChild(exp);
    });
    if (data.friendLinks.length) {
      mount.appendChild(el("section", { className: "fl-card" }, [
        el("div", { text: "友情链接", style: "font-weight:600;margin-bottom:8px;" }),
        el("div", { className: "fl-sub-wrap" }, data.friendLinks.map((f) => el("a", { className: "fl-sub-chip", href: f.href, target: "_blank", rel: "noopener", text: f.name })))
      ]));
    }
  }
  function renderForumHeader(mount, crumbsInfo, isWall) {
    const hdr = extractForumHeaderData(document, crumbsInfo, isWall);
    const actions = el("div", { style: "display:flex;flex-wrap:wrap;align-items:center;gap:6px;" });
    if (hdr.listHref && hdr.wallHref) {
      actions.appendChild(el("a", { className: `fl-btn ${!isWall ? "fl-btn-accent" : ""}`, href: hdr.listHref, html: `${icon("list")}<span>列表</span>` }));
      actions.appendChild(el("a", { className: `fl-btn ${isWall ? "fl-btn-accent" : ""}`, href: hdr.wallHref, html: `${icon("grid")}<span>图墙</span>` }));
    }
    if (hdr.shortcutOrigA || hdr.shortcutFid) {
      actions.appendChild(el("button", { type: "button", className: "fl-btn", html: `${icon("star")}<span>收藏版块</span>`, onClick: () => toggleForumShortcut(hdr.shortcutFid, hdr.shortcutOrigA, { onNotify: showToast }) }));
    }
    if (hdr.rssHref) actions.appendChild(el("a", { className: "fl-icon-btn", href: hdr.rssHref, target: "_blank", title: "RSS", html: icon("rss") }));
    if (hdr.postHref) actions.appendChild(el("a", { className: "fl-btn fl-btn-accent", href: hdr.postHref, html: `${icon("edit")}<span>发布新帖</span>` }));
    mount.appendChild(el("section", { className: "fl-hero fl-reveal" }, [
      el("div", {}, [el("h1", { className: "fl-hero-title", text: hdr.title }), el("p", { className: "fl-hero-sub", text: isWall ? "WinUI 3 图墙视图" : "WinUI 3 主题列表" })]),
      actions
    ]));
    if (hdr.noticeEl) {
      const exp = el("section", { className: `fl-expander ${store.get("collapseNoticeByDefault") ? "is-collapsed" : ""}` }, [
        el("button", { type: "button", className: "fl-expander-head", onClick: () => exp.classList.toggle("is-collapsed") }, [
          el("span", { style: "display:inline-flex;align-items:center;gap:8px;", html: `${icon("campaign")}<span>版块公告与发帖规范</span>` }),
          el("span", { className: "fl-expander-chev", html: icon("chevron_down") })
        ]),
        el("div", { className: "fl-expander-body fl-post-body" }, [hdr.noticeEl])
      ]);
      mount.appendChild(exp);
    }
    if (hdr.subForums.length) {
      const exp = el("section", { className: "fl-expander" }, [
        el("button", { type: "button", className: "fl-expander-head", onClick: () => exp.classList.toggle("is-collapsed") }, [
          el("span", { style: "display:inline-flex;align-items:center;gap:8px;", html: `${icon("forum")}<span>子版块 (${hdr.subForums.length})</span>` }),
          el("span", { className: "fl-expander-chev", html: icon("chevron_down") })
        ]),
        el("div", { className: "fl-expander-body" }, [el("div", { className: "fl-board-grid" }, hdr.subForums.map(renderBoardCard))])
      ]);
      mount.appendChild(exp);
    }
    if (hdr.filterChips.length || hdr.sortForm) {
      const row = el("div", { className: "fl-toolbar-row" });
      row.appendChild(el("div", { style: "display:flex;flex-wrap:wrap;gap:6px;" }, hdr.filterChips.map((c) => el("a", { className: `fl-btn ${c.active ? "fl-btn-accent" : ""}`, href: c.href, text: c.text }))));
      if (hdr.sortForm) {
        const bar = el("div", { style: "display:flex;gap:6px;flex-wrap:wrap;" });
        qsa("select", hdr.sortForm).forEach((origSel) => {
          const sel = el("select", { className: "fl-select", name: origSel.name });
          qsa("option", origSel).forEach((opt) => {
            const o = el("option", { value: opt.value, text: opt.textContent });
            if (opt.selected) o.selected = true;
            sel.appendChild(o);
          });
          sel.addEventListener("change", () => {
            origSel.value = sel.value;
            hdr.sortForm.submit();
          });
          bar.appendChild(sel);
        });
        if (hdr.readlogBtn) bar.appendChild(el("button", { type: "button", className: "fl-btn", html: `${icon("history")}<span>浏览记录</span>`, onClick: () => hdr.readlogBtn.click() }));
        row.appendChild(bar);
      }
      mount.appendChild(row);
    }
  }
  function renderThreadListPage(mount, crumbsInfo) {
    renderForumHeader(mount, crumbsInfo, false);
    const data = extractThreadListData(document, SHELL_SEL);
    const topPag = renderPagination(data.pagination);
    if (topPag) mount.appendChild(topPag);
    if (data.pinned.length) {
      const collapsed = data.normals.length > 0 && store.get("collapsePinnedByDefault");
      const exp = el("section", { className: `fl-expander ${collapsed ? "is-collapsed" : ""}` }, [
        el("button", { type: "button", className: "fl-expander-head", onClick: () => exp.classList.toggle("is-collapsed") }, [
          el("span", { style: "display:inline-flex;align-items:center;gap:8px;", html: `${icon("push_pin")}<span>置顶与公告 (${data.pinned.length})</span>` }),
          el("span", { className: "fl-expander-chev", html: icon("chevron_down") })
        ]),
        el("div", { className: "fl-expander-body", style: "padding:0;" }, [el("div", {}, data.pinned.map(renderThreadRow))])
      ]);
      mount.appendChild(exp);
    }
    if (data.normals.length) {
      mount.appendChild(el("section", { className: "fl-list-box" }, data.normals.map(renderThreadRow)));
    } else if (data.pinned.length && data.nextPageHref) {
      mount.appendChild(el("div", { className: "fl-card", style: "display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;" }, [
        el("span", { text: "第 1 页仅包含置顶与公告帖。" }),
        el("a", { className: "fl-btn fl-btn-accent", href: data.nextPageHref, text: "前往第 2 页 →" })
      ]));
    } else if (!data.pinned.length) {
      mount.appendChild(el("div", { className: "fl-card", text: "当前版块暂无主题帖。" }));
    }
    const botPag = renderPagination(data.pagination);
    if (botPag) mount.appendChild(botPag);
    return data.pagination;
  }
  function renderThreadWallPage(mount, crumbsInfo) {
    renderForumHeader(mount, crumbsInfo, true);
    const data = extractThreadWallData(document, SHELL_SEL);
    if (data.pinned.length) {
      const exp = el("section", { className: `fl-expander ${store.get("collapsePinnedByDefault") ? "is-collapsed" : ""}` }, [
        el("button", { type: "button", className: "fl-expander-head", onClick: () => exp.classList.toggle("is-collapsed") }, [
          el("span", { style: "display:inline-flex;align-items:center;gap:8px;", html: `${icon("push_pin")}<span>置顶主题 (${data.pinned.length})</span>` }),
          el("span", { className: "fl-expander-chev", html: icon("chevron_down") })
        ]),
        el("div", { className: "fl-expander-body", style: "padding:0;" }, [el("div", {}, data.pinned.map(renderThreadRow))])
      ]);
      mount.appendChild(exp);
    }
    const grid = el("section", { className: `fl-wall-grid ${store.get("wallAspect") === "contain" ? "is-contain" : ""}` });
    const bar = el("div", { style: "display:flex;gap:6px;" });
    [{ v: "cover", l: "裁剪填充" }, { v: "contain", l: "完整比例" }].forEach(({ v, l }) => {
      const btn = el("button", {
        type: "button",
        className: `fl-btn ${store.get("wallAspect") === v ? "fl-btn-accent" : ""}`,
        text: l,
        onClick: () => {
          store.set("wallAspect", v);
          grid.classList.toggle("is-contain", v === "contain");
          qsa("button", bar).forEach((b) => b.classList.toggle("fl-btn-accent", b === btn));
        }
      });
      bar.appendChild(btn);
    });
    mount.appendChild(el("div", { className: "fl-toolbar-row" }, [el("strong", { text: `资源图墙 (${data.cards.length})`, style: "font-size:13px;color:var(--fl-text-secondary);" }), bar]));
    const topPag = renderPagination(data.pagination);
    if (topPag) mount.appendChild(topPag);
    data.cards.forEach((c) => {
      grid.appendChild(el("article", { className: "fl-wall-card", dataset: { filterText: c.filterText } }, [
        el("div", { className: "fl-wall-media" }, [
          c.isNoImg ? el("div", { style: "height:100%;display:flex;align-items:center;justify-content:center;color:var(--fl-text-tertiary);font-size:12px;", text: "暂无封面" }) : el("a", { href: c.href, target: "_blank" }, [el("img", { src: c.imgSrc, loading: "lazy", referrerpolicy: "no-referrer", alt: c.parsed.clean })]),
          el("div", { className: "fl-wall-overlay" }, [
            !c.isNoImg ? el("button", { type: "button", className: "fl-wall-float", html: icon("zoom_in"), onClick: (e) => {
              e.preventDefault();
              Lightbox.open(data.wallImages, c.imgIndex);
            } }) : null,
            c.tid ? el("button", { type: "button", className: "fl-wall-float", html: icon("bookmark"), onClick: (e) => {
              e.preventDefault();
              favorThread(c.tid, { onNotify: showToast });
            } }) : null
          ])
        ]),
        el("div", { className: "fl-wall-body" }, [
          c.parsed.tags.length ? el("div", { style: "display:flex;flex-wrap:wrap;gap:4px;" }, renderTags(c.parsed.tags.slice(0, 4))) : null,
          el("a", { className: "fl-wall-title", href: c.href, target: "_blank", text: c.parsed.clean }),
          el("div", { className: "fl-wall-foot" }, [
            c.authorName ? el("a", { href: c.authorHref, target: "_blank", text: c.authorName }) : el("span"),
            el("span", { text: `${c.statsStr ? `${c.statsStr} · ` : ""}${c.dateStr}` })
          ])
        ])
      ]));
    });
    mount.appendChild(grid);
    const botPag = renderPagination(data.pagination);
    if (botPag) mount.appendChild(botPag);
    return data.pagination;
  }
  function renderReadPage(mount) {
    const data = extractReadData(document, SHELL_SEL);
    const fontWrap = el("div", { style: "display:inline-flex;gap:3px;" });
    const fontBtns = [];
    [{ k: "small", l: "小" }, { k: "medium", l: "中" }, { k: "large", l: "大" }].forEach(({ k, l }) => {
      const btn = el("button", {
        type: "button",
        className: `fl-btn ${store.get("fontSize") === k ? "fl-btn-accent" : "fl-btn-subtle"}`,
        dataset: { val: k },
        text: l,
        onClick: () => {
          store.set("fontSize", k);
          applyThemeAttrs();
        }
      });
      fontBtns.push(btn);
      fontWrap.appendChild(btn);
    });
    store.onChange((_, key) => {
      if (key === "fontSize" || key === "*") {
        const cur = store.get("fontSize");
        fontBtns.forEach((b) => {
          b.className = `fl-btn ${b.dataset.val === cur ? "fl-btn-accent" : "fl-btn-subtle"}`;
        });
      }
    });
    mount.appendChild(el("div", { className: "fl-commandbar", role: "toolbar", "aria-label": "帖子命令栏" }, [
      el("div", { style: "display:flex;flex-wrap:wrap;gap:4px;align-items:center;" }, [
        data.prevThreadHref ? el("a", { className: "fl-btn fl-btn-subtle", href: data.prevThreadHref, html: `${icon("chevron_left")}<span>上一主题</span>` }) : null,
        data.nextThreadHref ? el("a", { className: "fl-btn fl-btn-subtle", href: data.nextThreadHref, html: `<span>下一主题</span>${icon("chevron_right")}` }) : null,
        data.opOnlyHref ? el("a", { className: "fl-btn fl-btn-subtle", href: data.opOnlyHref, html: `${icon("eye")}<span>只看楼主</span>` }) : null,
        data.tid ? el("button", { type: "button", className: "fl-btn fl-btn-subtle", html: `${icon("bookmark")}<span>收藏</span>`, onClick: () => favorThread(data.tid, { onNotify: showToast }) }) : null,
        el("button", {
          type: "button",
          className: "fl-btn fl-btn-subtle",
          html: `${icon("copy")}<span>复制链接</span>`,
          onClick: async () => {
            const ok = await copyText(location.href);
            showToast(ok ? "已复制帖子链接" : "复制失败，请手动复制地址栏");
          }
        }),
        data.printHref ? el("a", { className: "fl-icon-btn", href: data.printHref, title: "打印", html: icon("print") }) : null
      ]),
      el("div", { style: "display:flex;align-items:center;gap:6px;flex-wrap:wrap;" }, [
        fontWrap,
        data.replyPageHref ? el("a", { className: "fl-btn fl-btn-accent", href: data.replyPageHref, html: `${icon("reply")}<span>高级回复</span>` }) : null,
        data.newPostHref ? el("a", { className: "fl-btn", href: data.newPostHref, html: `${icon("edit")}<span>发新帖</span>` }) : null
      ])
    ]));
    mount.appendChild(el("section", { className: "fl-card", style: "display:flex;flex-direction:column;gap:8px;" }, [
      data.parsedTitle.tags.length ? el("div", { style: "display:flex;flex-wrap:wrap;gap:5px;" }, renderTags(data.parsedTitle.tags)) : null,
      el("h1", { className: "fl-hero-title", style: "font-size:clamp(18px,2.1vw,22px);line-height:1.35;", text: data.rawTitle })
    ]));
    const topPag = renderPagination(data.pagination);
    if (topPag) mount.appendChild(topPag);
    const authorPop = el("div", { className: "fl-popover", id: "sp-fl2-author-pop" });
    document.body.appendChild(authorPop);
    const list = el("div", { className: "fl-post-list" });
    data.floors.forEach((f) => {
      f.floorImages.forEach(({ img, imgIdx }) => {
        img.removeAttribute("width");
        img.removeAttribute("height");
        img.removeAttribute("onload");
        img.removeAttribute("onclick");
        img.addEventListener("click", (e) => {
          e.preventDefault();
          Lightbox.open(data.allImages, imgIdx);
        });
      });
      f.buyBlocks.forEach((b) => {
        if (!b.hasBuyAction) {
          b.node.replaceWith(el("div", { className: "fl-buy-card is-unlocked" }, [
            el("div", {}, [el("strong", { text: "资源已解锁 · 已购买" }), el("div", { text: b.text, style: "font-size:12.5px;color:var(--fl-text-secondary);" })]),
            el("span", { className: "fl-badge fl-badge-primary", text: "已购买" })
          ]));
        } else {
          b.node.replaceWith(el("div", { className: "fl-buy-card" }, [
            el("div", {}, [el("strong", { text: "付费资源内容" }), el("div", { text: b.text, style: "font-size:12.5px;color:var(--fl-text-secondary);" })]),
            el("button", {
              type: "button",
              className: "fl-btn fl-btn-accent",
              html: `${icon("coins")}<span>${escapeHtml(b.origBtn?.value || "购买主题")}</span>`,
              onClick: () => {
                const m = b.onclickCode.match(/location\.href\s*=\s*['"]([^'"]+)['"]/);
                if (m) location.href = m[1];
                else b.origBtn?.click();
              }
            })
          ]));
        }
      });
      const avatarBtn = el("button", {
        type: "button",
        className: "fl-avatar-btn",
        title: "查看作者信息",
        onClick: (e) => {
          e.stopPropagation();
          authorPop.innerHTML = "";
          authorPop.appendChild(el("div", { text: f.authorName, style: "font-weight:700;font-size:14.5px;margin-bottom:6px;" }));
          if (f.showFace) {
            const stats = htmlToLines(f.showFace).filter((l) => /^(UID|发帖|SP币|注册时间):/i.test(l));
            if (stats.length) authorPop.appendChild(el("div", { style: "display:flex;flex-wrap:wrap;gap:4px;margin-bottom:8px;" }, stats.map((s) => el("span", { className: "fl-badge fl-badge-neutral", text: s }))));
            qsa(".listread li a", f.showFace).forEach((actA) => {
              authorPop.appendChild(el("button", {
                type: "button",
                className: "fl-menu-item",
                text: actA.parentElement?.getAttribute("title") || actA.textContent.trim(),
                onClick: () => {
                  closeAllPopovers();
                  const h = actA.getAttribute("href");
                  if (h && !h.startsWith("javascript:")) window.open(h, "_blank");
                  else actA.click();
                }
              }));
            });
          } else if (f.authorHref) {
            authorPop.appendChild(el("a", { className: "fl-menu-item", href: f.authorHref, target: "_blank", text: "访问作者主页" }));
          }
          openPopoverNear(authorPop, avatarBtn);
        }
      }, [el("img", { src: f.avatarSrc || "images/face/none.gif", alt: f.authorName, referrerpolicy: "no-referrer" })]);
      list.appendChild(el("article", { className: `fl-post-card ${f.isOP ? "is-op" : ""}`, id: `sp-floor-${f.anchorName}` }, [
        el("header", { className: "fl-post-head" }, [
          el("div", { style: "display:flex;align-items:center;gap:10px;" }, [
            avatarBtn,
            el("div", {}, [
              el("div", { style: "display:flex;align-items:center;gap:6px;" }, [
                f.authorHref ? el("a", { href: f.authorHref, target: "_blank", text: f.authorName, style: "font-weight:700;" }) : el("strong", { text: f.authorName }),
                f.isOP ? el("span", { className: "fl-badge fl-badge-primary", text: "楼主" }) : null
              ]),
              el("div", { text: `${f.timeText}${f.bianjiText ? ` · ${f.bianjiText}` : ""}`, style: "font-size:12px;color:var(--fl-text-secondary);" })
            ])
          ]),
          el("span", { className: "fl-badge fl-badge-neutral", text: f.floorText })
        ]),
        createReplyBanner(f.replyTarget, data.floors, "fl-reply-banner", icon("reply")),
        el("div", { className: "fl-post-body" }, [f.contentBox]),
        f.markEl ? el("div", { style: "margin:0 20px 12px;padding:10px 12px;border-radius:6px;background:var(--fl-subtle);font-size:12.5px;" }, [f.markEl]) : null,
        f.commentEl ? el("div", { style: "margin:0 20px 12px;padding:10px 12px;border-radius:6px;background:var(--fl-subtle);font-size:12.5px;" }, [f.commentEl]) : null,
        el("footer", { className: "fl-post-foot" }, [
          el("div", { style: "display:flex;gap:5px;flex-wrap:wrap;" }, [
            f.replyOrigA ? el("button", {
              type: "button",
              className: "fl-btn",
              html: `${icon("reply")}<span>回复</span>`,
              onClick: () => triggerFloorReply(f, data.quickReplyForm, qs("#sp-fl2-qreply"), { onNotify: showToast, onTarget: qreplyTarget.update })
            }) : null,
            createActionLink(f.quoteOrigA, "fl-btn fl-btn-subtle", `${icon("quote")}<span>引用</span>`),
            f.editHref ? el("a", { className: "fl-btn", href: f.editHref, html: `${icon("edit")}<span>编辑</span>` }) : null,
            ...(f.bianjiActions || []).map((act) => createActionLink(act.origA, "fl-btn fl-btn-subtle", "", act.text)),
            f.favorOrigA ? el("button", { type: "button", className: "fl-btn fl-btn-subtle", html: `${icon("bookmark")}<span>收藏</span>`, onClick: () => favorThread(data.tid, { onNotify: showToast }) }) : null
          ]),
          el("div", { style: "display:flex;gap:5px;align-items:center;" }, [
            f.onlyAuthorHref ? el("a", { className: "fl-sub-chip", href: f.onlyAuthorHref, text: "只看该作者" }) : null,
            ...f.peacemakers.map((pm) => {
              pm.classList.add("fl-sub-chip");
              return pm;
            })
          ])
        ])
      ]));
    });
    mount.appendChild(list);
    const botPag = renderPagination(data.pagination);
    if (botPag) mount.appendChild(botPag);
    const qreplyTarget = createQreplyTargetBar(data.quickReplyForm, { barCls: "fl-qreply-target", btnCls: "fl-icon-btn", closeIconHtml: icon("close") });
    if (data.quickReplyForm) {
      const ta = qs("textarea", data.quickReplyForm);
      ta?.addEventListener("keydown", (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
          e.preventDefault();
          data.quickReplyForm.requestSubmit?.() || data.quickReplyForm.submit();
        }
      });
      mount.appendChild(el("section", { className: "fl-native-host", id: "sp-fl2-qreply" }, [
        el("div", { style: "display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;" }, [
          el("strong", { text: "快速回复", style: "font-size:15px;" }),
          el("span", { className: "fl-kbd", text: "Ctrl/⌘ + Enter 提交" })
        ]),
        qreplyTarget.bar,
        data.quickReplyForm
      ]));
    }
    requestAnimationFrame(() => scrollToHashFloor());
    window.addEventListener("hashchange", () => scrollToHashFloor());
    return data.pagination;
  }
  function renderPostPage(mount, crumbsInfo) {
    const data = extractPostData(document, crumbsInfo);
    if (!data.form) {
      renderGenericPage(mount);
      return;
    }
    mount.appendChild(el("section", { className: "fl-hero" }, [
      el("div", {}, [el("h1", { className: "fl-hero-title", text: data.forumName ? `${data.modeTitle} · ${data.forumName}` : data.modeTitle })]),
      el("a", { className: "fl-btn", href: data.backHref, html: `${icon("chevron_left")}<span>返回版块</span>` })
    ]));
    if (data.postRuleEl) mount.appendChild(el("div", { className: "fl-infobar" }, [data.postRuleEl]));
    const card = el("section", { className: "fl-native-host" }, [data.form]);
    if (data.previewForm) card.appendChild(data.previewForm);
    mount.appendChild(card);
  }
  function renderUserPage(mount, userCtx) {
    const data = extractUserSpaceData(document, userCtx);
    const honorRow = el("div", { style: "display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:4px;font-size:12.5px;color:var(--fl-text-secondary);" });
    if (data.honorEl) honorRow.appendChild(data.honorEl);
    if (data.setHonorEl) {
      data.setHonorEl.classList.add("fl-sub-chip");
      honorRow.appendChild(data.setHonorEl);
    }
    mount.appendChild(el("section", { className: "fl-hero" }, [
      el("div", { style: "display:flex;align-items:center;gap:14px;" }, [
        el("img", { src: data.avatarSrc, alt: data.profileName, referrerpolicy: "no-referrer", style: "width:64px;height:64px;border-radius:10px;object-fit:cover;border:1px solid var(--fl-stroke-strong);" }),
        el("div", {}, [
          el("h1", { className: "fl-hero-title", text: data.profileName }),
          honorRow,
          el("div", { style: "display:flex;flex-wrap:wrap;gap:5px;margin-top:6px;" }, data.statLines.map((l) => el("span", { className: "fl-badge fl-badge-neutral", text: l })))
        ])
      ]),
      el("div", { style: "display:flex;flex-wrap:wrap;gap:6px;" }, data.actions.map((a) => el("a", { className: "fl-btn", href: a.href, text: a.text })))
    ]));
    if (data.tabs.length) {
      const pivot = el("div", { className: "fl-pivot" }, [
        el("span", { className: "fl-pivot-ink" }),
        ...data.tabs.map((t) => el("a", { className: `fl-pivot-tab ${t.active ? "is-active" : ""}`, href: t.href, text: t.text }))
      ]);
      mount.appendChild(pivot);
      attachPivotInk(pivot);
    }
    if (data.uMain && data.uSide) {
      mount.appendChild(el("div", { className: "fl-u-grid" }, [el("div", { className: "fl-native-host" }, [data.uMain]), el("div", { className: "fl-native-host" }, [data.uSide])]));
    } else if (data.uProfileMain || data.uProfileSide) {
      mount.appendChild(el("div", { className: data.uProfileSide ? "fl-u-grid" : "" }, [
        data.uProfileMain ? el("div", { className: "fl-native-host" }, [data.uProfileMain]) : null,
        data.uProfileSide ? el("div", { className: "fl-native-host" }, [data.uProfileSide]) : null
      ]));
    } else if (data.uMain || data.uContent) {
      mount.appendChild(el("div", { className: "fl-native-host" }, [data.uMain || data.uContent]));
    } else renderGenericPage(mount);
  }
  function renderSettingsCenterPage(mount, crumbsInfo, routeType) {
    const data = extractSettingsCenterData(document, crumbsInfo, routeType);
    mount.appendChild(el("section", { className: "fl-hero" }, [
      el("div", {}, [el("h1", { className: "fl-hero-title", text: data.title }), el("p", { className: "fl-hero-sub", text: data.desc })]),
      el("a", { className: "fl-btn fl-btn-accent", href: data.actionHref, text: data.actionLabel })
    ]));
    const host = el("div", { className: "fl-native-host" });
    if (data.contentWrap) host.appendChild(data.contentWrap);
    else renderGenericPage(host);
    if (data.menuItems.length) {
      mount.appendChild(el("div", { className: "fl-settings-grid" }, [
        el("aside", { className: "fl-settings-nav" }, data.menuItems.map((m) => el("a", { className: m.active ? "is-active" : "", href: m.href, text: m.text }))),
        host
      ]));
    } else mount.appendChild(host);
  }
  function renderTasksPage(mount) {
    const data = extractTasksData(document);
    mount.appendChild(el("section", { className: "fl-hero" }, [
      el("div", {}, [el("h1", { className: "fl-hero-title", text: "社区论坛任务" }), el("p", { className: "fl-hero-sub", text: data.introLines[0] || "完成社区指定任务领取 SP 币奖励" })]),
      data.opsTabs.length ? el("div", { style: "display:flex;gap:6px;flex-wrap:wrap;" }, data.opsTabs.map((t) => el("a", { className: `fl-btn ${t.active ? "fl-btn-accent" : ""}`, href: t.href, text: t.text }))) : null
    ]));
    if (data.tasks.length) {
      mount.appendChild(el("section", { className: "fl-task-grid" }, data.tasks.map((t) => {
        const actionHost = el("div", { style: "display:inline-flex;align-items:center;" });
        if (t.actionCell) while (t.actionCell.firstChild) actionHost.appendChild(t.actionCell.firstChild);
        return el("article", { className: "fl-task-card fl-reveal", dataset: { filterText: t.filterText } }, [
          el("div", { style: "display:flex;align-items:flex-start;gap:10px;" }, [
            el("div", { style: "width:46px;height:46px;border-radius:8px;background:var(--fl-subtle);display:flex;align-items:center;justify-content:center;flex-shrink:0;", html: t.iconSrc ? `<img src="${escapeHtml(t.iconSrc)}" alt="" style="width:36px;height:36px;object-fit:contain;">` : icon("task") }),
            el("div", { style: "min-width:0;" }, [
              el("strong", { text: t.title, style: "font-size:14.5px;" }),
              el("div", { style: "display:flex;flex-wrap:wrap;gap:5px;margin-top:4px;" }, [
                t.popularity ? el("span", { className: "fl-badge fl-badge-neutral", text: t.popularity }) : null,
                t.validity ? el("span", { className: "fl-badge fl-badge-primary", text: t.validity }) : null
              ])
            ])
          ]),
          t.descText ? el("div", { text: t.descText, style: "font-size:12.5px;color:var(--fl-text-secondary);" }) : null,
          el("div", { style: "display:flex;align-items:center;justify-content:space-between;margin-top:auto;padding-top:8px;border-top:1px solid var(--fl-stroke);" }, [
            t.rewardText ? el("span", { className: "fl-badge fl-badge-warn", html: `${icon("coins")}<span>${escapeHtml(t.rewardText)}</span>` }) : el("span"),
            actionHost
          ])
        ]);
      })));
    } else mount.appendChild(el("div", { className: "fl-card", text: data.emptyText || "当前分类暂无任务。" }));
  }
  function renderSearchPage(mount) {
    mount.appendChild(el("section", { className: "fl-hero" }, [el("div", {}, [el("h1", { className: "fl-hero-title", text: "全站高级搜索" }), el("p", { className: "fl-hero-sub", text: "也可随时按 Ctrl+K / / 聚焦顶部 AutoSuggestBox" })])]));
    const form = qs('form[name="sF"]');
    if (form) {
      const kw = new URLSearchParams(location.search).get("keyword");
      const kwInp = qs('input[name="keyword"]', form);
      if (kw && kwInp && !kwInp.value) kwInp.value = kw;
      mount.appendChild(el("section", { className: "fl-native-host" }, [form]));
    } else renderGenericPage(mount);
  }
  function renderSearchResultsPage(mount, crumbsInfo) {
    const data = extractSearchResultsData(document, crumbsInfo, SHELL_SEL);
    mount.appendChild(el("section", { className: "fl-hero" }, [
      el("div", {}, [el("h1", { className: "fl-hero-title", text: `${data.title} (${data.rows.length})` })]),
      el("a", { className: "fl-btn", href: "search.php", html: `${icon("search")}<span>高级搜索</span>` })
    ]));
    const topPag = renderPagination(data.pagination);
    if (topPag) mount.appendChild(topPag);
    if (data.rows.length) {
      mount.appendChild(el("section", { className: "fl-list-box" }, data.rows.map((r) => el("article", { className: "fl-thread-row", dataset: { filterText: r.filterText } }, [
        el("div", { className: `fl-thread-status is-${r.statusTone}`, html: icon(r.statusIcon) }),
        el("div", { className: "fl-thread-main" }, [
          el("div", { className: "fl-thread-title-line" }, [
            r.forumName ? el("a", { className: "fl-badge fl-badge-secondary", href: r.forumHref, text: r.forumName }) : null,
            el("a", { className: "fl-thread-title", href: r.href, target: "_blank", text: r.parsed.clean }),
            ...renderTags(r.parsed.tags.slice(0, 3))
          ]),
          el("div", { className: "fl-thread-meta" }, [r.authorName ? el("span", { text: `作者: ${r.authorName}` }) : null, r.lastInfo ? el("span", { text: `· ${r.lastInfo}` }) : null])
        ]),
        el("div", { className: "fl-thread-stats" }, [el("span", { className: "fl-badge fl-badge-primary", text: `回复 ${r.replies}` }), r.views ? el("span", { className: "fl-badge fl-badge-neutral", text: `人气 ${r.views}` }) : null])
      ]))));
    } else mount.appendChild(el("div", { className: "fl-card", text: "未找到符合条件的主题帖。" }));
    const botPag = renderPagination(data.pagination);
    if (botPag) mount.appendChild(botPag);
    return data.pagination;
  }
  function renderAuthPage(mount) {
    const { form, isRegister } = extractAuthData(document);
    const card = el("section", { className: "fl-auth-card fl-card fl-native-host" }, [
      el("div", { style: "display:flex;align-items:center;gap:10px;" }, [
        el("span", { html: brandLogoSvg() }),
        el("h1", { className: "fl-hero-title", text: isRegister ? "注册 南+ South Plus" : "登录 南+ South Plus" })
      ])
    ]);
    if (form) card.appendChild(form);
    else renderGenericPage(card);
    mount.appendChild(card);
  }
  function renderRedirectPage() {
    if (qs("#sp-fl2-redirect")) return;
    const data = extractRedirectData(document);
    Array.from(document.body.children).forEach((ch) => {
      if (ch.tagName !== "SCRIPT") ch.style.display = "none";
    });
    document.body.appendChild(el("div", { id: "sp-fl2-bloom" }, [el("div", { className: "fl-bloom-blob fl-bloom-1" }), el("div", { className: "fl-bloom-blob fl-bloom-2" }), el("div", { className: "fl-bloom-blob fl-bloom-3" })]));
    document.body.appendChild(el("main", { id: "sp-fl2-redirect", className: "fl-status-screen" }, [
      el("div", { className: "fl-status-card fl-card" }, [
        el("div", { style: "width:48px;height:48px;border-radius:10px;background:var(--fl-tint);color:var(--fl-accent);display:inline-flex;align-items:center;justify-content:center;", html: icon("check") }),
        el("h1", { text: data.statusTitle, style: "margin:0;font-size:19px;" }),
        el("p", { text: data.statusSub, style: "margin:0;font-size:13px;color:var(--fl-text-secondary);" }),
        el("div", { style: "display:flex;gap:8px;margin-top:8px;" }, [
          el("a", { className: "fl-btn fl-btn-accent", href: data.targetHref, text: "立即前往 →" }),
          el("a", { className: "fl-btn", href: "index.php", text: "返回首页" })
        ])
      ])
    ]));
  }
  function renderGenericPage(mount) {
    const legacyMain = qs("#main");
    if (!legacyMain) return;
    const host = el("section", { className: "fl-native-host" });
    while (legacyMain.firstChild) host.appendChild(legacyMain.firstChild);
    mount.appendChild(host);
  }

  // src/themes/fluent2/shell.js
  var ROUTE_TITLES = {
    index: "讨论区首页",
    thread_list: "版块主题列表",
    thread_wall: "版块资源图墙",
    read: "主题详情",
    post: "发帖 / 编辑",
    user: "个人中心",
    message: "短消息",
    profile: "账号设置",
    userpay: "积分钱包",
    tasks: "社区任务",
    search: "全站搜索",
    search_results: "搜索结果"
  };
  function mountFluent2Shell(route) {
    if (qs("#sp-fl2-shell")) return;
    if (route.type === "redirect") {
      renderRedirectPage();
      document.documentElement.classList.remove("fl2-loading");
      document.documentElement.classList.add("fl2-ready");
      return;
    }
    document.body.appendChild(el("div", { id: "sp-fl2-bloom" }, [
      el("div", { className: "fl-bloom-blob fl-bloom-1" }),
      el("div", { className: "fl-bloom-blob fl-bloom-2" }),
      el("div", { className: "fl-bloom-blob fl-bloom-3" })
    ]));
    const userCtx = extractUserContext(document, userProfileCache);
    const forumTree = extractForumTree(document, forumTreeCache);
    const crumbsInfo = extractBreadcrumbs(document);
    const shell = el("div", {
      id: "sp-fl2-shell",
      className: store.get("navExpanded") ? "" : "nav-compact"
    });
    const scrim = el("div", { className: "fl-scrim" });
    const closeModals = () => {
      scrim.classList.remove("is-open");
      settingsDrawer.classList.remove("is-open");
      suggestFlyout.classList.remove("is-open");
      shell.classList.remove("nav-mobile-open");
      closeAllPopovers();
    };
    scrim.addEventListener("click", closeModals);
    const settingsDrawer = createSettingsDrawer(closeModals);
    const openSettings = () => {
      closeModals();
      scrim.classList.add("is-open");
      settingsDrawer.classList.add("is-open");
    };
    const toggleNav = () => {
      if (window.innerWidth <= 880) {
        const wasOpen = shell.classList.contains("nav-mobile-open");
        closeModals();
        if (!wasOpen) {
          scrim.classList.add("is-open");
          shell.classList.add("nav-mobile-open");
        }
        return;
      }
      const next = !store.get("navExpanded");
      store.set("navExpanded", next);
      shell.classList.toggle("nav-compact", !next);
    };
    const flatTargets = [];
    forumTree.forEach((cat) => {
      (cat.boards || []).forEach((b) => {
        flatTargets.push({ label: b.name, sub: cat.title, href: b.href });
        (b.subs || []).forEach((s) => flatTargets.push({ label: `${b.name} › ${s.name}`, sub: cat.title, href: s.href }));
      });
    });
    const searchInp = el("input", {
      type: "search",
      placeholder: "搜索帖子或直达版块..."
    });
    const suggestFlyout = el("div", { className: "fl-suggest-flyout" });
    const renderSuggest = (kw = "") => {
      suggestFlyout.innerHTML = "";
      const q = kw.trim().toLowerCase();
      const hits = (q ? flatTargets.filter((t) => `${t.label} ${t.sub}`.toLowerCase().includes(q)) : flatTargets).slice(0, 10);
      if (q) {
        suggestFlyout.appendChild(el("a", { className: "fl-suggest-item", href: `search.php?keyword=${encodeURIComponent(kw.trim())}` }, [
          el("strong", { text: `全站搜索「${kw.trim()}」` }),
          el("span", { className: "fl-badge fl-badge-primary", text: "Enter" })
        ]));
      }
      hits.forEach((h) => {
        suggestFlyout.appendChild(el("a", { className: "fl-suggest-item", href: h.href }, [
          el("span", { text: h.label }),
          el("span", { style: "font-size:11.5px;color:var(--fl-text-secondary);", text: h.sub })
        ]));
      });
      suggestFlyout.classList.toggle("is-open", Boolean(hits.length || q));
    };
    searchInp.addEventListener("focus", () => renderSuggest(searchInp.value));
    searchInp.addEventListener("input", () => {
      const q = searchInp.value.trim().toLowerCase();
      qsa("[data-filter-text]", mainEl).forEach((n) => {
        n.style.display = !q || (n.dataset.filterText || "").includes(q) ? "" : "none";
      });
      renderSuggest(searchInp.value);
    });
    searchInp.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && searchInp.value.trim()) location.href = `search.php?keyword=${encodeURIComponent(searchInp.value.trim())}`;
    });
    const syncThemeBtnIcon = () => {
      const mode = resolveColorMode(store.get("colorMode"));
      themeBtn.innerHTML = icon(mode === "dark" ? "light_mode" : "dark_mode");
    };
    const themeBtn = el("button", {
      type: "button",
      className: "fl-icon-btn",
      title: "切换浅色 / 深色",
      html: icon(resolveColorMode(store.get("colorMode")) === "dark" ? "light_mode" : "dark_mode"),
      onClick: () => {
        const next = resolveColorMode(store.get("colorMode")) === "dark" ? "light" : "dark";
        store.set("colorMode", next);
        applyThemeAttrs();
        syncThemeBtnIcon();
      }
    });
    store.onChange((_, key) => {
      if (key === "colorMode" || key === "*") syncThemeBtnIcon();
    });
    const spText = formatSp(userCtx.sp);
    const titlebar = el("header", { className: "fl-titlebar" }, [
      el("button", {
        type: "button",
        className: "fl-icon-btn",
        title: "折叠 / 展开导航 (B)",
        html: icon("menu"),
        onClick: toggleNav
      }),
      el("a", { className: "fl-brand", href: "index.php", title: "返回 南+ 首页" }, [
        el("span", { html: brandLogoSvg(), style: "display:inline-flex;" }),
        el("span", { text: "南+" }),
        el("span", { className: "fl-brand-sub", text: "South Plus" })
      ]),
      el("span", { className: "fl-title-sep" }),
      el("span", { className: "fl-route-label", text: ROUTE_TITLES[route.type] || "社区工作台" }),
      el("div", { className: "fl-autosuggest-wrap" }, [
        el("div", { className: "fl-autosuggest" }, [
          el("span", { html: icon("search"), style: "color:var(--fl-text-secondary);display:inline-flex;" }),
          searchInp,
          el("span", { className: "fl-kbd", text: "Ctrl K" })
        ]),
        suggestFlyout
      ]),
      el("div", { style: "display:flex;align-items:center;gap:4px;" }, [
        themeBtn,
        el("a", { className: "fl-icon-btn", href: "message.php", title: "短消息", html: icon("mail") }),
        el("button", { type: "button", className: "fl-icon-btn", title: "屏蔽配置", html: icon("shield"), onClick: () => {
          if (!triggerNativePeacemaker()) showToast("当前页面未挂载原站屏蔽面板");
        } }),
        el("button", { type: "button", className: "fl-icon-btn", title: "Fluent 2 设置抽屉", html: icon("settings"), onClick: openSettings }),
        el("a", { className: "fl-user-chip", href: userCtx.userHref, title: userCtx.loggedIn ? `个人空间 · ${userCtx.username}` : "登录 / 注册" }, [
          userCtx.avatar ? el("img", { className: "fl-user-avatar", src: userCtx.avatar, alt: userCtx.username, referrerpolicy: "no-referrer" }) : el("span", { html: icon("person"), style: "display:inline-flex;padding-left:4px;" }),
          el("span", { text: userCtx.loggedIn ? userCtx.username : "登录" }),
          spText ? el("span", { className: "fl-sp-pill", text: spText }) : null
        ])
      ])
    ]);
    const treeWrap = el("div", { className: "fl-tree-wrap" });
    forumTree.forEach((cat) => {
      const det = el("details", { className: "fl-tree-group" }, [
        el("summary", {}, [el("span", { text: `› ${cat.title}` }), el("span", { text: String(cat.boards?.length || 0), style: "font-size:11px;opacity:.7;" })]),
        el("div", { className: "fl-tree-links" }, (cat.boards || []).map((b) => el("a", { href: b.href, text: b.name })))
      ]);
      treeWrap.appendChild(det);
    });
    const quickBoards = userCtx.shortcuts && userCtx.shortcuts.length ? userCtx.shortcuts.slice(0, 6).map((b) => ({ name: b.name, href: b.href, icon: "star" })) : CORE_BOARDS;
    const nav = el("nav", { className: "fl-nav", "aria-label": "NavigationView" }, [
      el("div", { className: "fl-nav-heading", text: "浏览" }),
      el("a", { className: `fl-nav-item ${route.type === "index" ? "is-active" : ""}`, href: "index.php", html: `${icon("home")}<span class="fl-nav-label">讨论区首页</span>` }),
      el("a", { className: `fl-nav-item ${route.type === "search_results" ? "is-active" : ""}`, href: "search2.php?orderway-postdate-asc-desc-newatc-1.html", html: `${icon("bolt")}<span class="fl-nav-label">最新帖子</span>` }),
      el("a", { className: `fl-nav-item ${route.type === "search" ? "is-active" : ""}`, href: "search.php", html: `${icon("search")}<span class="fl-nav-label">全站搜索</span>` }),
      el("a", { className: `fl-nav-item ${route.type === "tasks" ? "is-active" : ""}`, href: "plugin.php?H_name-tasks.html", html: `${icon("task")}<span class="fl-nav-label">社区任务</span>` }),
      el("div", { className: "fl-nav-heading", text: "常用版块" }),
      ...quickBoards.map((b) => el("a", { className: "fl-nav-item", href: b.href, html: `${icon(b.icon || "forum")}<span class="fl-nav-label">${escapeHtml(b.name)}</span>` })),
      forumTree.length ? el("div", { className: "fl-nav-heading", text: "版块目录 (TreeView)" }) : null,
      treeWrap,
      el("div", { className: "fl-nav-heading", text: "个人中心" }),
      el("a", { className: `fl-nav-item ${route.type === "user" ? "is-active" : ""}`, href: userCtx.userHref, html: `${icon("person")}<span class="fl-nav-label">个人主页</span>` }),
      el("a", { className: `fl-nav-item ${route.type === "message" ? "is-active" : ""}`, href: "message.php", html: `${icon("mail")}<span class="fl-nav-label">短消息${userCtx.hasUnreadMsg ? " ●" : ""}</span>` }),
      el("a", { className: `fl-nav-item ${route.type === "profile" ? "is-active" : ""}`, href: "profile.php", html: `${icon("settings")}<span class="fl-nav-label">账号设置</span>` }),
      el("a", { className: `fl-nav-item ${route.type === "userpay" ? "is-active" : ""}`, href: "userpay.php", html: `${icon("coins")}<span class="fl-nav-label">积分钱包${spText ? ` (${escapeHtml(spText)})` : ""}</span>` })
    ]);
    const mainEl = el("main", { className: "fl-main" });
    if (crumbsInfo.crumbs.length && route.type !== "index") {
      const bc = el("nav", { className: "fl-crumbs" });
      crumbsInfo.crumbs.forEach((c, idx) => {
        if (idx > 0) bc.appendChild(el("span", { text: "›" }));
        bc.appendChild(el("a", { href: c.href, className: c.isCurrent ? "is-current" : "", text: c.text }));
      });
      mainEl.appendChild(bc);
    }
    let activePag = null;
    if (route.type === "index") renderIndexPage(mainEl, userCtx);
    else if (route.type === "thread_list") activePag = renderThreadListPage(mainEl, crumbsInfo);
    else if (route.type === "thread_wall") activePag = renderThreadWallPage(mainEl, crumbsInfo);
    else if (route.type === "read") activePag = renderReadPage(mainEl);
    else if (route.type === "post") renderPostPage(mainEl, crumbsInfo);
    else if (route.type === "user") renderUserPage(mainEl, userCtx);
    else if (route.isSettingsCenter) renderSettingsCenterPage(mainEl, crumbsInfo, route.type);
    else if (route.type === "tasks") renderTasksPage(mainEl);
    else if (route.type === "search") renderSearchPage(mainEl);
    else if (route.type === "search_results") activePag = renderSearchResultsPage(mainEl, crumbsInfo);
    else if (route.isAuth) renderAuthPage(mainEl);
    else renderGenericPage(mainEl);
    shell.appendChild(titlebar);
    shell.appendChild(el("div", { className: "fl-body" }, [nav, mainEl]));
    document.body.appendChild(shell);
    document.body.appendChild(scrim);
    document.body.appendChild(settingsDrawer);
    document.addEventListener("click", (e) => {
      closeAllPopovers();
      if (!e.target?.closest?.(".fl-autosuggest-wrap")) suggestFlyout.classList.remove("is-open");
    });
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInp.focus();
        renderSuggest(searchInp.value);
        return;
      }
      if (e.key === "Escape") {
        if (Lightbox.isOpen()) Lightbox.close();
        else closeModals();
        return;
      }
      if (Lightbox.isOpen()) {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          Lightbox.step(-1);
          return;
        }
        if (e.key === "ArrowRight") {
          e.preventDefault();
          Lightbox.step(1);
          return;
        }
      }
      if (isEditableTarget(e.target) || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "/") {
        e.preventDefault();
        searchInp.focus();
        renderSuggest(searchInp.value);
      } else if (e.key === "b" || e.key === "B") {
        e.preventDefault();
        toggleNav();
      } else if (e.key === "t" || e.key === "T") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if ((e.key === "r" || e.key === "R") && route.type === "read") {
        const qr = qs("#sp-fl2-qreply textarea");
        if (qr) {
          qr.scrollIntoView({ behavior: "smooth", block: "center" });
          qr.focus();
        }
      } else if (e.key === "[" && activePag?.prevHref) {
        location.href = activePag.prevHref;
      } else if (e.key === "]" && activePag?.nextHref) {
        location.href = activePag.nextHref;
      }
    });
    if (typeof GM_registerMenuCommand === "function") {
      try {
        GM_registerMenuCommand("打开 Fluent 2 设置抽屉", openSettings);
      } catch (_) {
      }
    }
    document.documentElement.classList.remove("fl2-loading");
    document.documentElement.classList.add("fl2-ready");
  }

  // src/themes/fluent2/index.js
  var STYLE_IDS = ["sp-fl2-tokens", "sp-fl2-core", "sp-fl2-pages"];
  if (isHtmlDocument(document)) {
    watchSystemColorScheme(() => {
      if (store.get("colorMode") === "auto") applyThemeAttrs();
    });
    onDocumentElementReady((html) => {
      html.classList.add("fl2-loading");
      applyThemeAttrs();
      injectStyle("sp-fl2-tokens", tokens_default);
    });
    const bootstrap = () => {
      try {
        const route = detectRoute();
        injectStyle("sp-fl2-core", core_default);
        injectStyle("sp-fl2-pages", pages_default);
        applyThemeAttrs();
        installFluentReveal(document);
        mountFluent2Shell(route);
        ensureStylesLast(STYLE_IDS);
      } catch (err) {
        document.documentElement?.classList.remove("fl2-loading");
        console.error("[South Plus Fluent 2] bootstrap failed:", err);
      }
    };
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", bootstrap, { once: true });
    } else {
      bootstrap();
    }
    window.addEventListener("load", () => ensureStylesLast(STYLE_IDS), { once: true });
    window.addEventListener("pageshow", () => {
      applyThemeAttrs();
      ensureStylesLast(STYLE_IDS);
    });
  }
})();

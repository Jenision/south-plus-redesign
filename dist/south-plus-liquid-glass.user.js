// ==UserScript==
// @name         South Plus Liquid Glass — 南+ 苹果液态玻璃重构
// @namespace    https://south-plus.net/liquid-glass
// @version      1.0.0
// @description  将南+ (South Plus / North Plus 等镜像站) 全面重构为 Apple Liquid Glass (macOS Tahoe 26 / iOS 26 HIG) 真实光学折射材质与交互体验
// @author       Jenision
// @icon         data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2032%2032%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%222%22%20y1%3D%222%22%20x2%3D%2230%22%20y2%3D%2230%22%20gradientUnits%3D%22userSpaceOnUse%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%232E6BFF%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%2364D2FF%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20x%3D%222%22%20y%3D%222%22%20width%3D%2228%22%20height%3D%2228%22%20rx%3D%229%22%20fill%3D%22url(%23g)%22%2F%3E%3Cpath%20d%3D%22M16%207.5L17.9%2012.6L23%2014.5L17.9%2016.4L16%2021.5L14.1%2016.4L9%2014.5L14.1%2012.6Z%22%20fill%3D%22%23FFF%22%2F%3E%3Ccircle%20cx%3D%2223.2%22%20cy%3D%2223.2%22%20r%3D%224.3%22%20fill%3D%22%23FFF%22%2F%3E%3Cpath%20d%3D%22M23.2%2021.2V25.2M21.2%2023.2H25.2%22%20stroke%3D%22%232E6BFF%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%2F%3E%3C%2Fsvg%3E
// @homepageURL  https://github.com/Jenision/south-plus-redesign
// @supportURL   https://github.com/Jenision/south-plus-redesign/issues
// @updateURL    https://raw.githubusercontent.com/Jenision/south-plus-redesign/main/dist/south-plus-liquid-glass.user.js
// @downloadURL  https://raw.githubusercontent.com/Jenision/south-plus-redesign/main/dist/south-plus-liquid-glass.user.js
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
  // src/themes/liquid-glass/styles/tokens.css
  var tokens_default = ':root{--lg-font: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Segoe UI Variable", "PingFang SC", "HarmonyOS Sans SC", "MiSans", "Microsoft YaHei UI", system-ui, sans-serif;--lg-font-mono: "SF Mono", ui-monospace, Menlo, Consolas, monospace;--lg-ease: cubic-bezier(.22, 1, .36, 1);--lg-content-max: 1200px;--lg-post-size: 15px}html[data-lg-theme=light]{color-scheme:light;--lg-text: #111318;--lg-text-secondary: rgba(17, 19, 24, .66);--lg-text-tertiary: rgba(17, 19, 24, .44);--lg-card-bg: rgba(255, 255, 255, .74);--lg-card-hover: rgba(255, 255, 255, .92);--lg-card-inner: rgba(255, 255, 255, .62);--lg-surface-sub: rgba(15, 23, 42, .045);--lg-sep: rgba(15, 23, 42, .085);--lg-glass-bg: rgba(255, 255, 255, .46);--lg-glass-overlay: rgba(250, 252, 255, .78);--lg-rim-top: rgba(255, 255, 255, .94);--lg-rim-bot: rgba(255, 255, 255, .32);--lg-shadow: 0 10px 32px rgba(15, 23, 42, .075), 0 1.5px 5px rgba(15, 23, 42, .045);--lg-card-shadow: 0 6px 24px rgba(15, 23, 42, .05), inset 0 1px 0 rgba(255, 255, 255, .92);--lg-scrim: rgba(15, 23, 42, .28);--lg-pill-active-bg: linear-gradient(180deg, color-mix(in srgb, var(--lg-accent) 76%, #ffffff) 0%, var(--lg-accent) 100%);--lg-pill-active-shadow: inset 0 1px .5px rgba(255, 255, 255, .62), 0 6px 18px color-mix(in srgb, var(--lg-accent) 28%, transparent);--lg-hero-bg: linear-gradient(135deg, rgba(255, 255, 255, .78) 0%, rgba(244, 248, 255, .68) 100%)}html[data-lg-theme=dark]{color-scheme:dark;--lg-text: #F5F7FA;--lg-text-secondary: rgba(245, 247, 250, .72);--lg-text-tertiary: rgba(245, 247, 250, .45);--lg-card-bg: rgba(24, 28, 38, .78);--lg-card-hover: rgba(34, 40, 54, .9);--lg-card-inner: rgba(255, 255, 255, .045);--lg-surface-sub: rgba(255, 255, 255, .07);--lg-sep: rgba(255, 255, 255, .11);--lg-glass-bg: rgba(26, 30, 42, .5);--lg-glass-overlay: rgba(20, 24, 34, .82);--lg-rim-top: rgba(255, 255, 255, .34);--lg-rim-bot: rgba(255, 255, 255, .1);--lg-shadow: 0 16px 42px rgba(0, 0, 0, .44), 0 2px 8px rgba(0, 0, 0, .26);--lg-card-shadow: 0 8px 28px rgba(0, 0, 0, .32), inset 0 1px 0 rgba(255, 255, 255, .12);--lg-scrim: rgba(0, 0, 0, .56);--lg-pill-active-bg: linear-gradient(180deg, color-mix(in srgb, var(--lg-accent) 88%, #ffffff) 0%, var(--lg-accent) 100%);--lg-pill-active-shadow: inset 0 1px .5px rgba(255, 255, 255, .35), 0 6px 18px color-mix(in srgb, var(--lg-accent) 34%, transparent);--lg-hero-bg: linear-gradient(135deg, rgba(30, 36, 52, .82) 0%, rgba(22, 26, 38, .74) 100%)}html[data-lg-theme=light][data-lg-glass=clear]{--lg-glass-bg: rgba(255, 255, 255, .26);--lg-glass-overlay: rgba(255, 255, 255, .58)}html[data-lg-theme=light][data-lg-glass=tinted]{--lg-glass-bg: rgba(255, 255, 255, .7);--lg-glass-overlay: rgba(255, 255, 255, .9)}html[data-lg-theme=dark][data-lg-glass=clear]{--lg-glass-bg: rgba(24, 28, 38, .28);--lg-glass-overlay: rgba(20, 24, 34, .62)}html[data-lg-theme=dark][data-lg-glass=tinted]{--lg-glass-bg: rgba(26, 30, 42, .74);--lg-glass-overlay: rgba(22, 26, 38, .9)}html[data-lg-theme=light],html[data-lg-theme=light][data-lg-accent=clear]{--lg-accent: #2E6BFF;--lg-accent-fg: #FFFFFF;--lg-accent-soft: rgba(46, 107, 255, .13);--lg-canvas: #EBF1FC;--lg-orb-1: rgba(114, 182, 255, .64);--lg-orb-2: rgba(196, 186, 255, .52);--lg-orb-3: rgba(164, 218, 255, .42)}html[data-lg-theme=dark],html[data-lg-theme=dark][data-lg-accent=clear]{--lg-accent: #3B82F6;--lg-accent-fg: #FFFFFF;--lg-accent-soft: rgba(59, 130, 246, .22);--lg-canvas: #0B0D12;--lg-orb-1: rgba(24, 98, 210, .44);--lg-orb-2: rgba(94, 64, 180, .36);--lg-orb-3: rgba(24, 126, 146, .28)}html[data-lg-theme=light][data-lg-accent=sapphire]{--lg-accent: #1D4ED8;--lg-accent-fg: #FFFFFF;--lg-accent-soft: rgba(29, 78, 216, .13);--lg-canvas: #EAEFFA;--lg-orb-1: rgba(108, 152, 255, .58);--lg-orb-2: rgba(154, 206, 255, .46);--lg-orb-3: rgba(196, 178, 255, .38)}html[data-lg-theme=dark][data-lg-accent=sapphire]{--lg-accent: #60A5FA;--lg-accent-fg: #06122E;--lg-accent-soft: rgba(96, 165, 250, .22);--lg-canvas: #0A0D16;--lg-orb-1: rgba(32, 74, 196, .44);--lg-orb-2: rgba(42, 118, 184, .32);--lg-orb-3: rgba(86, 62, 184, .3)}html[data-lg-theme=light][data-lg-accent=rose]{--lg-accent: #E62E5C;--lg-accent-fg: #FFFFFF;--lg-accent-soft: rgba(230, 46, 92, .14);--lg-canvas: #FAF0F4;--lg-orb-1: rgba(255, 166, 196, .56);--lg-orb-2: rgba(255, 206, 178, .44);--lg-orb-3: rgba(206, 178, 255, .38)}html[data-lg-theme=dark][data-lg-accent=rose]{--lg-accent: #FF4F79;--lg-accent-fg: #FFFFFF;--lg-accent-soft: rgba(255, 79, 121, .22);--lg-canvas: #130B0F;--lg-orb-1: rgba(176, 36, 78, .42);--lg-orb-2: rgba(136, 52, 146, .32);--lg-orb-3: rgba(168, 86, 62, .26)}html[data-lg-theme=light][data-lg-accent=emerald]{--lg-accent: #059669;--lg-accent-fg: #FFFFFF;--lg-accent-soft: rgba(5, 150, 105, .14);--lg-canvas: #ECF7F3;--lg-orb-1: rgba(110, 231, 183, .52);--lg-orb-2: rgba(125, 211, 252, .44);--lg-orb-3: rgba(167, 243, 208, .38)}html[data-lg-theme=dark][data-lg-accent=emerald]{--lg-accent: #34D399;--lg-accent-fg: #05281B;--lg-accent-soft: rgba(52, 211, 153, .22);--lg-canvas: #0A1310;--lg-orb-1: rgba(16, 128, 92, .4);--lg-orb-2: rgba(18, 102, 134, .3);--lg-orb-3: rgba(46, 138, 104, .24)}html[data-lg-theme=light][data-lg-accent=amber]{--lg-accent: #D97706;--lg-accent-fg: #FFFFFF;--lg-accent-soft: rgba(217, 119, 6, .15);--lg-canvas: #FBF5EC;--lg-orb-1: rgba(253, 212, 132, .58);--lg-orb-2: rgba(253, 186, 160, .44);--lg-orb-3: rgba(196, 218, 255, .34)}html[data-lg-theme=dark][data-lg-accent=amber]{--lg-accent: #FBBF24;--lg-accent-fg: #261400;--lg-accent-soft: rgba(251, 191, 36, .22);--lg-canvas: #14100A;--lg-orb-1: rgba(176, 102, 18, .4);--lg-orb-2: rgba(146, 62, 46, .3);--lg-orb-3: rgba(68, 96, 156, .24)}html[data-lg-wide=true]{--lg-content-max: 1480px}html[data-lg-font=small]{--lg-post-size: 13.5px}html[data-lg-font=medium]{--lg-post-size: 15px}html[data-lg-font=large]{--lg-post-size: 17px}html.sp-lg-loading body{opacity:0!important;background:var(--lg-canvas)!important}html.sp-lg-ready body{opacity:1!important;margin:0!important;padding:0!important;background:var(--lg-canvas)!important;color:var(--lg-text)!important;font-family:var(--lg-font)!important;font-size:14px!important;line-height:1.55!important;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:optimizeLegibility}html.sp-lg-ready #wrapA,html.sp-lg-ready #footer,html.sp-lg-ready #toptool,html.sp-lg-ready #u-wrap,html.sp-lg-ready #set-wrap,html.sp-lg-ready #u-header,html.sp-lg-ready #u-footer{display:none!important}';

  // src/themes/liquid-glass/styles/core.css
  var core_default = '#sp-lg-shell,#sp-lg-shell *{box-sizing:border-box}:where(#sp-lg-shell a){color:inherit;text-decoration:none}.lg-icon{width:19px;height:19px;display:inline-block;flex-shrink:0;vertical-align:middle}#sp-lg-backdrop{position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden;background:var(--lg-canvas)}.lg-orb{position:absolute;border-radius:50%;filter:blur(84px);opacity:.9}.lg-orb-1{width:52vw;height:52vw;top:-18vw;left:-8vw;background:var(--lg-orb-1)}.lg-orb-2{width:46vw;height:46vw;bottom:-18vw;right:-10vw;background:var(--lg-orb-2)}.lg-orb-3{width:34vw;height:34vw;top:36vh;left:48vw;background:var(--lg-orb-3)}.lg-lens,.lg-overlay-glass{position:relative;background:var(--lg-glass-bg);backdrop-filter:blur(22px) saturate(180%);-webkit-backdrop-filter:blur(22px) saturate(180%);box-shadow:var(--lg-shadow),inset 0 1px 0 var(--lg-rim-top),inset 0 -1px 0 var(--lg-rim-bot)}.lg-overlay-glass{background:var(--lg-glass-overlay)}[data-lg-refract]{backdrop-filter:var(--lg-refract-filter, blur(22px) saturate(180%))!important;-webkit-backdrop-filter:var(--lg-refract-filter, blur(22px) saturate(180%))!important}.lg-lens:before,.lg-overlay-glass:before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1.25px;pointer-events:none;background:linear-gradient(135deg,var(--lg-rim-top) 0%,rgba(255,255,255,.08) 46%,var(--lg-rim-bot) 100%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}#sp-lg-shell{position:relative;z-index:1;min-height:100vh;display:flex}.lg-sidebar{position:fixed;top:14px;left:14px;bottom:14px;z-index:860;width:236px;border-radius:26px;padding:16px 12px;display:flex;flex-direction:column;gap:6px;overflow-y:auto;transition:transform .28s var(--lg-ease),opacity .22s}#sp-lg-shell.sidebar-collapsed .lg-sidebar{transform:translate(-270px);opacity:0;pointer-events:none}.lg-side-head{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:4px 4px 10px}.lg-side-brand{display:inline-flex;align-items:center;gap:8px;padding:2px 4px;font-weight:700;font-size:15.5px;letter-spacing:-.015em;color:var(--lg-text)}.lg-brand-svg{width:28px;height:28px;flex-shrink:0;filter:drop-shadow(0 3px 8px color-mix(in srgb,var(--lg-accent) 32%,transparent))}.lg-brand-pill{padding:2px 8px;border-radius:999px;font-size:11px;font-weight:600;background:var(--lg-accent-soft);color:var(--lg-accent);border:1px solid color-mix(in srgb,var(--lg-accent) 18%,transparent)}.lg-side-cta{width:100%;height:40px;padding:0 16px;margin-bottom:6px;border-radius:999px;border:none;background:var(--lg-pill-active-bg);color:var(--lg-accent-fg);box-shadow:var(--lg-pill-active-shadow);display:inline-flex;align-items:center;justify-content:center;gap:8px;font-family:inherit;font-size:13.5px;font-weight:600;cursor:pointer;transition:transform .16s var(--lg-ease),filter .16s}.lg-side-cta:hover{filter:brightness(1.05);transform:translateY(-1px)}.lg-side-cta:active{transform:scale(.98)}.lg-side-item{display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:14px;border:none;background:transparent;color:var(--lg-text-secondary);font-size:13.5px;font-weight:500;cursor:pointer;text-align:left;width:100%;transition:background-color .14s,color .14s,box-shadow .16s}.lg-side-item:hover{background:var(--lg-surface-sub);color:var(--lg-text)}.lg-side-item.is-active{background:var(--lg-pill-active-bg);color:var(--lg-accent-fg)!important;box-shadow:var(--lg-pill-active-shadow);font-weight:600}.lg-side-badge{margin-left:auto;padding:1px 7px;border-radius:999px;font-size:11px;font-weight:600;background:var(--lg-surface-sub);color:var(--lg-text-secondary)}.lg-side-item.is-active .lg-side-badge{background:#ffffff38;color:#fff}.lg-side-divider{height:1px;background:var(--lg-sep);margin:4px 10px}.lg-side-section{font-size:11px;font-weight:600;letter-spacing:.04em;color:var(--lg-text-tertiary);padding:8px 12px 2px}.lg-main-col{flex:1;min-width:0;margin-left:264px;display:flex;flex-direction:column;transition:margin-left .28s var(--lg-ease)}#sp-lg-shell.sidebar-collapsed .lg-main-col{margin-left:0}.lg-topbar{position:sticky;top:12px;z-index:840;margin:12px 20px 0;display:flex;align-items:center;justify-content:space-between;gap:12px;pointer-events:none}.lg-topbar>*{pointer-events:auto}.lg-topbar-cluster{height:46px;padding:0 7px;border-radius:999px;display:inline-flex;align-items:center;gap:4px}.lg-user-chip{height:34px;padding:0 10px 0 4px;border-radius:999px;display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:600;color:var(--lg-text);transition:background-color .14s}.lg-user-chip:hover{background:var(--lg-surface-sub)}.lg-user-avatar{width:26px;height:26px;border-radius:50%;object-fit:cover;border:1px solid var(--lg-sep);background:var(--lg-surface-sub);flex-shrink:0}.lg-sp-pill{padding:2px 9px;border-radius:999px;font-size:11.5px;font-weight:600;background:var(--lg-accent-soft);color:var(--lg-accent);white-space:nowrap}.lg-search-capsule{flex:1;max-width:440px;height:46px;padding:0 14px;border-radius:999px;display:flex;align-items:center;gap:8px}.lg-search-capsule input{flex:1;min-width:0;border:none;outline:none;background:transparent;color:var(--lg-text);font-size:13.5px;font-family:inherit}.lg-kbd{padding:2px 7px;border-radius:7px;font-family:var(--lg-font-mono);font-size:11px;font-weight:600;background:var(--lg-surface-sub);color:var(--lg-text-secondary);border:1px solid var(--lg-sep)}.lg-content-wrap{width:100%;max-width:var(--lg-content-max);margin:0 auto;padding:18px 24px 104px;display:flex;flex-direction:column;gap:16px}html[data-lg-density=compact] .lg-content-wrap{padding:12px 18px 92px;gap:11px}.lg-btn,.lg-icon-btn,.lg-seg-btn,.lg-chip{display:inline-flex;align-items:center;justify-content:center;gap:6px;border:none;cursor:pointer;font-family:inherit;font-weight:600;transition:background-color .14s,color .14s,transform .14s,box-shadow .16s}.lg-btn{height:36px;padding:0 15px;border-radius:999px;font-size:13px;background:var(--lg-card-hover);color:var(--lg-text);border:1px solid var(--lg-sep);box-shadow:inset 0 1px 0 var(--lg-rim-top)}.lg-btn:hover{filter:brightness(.97)}.lg-btn:active{transform:scale(.97)}.lg-btn-sm{height:32px;padding:0 13px;font-size:12.5px}.lg-btn-primary{background:var(--lg-pill-active-bg);color:var(--lg-accent-fg);border-color:transparent;box-shadow:var(--lg-pill-active-shadow)}.lg-btn-primary:hover{filter:brightness(1.06)}.lg-btn-tinted{background:var(--lg-accent-soft);color:var(--lg-accent);border-color:color-mix(in srgb,var(--lg-accent) 18%,transparent);box-shadow:none}.lg-icon-btn{width:34px;height:34px;border-radius:50%;background:transparent;color:var(--lg-text)}.lg-icon-btn:hover{background:var(--lg-surface-sub)}.lg-segmented{display:inline-flex;align-items:center;padding:3px;border-radius:999px;background:var(--lg-surface-sub);border:1px solid var(--lg-sep);gap:2px}.lg-seg-btn{height:28px;padding:0 12px;border-radius:999px;background:transparent;color:var(--lg-text-secondary);font-size:12.5px}.lg-seg-btn.is-active{background:var(--lg-card-hover);color:var(--lg-text);box-shadow:0 2px 8px #00000014}.lg-chip{height:30px;padding:0 12px;border-radius:999px;background:var(--lg-card-bg);border:1px solid var(--lg-sep);color:var(--lg-text-secondary);font-size:12.5px}.lg-chip:hover{color:var(--lg-text)}.lg-chip.is-selected{background:var(--lg-accent);color:var(--lg-accent-fg);border-color:transparent}.lg-badge{display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:999px;font-size:11.5px;font-weight:600;white-space:nowrap}.lg-badge-primary,.lg-badge-accent{background:var(--lg-accent-soft);color:var(--lg-accent)}.lg-badge-secondary{background:#8b5cf624;color:#7c3aed}.lg-badge-danger{background:#ef444426;color:#dc2626}.lg-badge-warn{background:#f59e0b29;color:#d97706}.lg-badge-neutral{background:var(--lg-surface-sub);color:var(--lg-text-secondary)}html[data-lg-theme=dark] .lg-badge-secondary{color:#c4b5fd}html[data-lg-theme=dark] .lg-badge-danger{color:#fca5a5}html[data-lg-theme=dark] .lg-badge-warn{color:#fcd34d}.lg-card{background:var(--lg-card-bg);border:1px solid var(--lg-sep);border-radius:22px;padding:18px 20px;box-shadow:var(--lg-card-shadow);backdrop-filter:blur(18px) saturate(160%);-webkit-backdrop-filter:blur(18px) saturate(160%)}.lg-inset-group{background:var(--lg-card-bg);border:1px solid var(--lg-sep);border-radius:22px;overflow:hidden;box-shadow:var(--lg-card-shadow)}.lg-hero{background:var(--lg-hero-bg);border:1px solid var(--lg-sep);border-radius:24px;padding:22px 24px;box-shadow:var(--lg-card-shadow);backdrop-filter:blur(20px) saturate(165%);-webkit-backdrop-filter:blur(20px) saturate(165%);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px}.lg-hero-title{margin:0;font-size:22px;font-weight:700;letter-spacing:-.02em}.lg-hero-sub{margin:4px 0 0;font-size:13px;color:var(--lg-text-secondary)}.lg-crumbs{display:flex;align-items:center;flex-wrap:wrap;gap:6px;font-size:12.5px;color:var(--lg-text-secondary)}.lg-crumbs a{padding:3px 9px;border-radius:999px}.lg-crumbs a:hover{background:var(--lg-surface-sub);color:var(--lg-accent)}.lg-crumbs .is-current{font-weight:600;color:var(--lg-text)}.lg-accordion{background:var(--lg-card-bg);border:1px solid var(--lg-sep);border-radius:20px;overflow:hidden}.lg-accordion-head{width:100%;padding:12px 18px;border:none;background:transparent;color:var(--lg-text);font-size:14px;font-weight:700;display:flex;align-items:center;justify-content:space-between;cursor:pointer}.lg-accordion-chev{transition:transform .2s;display:inline-flex}.lg-accordion.is-collapsed .lg-accordion-chev{transform:rotate(-90deg)}.lg-accordion.is-collapsed .lg-accordion-body{display:none}.lg-accordion-body{padding:0 18px 16px}.lg-pagination{display:flex;align-items:center;flex-wrap:wrap;gap:6px;padding:9px 14px;border-radius:18px;background:var(--lg-card-bg);border:1px solid var(--lg-sep)}.lg-page-btn{min-width:32px;height:32px;padding:0 10px;border-radius:999px;border:none;background:transparent;color:var(--lg-text);font-size:13px;font-weight:600;display:inline-flex;align-items:center;justify-content:center}.lg-page-btn:hover{background:var(--lg-surface-sub)}.lg-page-btn.is-current{background:var(--lg-accent);color:var(--lg-accent-fg)}.lg-page-jump{margin-left:auto;display:inline-flex;align-items:center;gap:6px;font-size:12.5px;color:var(--lg-text-secondary)}.lg-page-jump input{width:54px;height:28px;text-align:center;border-radius:10px;border:1px solid var(--lg-sep);background:var(--lg-surface-sub);color:var(--lg-text)}.lg-dock{position:fixed;left:50%;bottom:16px;z-index:870;transform:translate(-50%);height:52px;padding:0 10px;border-radius:999px;display:inline-flex;align-items:center;gap:4px;transition:transform .26s var(--lg-ease),height .22s var(--lg-ease),padding .22s}.lg-dock.is-condensed{height:42px;padding:0 8px;transform:translate(-50%) translateY(4px) scale(.93)}.lg-dock-btn{height:36px;padding:0 12px;border-radius:999px;border:none;background:transparent;color:var(--lg-text);font-size:12.5px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:6px}.lg-dock-btn:hover{background:var(--lg-surface-sub)}.lg-dock.is-condensed .lg-dock-label{display:none}.lg-scrim{position:fixed;inset:0;z-index:940;background:var(--lg-scrim);opacity:0;pointer-events:none;transition:opacity .2s}.lg-scrim.is-open{opacity:1;pointer-events:auto}.lg-control-center{position:fixed;top:68px;right:20px;z-index:960;width:min(360px,92vw);border-radius:26px;padding:18px;display:none;flex-direction:column;gap:12px}.lg-control-center.is-open{display:flex}.lg-cc-tile{padding:12px 14px;border-radius:18px;background:var(--lg-surface-sub);border:1px solid var(--lg-sep);display:flex;flex-direction:column;gap:8px}.lg-cc-label{font-size:12px;font-weight:700;color:var(--lg-text-secondary)}.lg-swatch-row{display:flex;gap:10px}.lg-swatch{width:30px;height:30px;border-radius:50%;border:2px solid transparent;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;color:#fff}.lg-swatch.is-active{border-color:var(--lg-text);transform:scale(1.1)}.lg-spotlight{position:fixed;top:14vh;left:50%;z-index:970;width:min(600px,92vw);transform:translate(-50%);border-radius:26px;overflow:hidden;display:none;flex-direction:column}.lg-spotlight.is-open{display:flex}.lg-spot-input-wrap{display:flex;align-items:center;gap:10px;padding:14px 18px;border-bottom:1px solid var(--lg-sep)}.lg-spot-input-wrap input{flex:1;border:none;outline:none;background:transparent;color:var(--lg-text);font-size:16px;font-family:inherit}.lg-spot-list{max-height:52vh;overflow-y:auto;padding:8px;display:flex;flex-direction:column;gap:2px}.lg-spot-item{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;border-radius:14px;color:var(--lg-text);font-size:13.5px;font-weight:600}.lg-spot-item:hover{background:var(--lg-accent-soft);color:var(--lg-accent)}.lg-drawer{position:fixed;top:14px;left:14px;bottom:14px;z-index:960;width:min(390px,90vw);border-radius:26px;display:flex;flex-direction:column;transform:translate(-115%);transition:transform .28s var(--lg-ease)}.lg-drawer.is-open{transform:translate(0)}.lg-popover{position:fixed;z-index:965;min-width:220px;border-radius:20px;padding:12px;display:none}.lg-popover.is-open{display:block}.lg-menu-item{width:100%;padding:8px 12px;border-radius:12px;border:none;background:transparent;color:var(--lg-text);font-size:13px;text-align:left;display:flex;align-items:center;gap:8px;cursor:pointer}.lg-menu-item:hover{background:var(--lg-accent-soft);color:var(--lg-accent)}.lg-toast{position:fixed;left:50%;top:72px;z-index:990;transform:translate(-50%,-12px);opacity:0;pointer-events:none;padding:10px 18px;border-radius:999px;font-size:13px;font-weight:700;transition:transform .22s var(--lg-ease),opacity .18s}.lg-toast.is-open{transform:translate(-50%);opacity:1}.lg-lightbox{position:fixed;inset:0;z-index:985;background:#080a10e6;backdrop-filter:blur(18px);display:none;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:20px;overflow:auto}.lg-lightbox.is-open{display:flex}.lg-lightbox img{max-width:92vw;max-height:82vh;object-fit:contain;border-radius:14px;cursor:zoom-in;margin:auto;flex-shrink:0}.lg-lightbox img.is-zoomed{max-width:none;max-height:none;cursor:zoom-out}.lg-lightbox-bar{position:sticky;bottom:0;display:flex;align-items:center;gap:10px;padding:6px 12px;border-radius:999px;background:#0c1018b8;flex-shrink:0}.lg-native-host{background:var(--lg-card-bg);border:1px solid var(--lg-sep);border-radius:20px;padding:16px 18px;overflow-x:auto}.lg-native-host table{width:100%;border-collapse:collapse;background:transparent!important;color:inherit!important}.lg-native-host td,.lg-native-host th{padding:8px 10px;border-bottom:1px solid var(--lg-sep);background:transparent!important;color:var(--lg-text)!important}.lg-native-host a{color:var(--lg-accent)!important}.lg-native-host input[type=text],.lg-native-host input[type=password],.lg-native-host textarea,.lg-native-host select{background:var(--lg-surface-sub)!important;color:var(--lg-text)!important;border:1px solid var(--lg-sep)!important;border-radius:12px!important;padding:7px 11px!important}.lg-native-host input[type=submit],.lg-native-host button[type=submit]{background:var(--lg-accent)!important;color:var(--lg-accent-fg)!important;border:none!important;border-radius:999px!important;padding:8px 18px!important;font-weight:700!important;cursor:pointer}.lg-native-host #set-content-wrap{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(420px,100%),1fr));gap:16px}.lg-native-host .set-content-left,.lg-native-host .set-content-right{float:none!important;width:auto!important;margin:0!important}.lg-native-host th,.lg-native-host td{word-break:normal;overflow-wrap:break-word}#sp-lg-shell .lg-crumbs a{color:var(--lg-text-secondary)}#sp-lg-shell .lg-crumbs a.is-current,#sp-lg-shell .lg-board-title,#sp-lg-shell .lg-thread-title,#sp-lg-shell .lg-wall-title,#sp-lg-shell .lg-feed-link,#sp-lg-shell .lg-page-btn{color:var(--lg-text)}#sp-lg-shell a.lg-btn-primary,#sp-lg-shell a.lg-chip.is-selected{color:var(--lg-accent-fg)!important}#sp-lg-shell a.lg-btn-tinted{color:var(--lg-accent)!important}@media(max-width:920px){.lg-sidebar{transform:translate(-270px);opacity:0;pointer-events:none}#sp-lg-shell.sidebar-mobile-open .lg-sidebar{transform:translate(0);opacity:1;pointer-events:auto;z-index:960}.lg-main-col{margin-left:0}.lg-topbar{margin:10px 12px 0}.lg-content-wrap{padding:12px 12px 96px}}';

  // src/themes/liquid-glass/styles/pages.css
  var pages_default = '.lg-notice-strip{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:10px 18px;border-radius:999px;background:var(--lg-card-bg);border:1px solid var(--lg-sep);box-shadow:var(--lg-card-shadow);font-size:13px;color:var(--lg-text-secondary)}.lg-notice-icon{width:26px;height:26px;border-radius:50%;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;background:var(--lg-accent-soft);color:var(--lg-accent)}.lg-notice-strip strong{color:var(--lg-text);font-weight:600}.lg-notice-strip a{color:var(--lg-text-secondary);font-weight:500;transition:color .14s}.lg-notice-strip a:hover{color:var(--lg-accent)}.lg-feeds-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.lg-feeds-grid:has(>:only-child){grid-template-columns:1fr}@media(max-width:760px){.lg-feeds-grid{grid-template-columns:1fr}}.lg-feed-col{background:var(--lg-card-inner);border:1px solid var(--lg-sep);border-radius:18px;padding:14px 16px;display:flex;flex-direction:column;gap:5px;box-shadow:inset 0 1px 0 var(--lg-rim-top)}.lg-feed-head{display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:14px;color:var(--lg-text);padding:0 4px 6px}.lg-feed-link{display:flex;align-items:center;gap:9px;padding:6px 8px;border-radius:11px;font-size:13px;transition:background-color .14s,color .14s}.lg-feed-link:hover{background:var(--lg-card-hover);color:var(--lg-accent)}.lg-feed-rank{width:22px;height:22px;border-radius:7px;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;background:var(--lg-accent-soft);color:var(--lg-accent);font-size:11px;font-weight:600;font-variant-numeric:tabular-nums}.lg-feed-link-text{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lg-feed-more{align-self:flex-end;margin-top:6px;padding:5px 10px;border-radius:999px;border:none;background:transparent;color:var(--lg-text);font-family:inherit;font-size:12.5px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:4px;transition:background-color .14s,color .14s}.lg-feed-more:hover{background:var(--lg-accent-soft);color:var(--lg-accent)}.lg-board-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px}.lg-board-card{background:var(--lg-card-bg);border:1px solid var(--lg-sep);border-radius:20px;padding:15px 16px;display:flex;flex-direction:column;gap:10px;box-shadow:var(--lg-card-shadow);transition:transform .18s var(--lg-ease),background-color .16s}.lg-board-card:hover{transform:translateY(-2px);background:var(--lg-card-hover)}.lg-board-icon{width:38px;height:38px;border-radius:12px;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;background:var(--lg-surface-sub);color:var(--lg-text-secondary)}.lg-board-icon.has-new{background:var(--lg-accent-soft);color:var(--lg-accent)}.lg-board-title{font-size:15px;font-weight:700;display:block}.lg-board-title:hover{color:var(--lg-accent)}.lg-board-desc{font-size:12.5px;color:var(--lg-text-secondary);margin-top:2px}.lg-sub-wrap{display:flex;flex-wrap:wrap;gap:6px}.lg-sub-chip{padding:3px 10px;border-radius:999px;font-size:11.5px;font-weight:600;background:var(--lg-surface-sub);color:var(--lg-text-secondary)}.lg-sub-chip:hover{background:var(--lg-accent-soft);color:var(--lg-accent)}.lg-board-foot{margin-top:auto;padding-top:8px;border-top:1px solid var(--lg-sep);display:flex;justify-content:space-between;gap:8px;font-size:12px;color:var(--lg-text-secondary)}.lg-board-last{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:right}.lg-board-last a{color:var(--lg-accent);font-weight:600}.lg-toolbar-row{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px}.lg-select{height:32px;padding:0 11px;border-radius:12px;border:1px solid var(--lg-sep);background:var(--lg-card-bg);color:var(--lg-text);font-size:12.5px}.lg-thread-row{display:flex;align-items:center;gap:13px;padding:13px 16px;border-bottom:1px solid var(--lg-sep);transition:background-color .14s}.lg-thread-row:last-child{border-bottom:none}.lg-thread-row:hover{background:var(--lg-card-hover)}html[data-lg-density=compact] .lg-thread-row{padding:9px 14px}.lg-thread-status{width:34px;height:34px;border-radius:11px;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;background:var(--lg-surface-sub);color:var(--lg-text-secondary)}.lg-thread-status.is-hot,.lg-thread-status.is-digest{background:var(--lg-accent-soft);color:var(--lg-accent)}.lg-thread-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}.lg-thread-title-line{display:flex;align-items:center;flex-wrap:wrap;gap:6px}.lg-thread-title{font-size:14.5px;font-weight:700;line-height:1.4}.lg-thread-title:hover{color:var(--lg-accent)}.lg-thread-meta{display:flex;flex-wrap:wrap;gap:8px;font-size:12px;color:var(--lg-text-secondary)}.lg-thread-stats{display:flex;gap:6px;flex-shrink:0}.lg-wall-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(232px,1fr));gap:14px}.lg-wall-card{background:var(--lg-card-bg);border:1px solid var(--lg-sep);border-radius:20px;overflow:hidden;display:flex;flex-direction:column;transition:transform .2s var(--lg-ease)}.lg-wall-card:hover{transform:translateY(-3px)}.lg-wall-media{position:relative;aspect-ratio:4/3;background:var(--lg-surface-sub);overflow:hidden}.lg-wall-media img{width:100%;height:100%;object-fit:cover;display:block}.lg-wall-grid.is-contain .lg-wall-media img{object-fit:contain}.lg-wall-overlay{position:absolute;top:8px;right:8px;display:flex;gap:6px;opacity:0;transition:opacity .15s}.lg-wall-card:hover .lg-wall-overlay{opacity:1}.lg-wall-float{width:32px;height:32px;border-radius:50%;border:none;background:#0f121cb8;color:#fff;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}.lg-wall-body{padding:12px 14px;display:flex;flex-direction:column;gap:7px;flex:1}.lg-wall-title{font-size:13.5px;font-weight:700;line-height:1.42;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.lg-wall-foot{margin-top:auto;display:flex;justify-content:space-between;font-size:11.5px;color:var(--lg-text-secondary)}.lg-post-list{display:flex;flex-direction:column;gap:14px}.lg-post-card{background:var(--lg-card-bg);border:1px solid var(--lg-sep);border-radius:22px;overflow:hidden}.lg-post-card.is-op{border-color:color-mix(in srgb,var(--lg-accent) 45%,var(--lg-sep))}.lg-post-head{padding:13px 18px;border-bottom:1px solid var(--lg-sep);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}.lg-avatar-btn{width:42px;height:42px;padding:0;border-radius:50%;overflow:hidden;border:1.5px solid var(--lg-sep);background:var(--lg-surface-sub);cursor:pointer;flex-shrink:0}.lg-avatar-btn img{width:100%;height:100%;object-fit:cover;display:block}.lg-post-body{padding:18px 22px;font-size:var(--lg-post-size);line-height:1.78;word-break:break-word;overflow-wrap:anywhere}.lg-post-body a{color:var(--lg-accent)!important;text-decoration:underline}.lg-post-body img:not([src*="smile/"]){max-width:100%;height:auto;border-radius:12px;cursor:zoom-in;margin:6px 0}.lg-post-body blockquote,.lg-post-body .blockquote,.lg-post-body .quote{margin:12px 0;padding:12px 16px;border-radius:16px;background:var(--lg-surface-sub);border-left:3px solid var(--lg-accent);color:var(--lg-text-secondary)}.lg-buy-card{margin:14px 0;padding:16px 20px;border-radius:20px;background:var(--lg-accent-soft);border:1px solid color-mix(in srgb,var(--lg-accent) 30%,transparent);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px}.lg-buy-card.is-unlocked{background:#10b98124;border-color:#10b9814d}.lg-reply-banner{margin:12px 22px 0;padding:7px 13px;border-radius:14px;background:var(--lg-accent-soft);color:var(--lg-accent);display:inline-flex;align-items:center;gap:7px;font-size:12.5px;font-weight:600;border:1px solid color-mix(in srgb,var(--lg-accent) 22%,transparent);text-align:left;max-width:calc(100% - 44px)}button.lg-reply-banner{cursor:pointer;transition:filter .14s}button.lg-reply-banner:hover{filter:brightness(.95)}.lg-qreply-target{display:none;align-items:center;justify-content:space-between;gap:10px;padding:8px 12px;margin-bottom:10px;border-radius:12px;background:var(--lg-accent-soft);color:var(--lg-accent);font-size:12.5px;font-weight:600}.lg-qreply-target.is-visible{display:flex}.lg-post-foot{padding:10px 18px;border-top:1px solid var(--lg-sep);display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px}.lg-u-grid{display:grid;grid-template-columns:minmax(0,2fr) minmax(250px,1fr);gap:16px;align-items:start}.lg-settings-grid{display:grid;grid-template-columns:220px minmax(0,1fr);gap:16px;align-items:start}.lg-settings-nav{background:var(--lg-card-bg);border:1px solid var(--lg-sep);border-radius:20px;padding:8px;display:flex;flex-direction:column;gap:3px}.lg-settings-nav a{padding:9px 14px;border-radius:13px;font-size:13.5px;font-weight:600;color:var(--lg-text-secondary)}.lg-settings-nav a:hover{background:var(--lg-surface-sub);color:var(--lg-text)}.lg-settings-nav a.is-active{background:var(--lg-accent-soft);color:var(--lg-accent)}.lg-task-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:14px}.lg-task-card{background:var(--lg-card-bg);border:1px solid var(--lg-sep);border-radius:20px;padding:16px 18px;display:flex;flex-direction:column;gap:10px}.lg-auth-card{max-width:540px;width:100%;margin:28px auto;border-radius:26px;padding:26px 28px;display:flex;flex-direction:column;gap:14px}.lg-status-screen{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;position:relative;z-index:2}.lg-status-card{max-width:440px;width:100%;text-align:center;border-radius:28px;padding:30px 28px;display:flex;flex-direction:column;align-items:center;gap:12px}@media(max-width:860px){.lg-u-grid,.lg-settings-grid{grid-template-columns:1fr}}';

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

  // src/themes/liquid-glass/optics.js
  var SVG_NS = "http://www.w3.org/2000/svg";
  var XLINK_NS = "http://www.w3.org/1999/xlink";
  var LENS_SELECTORS = ".lg-sidebar,.lg-topbar-cluster,.lg-search-capsule,.lg-dock";
  var OVERLAY_SELECTORS = ".lg-popover,.lg-spotlight,.lg-control-center,.lg-drawer,.lg-toast,.lg-status-card";
  var STRENGTH_MULT = { subtle: 0.65, standard: 1, strong: 1.35 };
  var PREBLUR_TABLE = {
    clear: { lens: 1.5, overlay: 7.5 },
    standard: { lens: 2.4, overlay: 11.5 },
    tinted: { lens: 4.5, overlay: 16 }
  };
  var SCALE_TABLE = {
    clear: { lens: 28, overlay: 26 },
    standard: { lens: 24, overlay: 22 },
    tinted: { lens: 16, overlay: 16 }
  };
  var IOR_TABLE = { clear: 1.56, standard: 1.5, tinted: 1.42 };
  var SAT_TABLE = { clear: 1.55, standard: 1.42, tinted: 1.25 };
  function computeSnellDeflection(distFromEdge, bezelPx, ior) {
    const maxAngle = 0.92;
    const maxDefl = Math.tan(Math.asin(maxAngle) - Math.asin(maxAngle / ior)) || 0.35;
    const t = Math.min(1, Math.max(0, distFromEdge / Math.max(1, bezelPx)));
    const om = 1 - t;
    const profile = om * om * (1.35 - 0.35 * om);
    const sinT1 = Math.min(maxAngle, profile * maxAngle);
    const t1 = Math.asin(sinT1);
    const t2 = Math.asin(sinT1 / ior);
    return Math.tan(t1 - t2) / maxDefl;
  }
  function createLiquidGlassOptics(getConfig) {
    let svgRoot = null;
    let defsEl = null;
    let resizeObs = null;
    let filterSeq = 0;
    let rafPending = false;
    let supportedCache = null;
    const trackedSet = /* @__PURE__ */ new Set();
    const pendingSet = /* @__PURE__ */ new Set();
    const elemMeta = /* @__PURE__ */ new WeakMap();
    const dispCache = /* @__PURE__ */ new Map();
    const filterCache = /* @__PURE__ */ new Map();
    function supportsSvgBackdropFilter() {
      if (supportedCache !== null) return supportedCache;
      try {
        const cssOk = typeof CSS !== "undefined" && CSS.supports?.("backdrop-filter", "url(#sp-lg-test)");
        const isChromium = /Chrome|Chromium|Edg|OPR|Brave|Vivaldi/i.test(navigator.userAgent || "") || typeof window.chrome !== "undefined";
        supportedCache = Boolean(cssOk && isChromium);
      } catch (_) {
        supportedCache = false;
      }
      return supportedCache;
    }
    function svgEl(tag, attrs = {}) {
      const node = document.createElementNS(SVG_NS, tag);
      for (const [k, v] of Object.entries(attrs)) {
        if (k === "href") {
          node.setAttribute("href", v);
          node.setAttributeNS(XLINK_NS, "xlink:href", v);
        } else {
          node.setAttribute(k, String(v));
        }
      }
      return node;
    }
    function ensureSvgHost() {
      if (svgRoot && document.body?.contains(svgRoot)) return true;
      const existing = document.getElementById("sp-lg-optics-svg");
      if (existing) {
        svgRoot = existing;
        defsEl = existing.querySelector("defs");
        return Boolean(defsEl);
      }
      svgRoot = svgEl("svg", { id: "sp-lg-optics-svg", "aria-hidden": "true" });
      svgRoot.style.cssText = "position:fixed;width:0;height:0;pointer-events:none;overflow:hidden;";
      defsEl = svgEl("defs");
      svgRoot.appendChild(defsEl);
      document.body.appendChild(svgRoot);
      return true;
    }
    function quantizeDim(v) {
      if (v <= 80) return Math.max(16, Math.round(v / 4) * 4);
      if (v <= 320) return Math.round(v / 8) * 8;
      return Math.round(v / 16) * 16;
    }
    function computeQuarterSdfDispUrl(w, h, radius, preset, glassStyle, strength) {
      const halfW = w * 0.5;
      const halfH = h * 0.5;
      const r = Math.min(Math.max(0, radius), halfW, halfH);
      const bx = Math.max(0, halfW - r);
      const by = Math.max(0, halfH - r);
      const targetBezel = preset === "overlay" ? Math.min(26, Math.max(12, Math.min(w, h) * 0.16)) : Math.min(26, Math.max(11, Math.min(w, h) * 0.4));
      const bezelCap = Math.min(r > 6 ? r * 0.94 : 14, halfW * 0.88, halfH * 0.88);
      const bezelPx = Math.max(4, Math.min(targetBezel, bezelCap));
      const ior = IOR_TABLE[glassStyle] || 1.5;
      const mult = STRENGTH_MULT[strength] || 1;
      const centerDome = (preset === "lens" ? 0.03 : 0.014) * Math.min(1.2, mult);
      const scaleFactor = Math.min(1, 160 / Math.max(w, h));
      const dw = Math.max(32, Math.min(160, Math.round(w * scaleFactor)));
      const dh = Math.max(32, Math.min(160, Math.round(h * scaleFactor)));
      const canvas = document.createElement("canvas");
      canvas.width = dw;
      canvas.height = dh;
      const ctx = canvas.getContext("2d");
      const img = ctx.createImageData(dw, dh);
      const data = img.data;
      const halfCols = Math.ceil(dw / 2);
      const halfRows = Math.ceil(dh / 2);
      const writePixel = (px, py, dx, dy) => {
        const idx = (py * dw + px) * 4;
        data[idx] = Math.max(0, Math.min(255, Math.round(128 + dx * 127)));
        data[idx + 1] = Math.max(0, Math.min(255, Math.round(128 + dy * 127)));
        data[idx + 2] = 128;
        data[idx + 3] = 255;
      };
      for (let py = 0; py < halfRows; py++) {
        const y = (py + 0.5) / dh * h - halfH;
        const nyNorm = halfH > 0 ? y / halfH : 0;
        const my = dh - 1 - py;
        for (let px = 0; px < halfCols; px++) {
          const x = (px + 0.5) / dw * w - halfW;
          const nxNorm = halfW > 0 ? x / halfW : 0;
          const mx = dw - 1 - px;
          const qx = Math.abs(x) - bx;
          const qy = Math.abs(y) - by;
          const ox = Math.max(qx, 0);
          const oy = Math.max(qy, 0);
          const outLen = Math.hypot(ox, oy);
          const sd = outLen + Math.min(Math.max(qx, qy), 0) - r;
          const distFromEdge = Math.max(0, -sd);
          let dx = 0;
          let dy = 0;
          if (distFromEdge < bezelPx) {
            let nx = 0;
            let ny = 0;
            if (outLen > 1e-5) {
              nx = -(ox / outLen);
              ny = -(oy / outLen);
            } else if (qx > qy) {
              nx = -1;
            } else {
              ny = -1;
            }
            const mag = computeSnellDeflection(distFromEdge, bezelPx, ior);
            const dome = (1 - mag) * centerDome;
            dx = -nx * mag - nxNorm * dome;
            dy = -ny * mag - nyNorm * dome;
          } else {
            dx = -nxNorm * centerDome;
            dy = -nyNorm * centerDome;
          }
          writePixel(px, py, dx, dy);
          if (mx !== px) writePixel(mx, py, -dx, dy);
          if (my !== py) writePixel(px, my, dx, -dy);
          if (mx !== px && my !== py) writePixel(mx, my, -dx, -dy);
        }
      }
      ctx.putImageData(img, 0, 0);
      return canvas.toDataURL("image/png");
    }
    function getDispUrl(qW, qH, qR, preset, glassStyle, strength) {
      const key = `${qW}x${qH}:r${qR}:${preset}:${glassStyle}:${strength}`;
      if (dispCache.has(key)) {
        const val = dispCache.get(key);
        dispCache.delete(key);
        dispCache.set(key, val);
        return val;
      }
      const url = computeQuarterSdfDispUrl(qW, qH, qR, preset, glassStyle, strength);
      if (dispCache.size >= 24) dispCache.delete(dispCache.keys().next().value);
      dispCache.set(key, url);
      return url;
    }
    function getOrCreateFilter(exactW, exactH, qR, preset, glassStyle, strength) {
      const exactKey = `${exactW}x${exactH}:r${qR}:${preset}:${glassStyle}:${strength}`;
      if (filterCache.has(exactKey)) {
        const entry = filterCache.get(exactKey);
        filterCache.delete(exactKey);
        filterCache.set(exactKey, entry);
        return entry.id;
      }
      ensureSvgHost();
      const qW = quantizeDim(exactW);
      const qH = quantizeDim(exactH);
      const dispUrl = getDispUrl(qW, qH, qR, preset, glassStyle, strength);
      const mult = STRENGTH_MULT[strength] || 1;
      const rawScale = (SCALE_TABLE[glassStyle]?.[preset] || 22) * mult;
      const baseScale = Math.min(rawScale, Math.max(4, Math.min(exactW, exactH) * 0.44));
      const blurStd = PREBLUR_TABLE[glassStyle]?.[preset] ?? 2.4;
      const satVal = SAT_TABLE[glassStyle] ?? 1.42;
      const id = `sp-lg-f-${++filterSeq}`;
      const filterNode = svgEl("filter", {
        id,
        x: "0%",
        y: "0%",
        width: "100%",
        height: "100%",
        filterUnits: "objectBoundingBox",
        primitiveUnits: "userSpaceOnUse",
        "color-interpolation-filters": "sRGB"
      });
      const srcName = blurStd > 0.05 ? "bgSrc" : "SourceGraphic";
      if (blurStd > 0.05) {
        filterNode.appendChild(svgEl("feGaussianBlur", {
          in: "SourceGraphic",
          stdDeviation: blurStd.toFixed(2),
          edgeMode: "duplicate",
          result: "bgSrc"
        }));
      }
      filterNode.appendChild(svgEl("feImage", {
        href: dispUrl,
        x: 0,
        y: 0,
        width: exactW,
        height: exactH,
        preserveAspectRatio: "none",
        result: "dispMap"
      }));
      if (strength === "strong") {
        const disp = 0.095;
        const channels = [
          { k: "r", scale: (baseScale * (1 - disp)).toFixed(2), mat: "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" },
          { k: "g", scale: baseScale.toFixed(2), mat: "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" },
          { k: "b", scale: (baseScale * (1 + disp)).toFixed(2), mat: "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" }
        ];
        channels.forEach(({ k, scale, mat }) => {
          filterNode.appendChild(svgEl("feDisplacementMap", {
            in: srcName,
            in2: "dispMap",
            scale,
            xChannelSelector: "R",
            yChannelSelector: "G",
            result: `d_${k}`
          }));
          filterNode.appendChild(svgEl("feColorMatrix", {
            in: `d_${k}`,
            type: "matrix",
            values: mat,
            result: `c_${k}`
          }));
        });
        filterNode.appendChild(svgEl("feBlend", { in: "c_r", in2: "c_g", mode: "screen", result: "rg" }));
        filterNode.appendChild(svgEl("feBlend", { in: "rg", in2: "c_b", mode: "screen", result: "refracted" }));
      } else {
        filterNode.appendChild(svgEl("feDisplacementMap", {
          in: srcName,
          in2: "dispMap",
          scale: baseScale.toFixed(2),
          xChannelSelector: "R",
          yChannelSelector: "G",
          result: "refracted"
        }));
      }
      filterNode.appendChild(svgEl("feColorMatrix", {
        in: "refracted",
        type: "saturate",
        values: satVal.toFixed(2),
        result: "final"
      }));
      defsEl.appendChild(filterNode);
      if (filterCache.size >= 24) {
        const oldestKey = filterCache.keys().next().value;
        const oldest = filterCache.get(oldestKey);
        filterCache.delete(oldestKey);
        oldest?.node?.remove();
      }
      filterCache.set(exactKey, { id, node: filterNode });
      return id;
    }
    function buildFilterUrl(filterId) {
      if (document.querySelector("base[href]")) {
        const docBase = window.location.href.split("#")[0].replace(/["\\]/g, "\\$&");
        return `url("${docBase}#${filterId}")`;
      }
      return `url("#${filterId}")`;
    }
    function applyToElement(node) {
      if (!supportsSvgBackdropFilter() || !node || !node.isConnected) return;
      const meta = elemMeta.get(node);
      if (!meta) return;
      if (meta.preset === "overlay" && !node.classList.contains("is-open") && !node.classList.contains("lg-status-card")) {
        return;
      }
      const cs = getComputedStyle(node);
      if (cs.display === "none" || cs.visibility === "hidden") return;
      const rect = node.getBoundingClientRect();
      const exactW = Math.round(node.offsetWidth || rect.width);
      const exactH = Math.round(node.offsetHeight || rect.height);
      if (exactW < 12 || exactH < 12) return;
      const rad = Math.min(parseFloat(cs.borderTopLeftRadius) || 18, exactW * 0.5, exactH * 0.5);
      const qR = Math.round(rad / 2) * 2;
      const { glassStyle, strength } = getConfig();
      const key = `${exactW}x${exactH}:r${qR}:${meta.preset}:${glassStyle}:${strength}`;
      if (meta.lastKey === key && node.style.getPropertyValue("--lg-refract-filter")) return;
      const filterId = getOrCreateFilter(exactW, exactH, qR, meta.preset, glassStyle, strength);
      node.style.setProperty("--lg-refract-filter", buildFilterUrl(filterId));
      node.setAttribute("data-lg-refract", meta.preset);
      meta.lastKey = key;
      meta.filterId = filterId;
    }
    function scheduleFlush() {
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(() => {
        rafPending = false;
        const batch = Array.from(pendingSet);
        pendingSet.clear();
        batch.forEach(applyToElement);
      });
    }
    function register(node, preset) {
      if (!node || node.nodeType !== 1 || elemMeta.has(node)) return;
      elemMeta.set(node, { preset, lastKey: "", filterId: "" });
      trackedSet.add(node);
      resizeObs?.observe(node);
      if (preset === "lens") {
        pendingSet.add(node);
        scheduleFlush();
      }
    }
    function scan(root = document.body) {
      if (!supportsSvgBackdropFilter() || !root) return;
      root.querySelectorAll?.(LENS_SELECTORS).forEach((n) => register(n, "lens"));
      root.querySelectorAll?.(OVERLAY_SELECTORS).forEach((n) => register(n, "overlay"));
    }
    function refresh(node) {
      if (!supportsSvgBackdropFilter() || !node) return;
      const preset = node.matches?.(OVERLAY_SELECTORS) ? "overlay" : node.matches?.(LENS_SELECTORS) ? "lens" : null;
      if (!preset) return;
      if (!elemMeta.has(node)) register(node, preset);
      const meta = elemMeta.get(node);
      if (meta) meta.lastKey = "";
      applyToElement(node);
    }
    function onConfigChange() {
      if (!supportsSvgBackdropFilter()) return;
      filterCache.forEach((entry) => entry?.node?.remove());
      filterCache.clear();
      trackedSet.forEach((node) => {
        if (!node.isConnected) {
          trackedSet.delete(node);
          return;
        }
        const meta = elemMeta.get(node);
        if (meta) meta.lastKey = "";
        pendingSet.add(node);
      });
      scheduleFlush();
    }
    function init() {
      if (!supportsSvgBackdropFilter()) return;
      ensureSvgHost();
      if (!resizeObs && typeof ResizeObserver === "function") {
        resizeObs = new ResizeObserver((entries) => {
          entries.forEach((e) => pendingSet.add(e.target));
          scheduleFlush();
        });
      }
      scan(document.body);
    }
    return { init, scan, refresh, onConfigChange, supportsSvgBackdropFilter };
  }

  // src/themes/liquid-glass/state.js
  var LG_ACCENTS = [
    { id: "clear", name: "清澈", swatch: "#007AFF" },
    { id: "sapphire", name: "深蓝", swatch: "#2E5BFF" },
    { id: "rose", name: "樱雾", swatch: "#FF2D55" },
    { id: "emerald", name: "翡翠", swatch: "#10B981" },
    { id: "amber", name: "暖金", swatch: "#F59E0B" }
  ];
  var LG_DEFAULTS = {
    colorMode: "auto",
    accent: "clear",
    glassStyle: "standard",
    refractionStrength: "standard",
    sidebarOpen: true,
    density: "comfortable",
    wallAspect: "cover",
    fontSize: "medium",
    wideMode: false,
    collapseNoticeByDefault: true,
    collapsePinnedByDefault: true
  };
  var store = createStore("sp_lg_prefs_v2", LG_DEFAULTS, ["sp_lg_prefs_v1"]);
  var forumTreeCache = createCacheBox("sp_shared_forum_tree_v1");
  var userProfileCache = createCacheBox("sp_shared_user_profile_v1");
  var icon = (name, cls = "lg-icon") => renderIcon24(name, cls);
  var BRAND_LOGO_SVG = `<svg class="lg-brand-svg" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="sp-lg-prism-bg" x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="var(--lg-accent)"/>
      <stop offset="100%" stop-color="#64D2FF"/>
    </linearGradient>
    <linearGradient id="sp-lg-prism-sheen" x1="4" y1="3" x2="26" y2="24" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="rgba(255,255,255,0.68)"/>
      <stop offset="55%" stop-color="rgba(255,255,255,0.12)"/>
      <stop offset="100%" stop-color="rgba(255,255,255,0.02)"/>
    </linearGradient>
  </defs>
  <rect x="2" y="2" width="28" height="28" rx="9" fill="url(#sp-lg-prism-bg)"/>
  <rect x="2.5" y="2.5" width="27" height="27" rx="8.5" stroke="rgba(255,255,255,0.60)" stroke-width="1"/>
  <path d="M3 10C3 5.5 5.5 3 10 3H22C26.5 3 29 5.5 29 10V13.5C22.5 16.2 10.5 16.2 3 13.5V10Z" fill="url(#sp-lg-prism-sheen)"/>
  <path d="M16 7.5L17.9 12.6L23 14.5L17.9 16.4L16 21.5L14.1 16.4L9 14.5L14.1 12.6L16 7.5Z" fill="#FFFFFF"/>
  <circle cx="23.2" cy="23.2" r="4.3" fill="rgba(255,255,255,0.94)"/>
  <path d="M23.2 21.2V25.2M21.2 23.2H25.2" stroke="var(--lg-accent)" stroke-width="1.8" stroke-linecap="round"/>
</svg>`;
  var DEFAULT_QUICK_BOARDS = [
    { name: "一般漫画", href: "thread.php?fid-49.html" },
    { name: "询问&求物", href: "thread.php?fid-48.html" },
    { name: "茶馆", href: "thread.php?fid-9.html" },
    { name: "免空资源区", href: "thread.php?fid-170.html" }
  ];
  var optics = createLiquidGlassOptics(() => ({
    theme: resolveColorMode(store.get("colorMode")),
    glassStyle: store.get("glassStyle") || "standard",
    strength: store.get("refractionStrength") || "standard"
  }));
  function applyThemeAttrs() {
    const html = document.documentElement;
    if (!html) return;
    const mode = resolveColorMode(store.get("colorMode"));
    html.setAttribute("data-lg-theme", mode);
    html.setAttribute("data-lg-accent", store.get("accent") || "clear");
    html.setAttribute("data-lg-glass", store.get("glassStyle") || "standard");
    html.setAttribute("data-lg-density", store.get("density") || "comfortable");
    html.setAttribute("data-lg-font", store.get("fontSize") || "medium");
    html.setAttribute("data-lg-wide", store.get("wideMode") ? "true" : "false");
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

  // src/themes/liquid-glass/overlays.js
  var toastTimer = null;
  function showToast(msg) {
    let bar = qs("#sp-lg-toast");
    if (!bar) {
      bar = el("div", { id: "sp-lg-toast", className: "lg-toast lg-overlay-glass", role: "status" });
      document.body.appendChild(bar);
    }
    bar.textContent = msg;
    bar.classList.add("is-open");
    optics.refresh(bar);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => bar.classList.remove("is-open"), 2500);
  }
  var openPopovers = /* @__PURE__ */ new Set();
  function closeAllPopovers() {
    openPopovers.forEach((p) => p.classList.remove("is-open"));
  }
  function openPopoverNear(pop, anchor) {
    closeAllPopovers();
    openPopovers.add(pop);
    pop.classList.add("is-open");
    const r = anchor.getBoundingClientRect();
    const pw = pop.offsetWidth || 240;
    const ph = pop.offsetHeight || 180;
    pop.style.left = `${Math.min(window.innerWidth - pw - 12, Math.max(12, r.left))}px`;
    pop.style.top = `${r.bottom + ph + 10 > window.innerHeight ? Math.max(12, r.top - ph - 8) : r.bottom + 8}px`;
    optics.refresh(pop);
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
      this.counterEl = el("span", { style: "font-size:13px;font-weight:700;font-family:var(--lg-font-mono);color:#fff;" });
      this.openLink = el("a", { className: "lg-icon-btn", target: "_blank", rel: "noopener", style: "color:#fff;", title: "打开原图", html: icon("open_new") });
      this.root = el("div", { className: "lg-lightbox", id: "sp-lg-lightbox" }, [
        this.imgEl,
        el("div", { className: "lg-lightbox-bar" }, [
          el("button", { type: "button", className: "lg-icon-btn", style: "color:#fff;", html: icon("chevron_left"), onClick: () => this.step(-1) }),
          this.counterEl,
          el("button", { type: "button", className: "lg-icon-btn", style: "color:#fff;", html: icon("chevron_right"), onClick: () => this.step(1) }),
          this.openLink,
          el("button", { type: "button", className: "lg-icon-btn", style: "color:#fff;", html: icon("close"), onClick: () => this.close() })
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
    const nav = el("nav", { className: "lg-pagination", "aria-label": "分页" });
    const push = (label, href, cur = false) => {
      nav.appendChild(cur ? el("span", { className: "lg-page-btn is-current", text: label }) : el("a", { className: "lg-page-btn", href, text: label }));
    };
    if (pag.prevHref) push("上一页", pag.prevHref);
    if (pag.currentPage > 3 && pag.buildPageUrl(1)) push("首页", pag.buildPageUrl(1));
    pag.items.forEach((it) => {
      if (!/^[«»<>]+$/.test(it.label)) push(it.label, it.href, it.current);
    });
    if (pag.totalPages > 0 && pag.currentPage < pag.totalPages - 2 && pag.buildPageUrl(pag.totalPages)) push("末页", pag.buildPageUrl(pag.totalPages));
    if (pag.nextHref) push("下一页", pag.nextHref);
    if (pag.goTemplate || pag.summary) {
      const jump = el("div", { className: "lg-page-jump" });
      if (pag.summary) jump.appendChild(el("span", { text: `${pag.summary}` }));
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
        jump.appendChild(el("button", { type: "button", className: "lg-btn lg-btn-sm lg-btn-tinted", text: "跳转", onClick: go }));
      }
      nav.appendChild(jump);
    }
    return nav;
  }
  function createControlCenter(onClose) {
    const seg = (key, opts, refreshOptics = false) => {
      const wrap = el("div", { className: "lg-segmented", style: "width:100%;justify-content:space-between;" });
      const buttons = [];
      opts.forEach(({ val, label }) => {
        const btn = el("button", {
          type: "button",
          className: `lg-seg-btn ${store.get(key) === val ? "is-active" : ""}`,
          dataset: { val },
          style: "flex:1;",
          text: label,
          onClick: () => {
            store.set(key, val);
            applyThemeAttrs();
            if (refreshOptics) optics.onConfigChange();
          }
        });
        buttons.push(btn);
        wrap.appendChild(btn);
      });
      store.onChange((_, changedKey) => {
        if (changedKey === key || changedKey === "*") {
          const cur = store.get(key);
          buttons.forEach((b) => b.classList.toggle("is-active", b.dataset.val === cur));
        }
      });
      return wrap;
    };
    const swatchRow = el("div", { className: "lg-swatch-row" });
    LG_ACCENTS.forEach((a) => {
      const btn = el("button", {
        type: "button",
        className: `lg-swatch ${store.get("accent") === a.id ? "is-active" : ""}`,
        title: a.name,
        style: `background:${a.swatch};`,
        html: store.get("accent") === a.id ? icon("check") : "",
        onClick: () => {
          store.set("accent", a.id);
          applyThemeAttrs();
          qsa(".lg-swatch", swatchRow).forEach((s, i) => {
            const act = LG_ACCENTS[i].id === a.id;
            s.classList.toggle("is-active", act);
            s.innerHTML = act ? icon("check") : "";
          });
          showToast(`强调色：${a.name}`);
        }
      });
      swatchRow.appendChild(btn);
    });
    const makeToggle = (key, label) => {
      const btn = el("button", {
        type: "button",
        className: `lg-btn lg-btn-sm ${store.get(key) ? "lg-btn-primary" : ""}`,
        style: "flex:1;",
        text: label,
        onClick: () => {
          const next = !store.get(key);
          store.set(key, next);
          applyThemeAttrs();
          btn.className = `lg-btn lg-btn-sm ${next ? "lg-btn-primary" : ""}`;
        }
      });
      return btn;
    };
    return el("section", { className: "lg-control-center lg-overlay-glass", id: "sp-lg-control-center", "aria-label": "控制中心" }, [
      el("div", { style: "display:flex;align-items:center;justify-content:space-between;" }, [
        el("strong", { text: "Liquid Glass 控制中心", style: "font-size:15px;" }),
        el("button", { type: "button", className: "lg-icon-btn", html: icon("close"), onClick: onClose })
      ]),
      el("div", { className: "lg-cc-tile" }, [
        el("span", { className: "lg-cc-label", text: "外观模式" }),
        seg("colorMode", [{ val: "auto", label: "自动" }, { val: "light", label: "浅色" }, { val: "dark", label: "深色" }], true)
      ]),
      el("div", { className: "lg-cc-tile" }, [
        el("span", { className: "lg-cc-label", text: "玻璃通透度" }),
        seg("glassStyle", [{ val: "clear", label: "水晶高透" }, { val: "standard", label: "标准玻璃" }, { val: "tinted", label: "高对比磨砂" }], true)
      ]),
      el("div", { className: "lg-cc-tile" }, [
        el("span", { className: "lg-cc-label", text: "光学折射与棱镜色散" }),
        seg("refractionStrength", [{ val: "subtle", label: "柔和" }, { val: "standard", label: "标准折射" }, { val: "strong", label: "RGB 棱镜" }], true)
      ]),
      el("div", { className: "lg-cc-tile" }, [
        el("span", { className: "lg-cc-label", text: "环境强调色" }),
        swatchRow
      ]),
      el("div", { style: "display:flex;gap:6px;flex-wrap:wrap;" }, [
        makeToggle("wideMode", "宽屏画布"),
        makeToggle("collapseNoticeByDefault", "折叠公告"),
        makeToggle("collapsePinnedByDefault", "折叠置顶")
      ]),
      el("div", { className: "lg-cc-tile" }, [
        el("span", { className: "lg-cc-label", text: "密度与阅读字号" }),
        el("div", { style: "display:flex;gap:8px;" }, [
          seg("density", [{ val: "comfortable", label: "舒适" }, { val: "compact", label: "紧凑" }]),
          seg("fontSize", [{ val: "small", label: "小" }, { val: "medium", label: "中" }, { val: "large", label: "大" }])
        ])
      ])
    ]);
  }
  function createSpotlight(forumTree, userCtx, onClose) {
    const inp = el("input", { type: "search", placeholder: "Spotlight 搜索版块、子版块、快捷命令或按 Enter 全站搜索..." });
    const list = el("div", { className: "lg-spot-list" });
    const quickCommands = [
      { label: "返回论坛首页", sub: "index.php", href: "index.php" },
      { label: "最新帖子动态", sub: "search2.php", href: "search2.php?orderway-postdate-asc-desc-newatc-1.html" },
      { label: "社区论坛任务", sub: "领取 SP 币", href: "plugin.php?H_name-tasks.html" },
      { label: "短消息中心", sub: "message.php", href: "message.php" },
      { label: "账号与设置中心", sub: "profile.php", href: "profile.php" },
      { label: "积分与钱包", sub: "userpay.php", href: "userpay.php" },
      { label: "个人空间", sub: userCtx.username, href: userCtx.userHref }
    ];
    const flatBoards = [];
    forumTree.forEach((cat) => {
      (cat.boards || []).forEach((b) => {
        flatBoards.push({ label: b.name, sub: cat.title, href: b.href });
        (b.subs || []).forEach((s) => flatBoards.push({ label: `${b.name} › ${s.name}`, sub: cat.title, href: s.href }));
      });
    });
    const render = (kw = "") => {
      list.innerHTML = "";
      const q = kw.trim().toLowerCase();
      const pool = [...quickCommands, ...flatBoards];
      const hits = q ? pool.filter((it) => `${it.label} ${it.sub}`.toLowerCase().includes(q)).slice(0, 18) : pool.slice(0, 14);
      if (q) {
        list.appendChild(el("a", {
          className: "lg-spot-item",
          href: `search.php?keyword=${encodeURIComponent(kw.trim())}`
        }, [
          el("span", { text: `全站搜索「${kw.trim()}」` }),
          el("span", { className: "lg-kbd", text: "Enter" })
        ]));
      }
      hits.forEach((h) => {
        list.appendChild(el("a", { className: "lg-spot-item", href: h.href }, [
          el("span", { text: h.label }),
          el("span", { style: "font-size:12px;color:var(--lg-text-secondary);", text: h.sub })
        ]));
      });
    };
    inp.addEventListener("input", () => render(inp.value));
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && inp.value.trim()) {
        const first = qs("a.lg-spot-item", list);
        if (first) location.href = first.href;
      }
    });
    render();
    const root = el("section", { className: "lg-spotlight lg-overlay-glass", id: "sp-lg-spotlight", role: "dialog", "aria-label": "Spotlight" }, [
      el("div", { className: "lg-spot-input-wrap" }, [
        el("span", { html: icon("search"), style: "color:var(--lg-accent);display:inline-flex;" }),
        inp,
        el("button", { type: "button", className: "lg-icon-btn", html: icon("close"), onClick: onClose })
      ]),
      list
    ]);
    return { root, focus: () => {
      inp.value = "";
      render();
      setTimeout(() => inp.focus(), 40);
    } };
  }
  function createForumDrawer(forumTree, onClose) {
    const body = el("div", { style: "flex:1;overflow-y:auto;padding:12px 16px 20px;display:flex;flex-direction:column;gap:12px;" });
    if (!forumTree.length) {
      body.appendChild(el("div", { className: "lg-card", text: "访问首页后将自动缓存全站版块目录。" }));
    } else {
      forumTree.forEach((cat) => {
        const group = el("div", { style: "display:flex;flex-direction:column;gap:6px;" }, [
          el("div", { className: "lg-side-section", text: cat.title })
        ]);
        (cat.boards || []).forEach((b) => {
          group.appendChild(el("a", { className: "lg-side-item", href: b.href, text: b.name }));
          if (b.subs?.length) {
            group.appendChild(el("div", { style: "display:flex;flex-wrap:wrap;gap:5px;padding-left:14px;" }, b.subs.slice(0, 10).map(
              (s) => el("a", { className: "lg-sub-chip", href: s.href, text: s.name })
            )));
          }
        });
        body.appendChild(group);
      });
    }
    return el("aside", { className: "lg-drawer lg-overlay-glass", id: "sp-lg-drawer" }, [
      el("div", { style: "padding:16px 18px 10px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--lg-sep);" }, [
        el("strong", { text: "全部版块", style: "font-size:15.5px;" }),
        el("button", { type: "button", className: "lg-icon-btn", html: icon("close"), onClick: onClose })
      ]),
      body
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

  // src/themes/liquid-glass/pages.js
  var SHELL_SEL = "#sp-lg-shell";
  function renderTags(tags = []) {
    return tags.map((t) => el("span", { className: `lg-badge lg-badge-${t.tone}`, text: t.label }));
  }
  function renderBoardCard(b) {
    const subs = b.subs || b.nestedSubs || [];
    return el("article", {
      className: "lg-board-card",
      dataset: { filterText: `${b.name} ${subs.map((s) => s.name).join(" ")}`.toLowerCase() }
    }, [
      el("div", { style: "display:flex;align-items:flex-start;justify-content:space-between;gap:10px;" }, [
        el("div", { style: "display:flex;align-items:flex-start;gap:11px;min-width:0;" }, [
          el("div", { className: `lg-board-icon ${b.hasNew ? "has-new" : ""}`, html: icon(b.isLocked ? "lock" : "forum") }),
          el("div", { style: "min-width:0;" }, [
            el("a", { className: "lg-board-title", href: b.href, text: b.name }),
            b.descHtml ? el("div", { className: "lg-board-desc", html: b.descHtml }) : null
          ])
        ]),
        b.todayCount ? el("span", { className: "lg-badge lg-badge-primary", text: `+${b.todayCount}` }) : null
      ]),
      subs.length ? el("div", { className: "lg-sub-wrap" }, subs.map((s) => el("a", { className: "lg-sub-chip", href: s.href, text: s.name }))) : null,
      b.statsText || b.lastTitle || b.authOnly ? el("div", { className: "lg-board-foot" }, [
        el("span", { text: b.statsText || (b.authOnly ? "认证论坛" : ""), style: "flex-shrink:0;" }),
        b.lastTitle ? el("div", { className: "lg-board-last", title: b.lastTitle }, [
          el("a", { href: b.lastHref, text: b.lastTitle }),
          b.lastMeta ? el("span", { text: ` · ${b.lastMeta}` }) : null
        ]) : null
      ]) : null
    ]);
  }
  function renderThreadRow(item) {
    return el("article", { className: "lg-thread-row", dataset: { filterText: item.filterText } }, [
      el("div", { className: `lg-thread-status is-${item.statusTone}`, html: icon(item.statusIcon) }),
      el("div", { className: "lg-thread-main" }, [
        el("div", { className: "lg-thread-title-line" }, [
          item.typeTag ? el("span", { className: "lg-badge lg-badge-secondary", text: item.typeTag }) : null,
          el("a", { className: "lg-thread-title", href: item.href, text: item.cleanTitle }),
          item.isNew ? el("span", { className: "lg-badge lg-badge-danger", text: "NEW" }) : null,
          ...renderTags(item.tags.slice(0, 4)),
          ...item.pageLinks.slice(0, 4).map((p) => el("a", { className: "lg-sub-chip", href: p.href, text: p.label }))
        ]),
        el("div", { className: "lg-thread-meta" }, [
          item.authorHref ? el("a", { href: item.authorHref, text: item.authorName }) : el("span", { text: item.authorName }),
          item.dateText ? el("span", { text: `· ${item.dateText}` }) : null,
          item.lastTime ? el("span", { text: `· 最新 ${item.lastTime}${item.lastAuthor ? ` (${item.lastAuthor})` : ""}` }) : null
        ])
      ]),
      el("div", { className: "lg-thread-stats" }, [
        el("span", { className: "lg-badge lg-badge-primary", text: `回复 ${item.replies}` }),
        item.views ? el("span", { className: "lg-badge lg-badge-neutral", text: `人气 ${item.views}` }) : null
      ])
    ]);
  }
  function renderIndexPage(mount, userCtx) {
    const data = extractIndexData();
    const stats = [
      userCtx.statsToday && `今日 ${userCtx.statsToday}`,
      userCtx.statsYesterday && `昨日 ${userCtx.statsYesterday}`,
      userCtx.statsMax && `最高日 ${userCtx.statsMax}`,
      userCtx.statsTotal
    ].filter(Boolean);
    mount.appendChild(el("section", { className: "lg-hero" }, [
      el("div", {}, [
        el("h1", { className: "lg-hero-title", text: "南+ South Plus" }),
        el("div", { style: "display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;" }, stats.map((s) => el("span", { className: "lg-badge lg-badge-neutral", text: s })))
      ]),
      el("div", { style: "display:flex;flex-wrap:wrap;gap:8px;" }, [
        el("a", { className: "lg-btn lg-btn-sm lg-btn-primary", href: "search2.php?orderway-postdate-asc-desc-newatc-1.html", html: `${icon("bolt")}<span>最新帖子</span>` }),
        el("a", { className: "lg-btn lg-btn-sm lg-btn-tinted", href: "job.php?action-sign.html", html: `${icon("check")}<span>标记已读</span>` }),
        el("a", { className: "lg-btn lg-btn-sm", href: "plugin.php?H_name-tasks.html", html: `${icon("task")}<span>社区任务</span>` })
      ])
    ]));
    if (data.notices.length) {
      mount.appendChild(el("div", { className: "lg-notice-strip" }, [
        el("span", { className: "lg-notice-icon", html: icon("campaign") }),
        el("strong", { text: "站点公告" }),
        ...data.notices.map((n) => el("a", { href: n.href, text: n.text }))
      ]));
    }
    if (data.feeds.length) {
      const segBar = el("div", { className: "lg-segmented" });
      const grid = el("div", { className: "lg-feeds-grid" });
      let activeTab = "all";
      const selectTab = (tabId) => {
        activeTab = tabId;
        qsa(".lg-seg-btn", segBar).forEach((b) => b.classList.toggle("is-active", b.dataset.tabId === tabId));
        renderFeeds();
      };
      const renderFeeds = () => {
        grid.innerHTML = "";
        (activeTab === "all" ? data.feeds : data.feeds.filter((f) => f.id === activeTab)).forEach((f) => {
          const list = feedsCtrl.getItems(f.id, activeTab === "all" ? 5 : 15);
          grid.appendChild(el("div", { className: "lg-feed-col" }, [
            el("div", { className: "lg-feed-head" }, [
              el("span", { text: f.title }),
              activeTab !== "all" ? el("a", { href: f.boardHref, text: "进入版块 ›", style: "font-size:12px;color:var(--lg-accent);font-weight:600;" }) : null
            ]),
            ...list.map((it, idx) => el("a", { className: "lg-feed-link", href: it.href, target: "_blank", title: it.title }, [
              el("span", { className: "lg-feed-rank", text: String(idx + 1) }),
              el("span", { className: "lg-feed-link-text", text: it.title }),
              it.meta ? el("span", { style: "font-size:11px;color:var(--lg-text-secondary);flex-shrink:0;", text: it.meta }) : null
            ])),
            activeTab === "all" ? el("button", { type: "button", className: "lg-feed-more", html: `<span>展开更多</span>${icon("chevron_right")}`, onClick: () => selectTab(f.id) }) : null
          ]));
        });
      };
      const feedsCtrl = createFeedsController(data.feeds, () => renderFeeds());
      [{ id: "all", title: "全部4栏" }, ...data.feeds].forEach((t) => {
        segBar.appendChild(el("button", {
          type: "button",
          className: `lg-seg-btn ${t.id === "all" ? "is-active" : ""}`,
          dataset: { tabId: t.id },
          text: t.title,
          onClick: () => selectTab(t.id)
        }));
      });
      renderFeeds();
      mount.appendChild(el("section", { className: "lg-card" }, [
        el("div", { className: "lg-toolbar-row", style: "margin-bottom:14px;" }, [
          el("strong", { text: "实时动态聚合", style: "font-size:15.5px;font-weight:700;" }),
          segBar
        ]),
        grid
      ]));
    }
    data.categories.forEach((cat) => {
      const acc = el("section", { className: "lg-accordion" }, [
        el("button", { type: "button", className: "lg-accordion-head", onClick: () => acc.classList.toggle("is-collapsed") }, [
          el("span", { text: `${cat.title} (${cat.boards.length})` }),
          el("span", { className: "lg-accordion-chev", html: icon("chevron_down") })
        ]),
        el("div", { className: "lg-accordion-body" }, [el("div", { className: "lg-board-grid" }, cat.boards.map(renderBoardCard))])
      ]);
      mount.appendChild(acc);
    });
    if (data.friendLinks.length) {
      mount.appendChild(el("section", { className: "lg-card" }, [
        el("div", { text: "友情链接", style: "font-weight:700;margin-bottom:8px;" }),
        el("div", { className: "lg-sub-wrap" }, data.friendLinks.map((f) => el("a", { className: "lg-chip", href: f.href, target: "_blank", rel: "noopener", text: f.name })))
      ]));
    }
  }
  function renderForumHeader(mount, crumbsInfo, isWall) {
    const hdr = extractForumHeaderData(document, crumbsInfo, isWall);
    const actions = el("div", { style: "display:flex;flex-wrap:wrap;align-items:center;gap:8px;" });
    if (hdr.listHref && hdr.wallHref) {
      actions.appendChild(el("div", { className: "lg-segmented" }, [
        el("a", { className: `lg-seg-btn ${!isWall ? "is-active" : ""}`, href: hdr.listHref, html: `${icon("list")}<span>列表</span>` }),
        el("a", { className: `lg-seg-btn ${isWall ? "is-active" : ""}`, href: hdr.wallHref, html: `${icon("grid")}<span>图墙</span>` })
      ]));
    }
    if (hdr.shortcutOrigA || hdr.shortcutFid) {
      actions.appendChild(el("button", { type: "button", className: "lg-btn lg-btn-sm lg-btn-tinted", html: `${icon("star")}<span>收藏版块</span>`, onClick: () => toggleForumShortcut(hdr.shortcutFid, hdr.shortcutOrigA, { onNotify: showToast }) }));
    }
    if (hdr.rssHref) actions.appendChild(el("a", { className: "lg-icon-btn", href: hdr.rssHref, target: "_blank", title: "RSS", html: icon("rss") }));
    if (hdr.postHref) actions.appendChild(el("a", { className: "lg-btn lg-btn-sm lg-btn-primary", href: hdr.postHref, html: `${icon("edit")}<span>发布新帖</span>` }));
    mount.appendChild(el("section", { className: "lg-hero" }, [
      el("div", {}, [
        el("h1", { className: "lg-hero-title", text: hdr.title }),
        el("p", { className: "lg-hero-sub", text: isWall ? "Apple Inset Grouped · 图墙画廊" : "Apple Inset Grouped · 主题列表" })
      ]),
      actions
    ]));
    if (hdr.noticeEl) {
      const acc = el("section", { className: `lg-accordion ${store.get("collapseNoticeByDefault") ? "is-collapsed" : ""}` }, [
        el("button", { type: "button", className: "lg-accordion-head", onClick: () => acc.classList.toggle("is-collapsed") }, [
          el("span", { style: "display:inline-flex;align-items:center;gap:8px;", html: `${icon("campaign")}<span>版块公告与发帖规范</span>` }),
          el("span", { className: "lg-accordion-chev", html: icon("chevron_down") })
        ]),
        el("div", { className: "lg-accordion-body lg-post-body" }, [hdr.noticeEl])
      ]);
      mount.appendChild(acc);
    }
    if (hdr.subForums.length) {
      const acc = el("section", { className: "lg-accordion" }, [
        el("button", { type: "button", className: "lg-accordion-head", onClick: () => acc.classList.toggle("is-collapsed") }, [
          el("span", { style: "display:inline-flex;align-items:center;gap:8px;", html: `${icon("forum")}<span>子版块 (${hdr.subForums.length})</span>` }),
          el("span", { className: "lg-accordion-chev", html: icon("chevron_down") })
        ]),
        el("div", { className: "lg-accordion-body" }, [el("div", { className: "lg-board-grid" }, hdr.subForums.map(renderBoardCard))])
      ]);
      mount.appendChild(acc);
    }
    if (hdr.filterChips.length || hdr.sortForm) {
      const row = el("div", { className: "lg-toolbar-row" });
      row.appendChild(el("div", { style: "display:flex;flex-wrap:wrap;gap:7px;" }, hdr.filterChips.map((c) => el("a", { className: `lg-chip ${c.active ? "is-selected" : ""}`, href: c.href, text: c.text }))));
      if (hdr.sortForm) {
        const sortBar = el("div", { style: "display:flex;gap:8px;flex-wrap:wrap;" });
        qsa("select", hdr.sortForm).forEach((origSel) => {
          const sel = el("select", { className: "lg-select", name: origSel.name });
          qsa("option", origSel).forEach((opt) => {
            const o = el("option", { value: opt.value, text: opt.textContent });
            if (opt.selected) o.selected = true;
            sel.appendChild(o);
          });
          sel.addEventListener("change", () => {
            origSel.value = sel.value;
            hdr.sortForm.submit();
          });
          sortBar.appendChild(sel);
        });
        if (hdr.readlogBtn) sortBar.appendChild(el("button", { type: "button", className: "lg-btn lg-btn-sm", html: `${icon("history")}<span>浏览记录</span>`, onClick: () => hdr.readlogBtn.click() }));
        row.appendChild(sortBar);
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
      const acc = el("section", { className: `lg-accordion ${collapsed ? "is-collapsed" : ""}` }, [
        el("button", { type: "button", className: "lg-accordion-head", onClick: () => acc.classList.toggle("is-collapsed") }, [
          el("span", { style: "display:inline-flex;align-items:center;gap:8px;", html: `${icon("push_pin")}<span>置顶与公告 (${data.pinned.length})</span>` }),
          el("span", { className: "lg-accordion-chev", html: icon("chevron_down") })
        ]),
        el("div", { className: "lg-accordion-body", style: "padding:0;" }, [el("div", {}, data.pinned.map(renderThreadRow))])
      ]);
      mount.appendChild(acc);
    }
    if (data.normals.length) {
      mount.appendChild(el("section", { className: "lg-inset-group" }, data.normals.map(renderThreadRow)));
    } else if (data.pinned.length && data.nextPageHref) {
      mount.appendChild(el("div", { className: "lg-card", style: "display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;" }, [
        el("span", { text: "第 1 页仅包含置顶与公告帖。" }),
        el("a", { className: "lg-btn lg-btn-sm lg-btn-primary", href: data.nextPageHref, text: "前往第 2 页 →" })
      ]));
    } else if (!data.pinned.length) {
      mount.appendChild(el("div", { className: "lg-card", text: "当前版块暂无主题帖。" }));
    }
    const botPag = renderPagination(data.pagination);
    if (botPag) mount.appendChild(botPag);
    return data.pagination;
  }
  function renderThreadWallPage(mount, crumbsInfo) {
    renderForumHeader(mount, crumbsInfo, true);
    const data = extractThreadWallData(document, SHELL_SEL);
    if (data.pinned.length) {
      const acc = el("section", { className: `lg-accordion ${store.get("collapsePinnedByDefault") ? "is-collapsed" : ""}` }, [
        el("button", { type: "button", className: "lg-accordion-head", onClick: () => acc.classList.toggle("is-collapsed") }, [
          el("span", { style: "display:inline-flex;align-items:center;gap:8px;", html: `${icon("push_pin")}<span>置顶主题 (${data.pinned.length})</span>` }),
          el("span", { className: "lg-accordion-chev", html: icon("chevron_down") })
        ]),
        el("div", { className: "lg-accordion-body", style: "padding:0;" }, [el("div", {}, data.pinned.map(renderThreadRow))])
      ]);
      mount.appendChild(acc);
    }
    const grid = el("section", { className: `lg-wall-grid ${store.get("wallAspect") === "contain" ? "is-contain" : ""}` });
    const seg = el("div", { className: "lg-segmented" });
    [{ v: "cover", l: "裁剪填充" }, { v: "contain", l: "完整比例" }].forEach(({ v, l }) => {
      const btn = el("button", {
        type: "button",
        className: `lg-seg-btn ${store.get("wallAspect") === v ? "is-active" : ""}`,
        text: l,
        onClick: () => {
          store.set("wallAspect", v);
          grid.classList.toggle("is-contain", v === "contain");
          qsa(".lg-seg-btn", seg).forEach((b) => b.classList.toggle("is-active", b === btn));
        }
      });
      seg.appendChild(btn);
    });
    mount.appendChild(el("div", { className: "lg-toolbar-row" }, [el("strong", { text: `资源图墙 (${data.cards.length})`, style: "font-size:13.5px;color:var(--lg-text-secondary);" }), seg]));
    const topPag = renderPagination(data.pagination);
    if (topPag) mount.appendChild(topPag);
    data.cards.forEach((c) => {
      grid.appendChild(el("article", { className: "lg-wall-card", dataset: { filterText: c.filterText } }, [
        el("div", { className: "lg-wall-media" }, [
          c.isNoImg ? el("div", { style: "height:100%;display:flex;align-items:center;justify-content:center;color:var(--lg-text-tertiary);font-size:12px;", text: "暂无封面" }) : el("a", { href: c.href, target: "_blank" }, [el("img", { src: c.imgSrc, loading: "lazy", referrerpolicy: "no-referrer", alt: c.parsed.clean })]),
          el("div", { className: "lg-wall-overlay" }, [
            !c.isNoImg ? el("button", { type: "button", className: "lg-wall-float", html: icon("zoom_in"), onClick: (e) => {
              e.preventDefault();
              Lightbox.open(data.wallImages, c.imgIndex);
            } }) : null,
            c.tid ? el("button", { type: "button", className: "lg-wall-float", html: icon("bookmark"), onClick: (e) => {
              e.preventDefault();
              favorThread(c.tid, { onNotify: showToast });
            } }) : null
          ])
        ]),
        el("div", { className: "lg-wall-body" }, [
          c.parsed.tags.length ? el("div", { style: "display:flex;flex-wrap:wrap;gap:4px;" }, renderTags(c.parsed.tags.slice(0, 4))) : null,
          el("a", { className: "lg-wall-title", href: c.href, target: "_blank", text: c.parsed.clean }),
          el("div", { className: "lg-wall-foot" }, [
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
    const fontSeg = el("div", { className: "lg-segmented" });
    const fontBtns = [];
    [{ k: "small", l: "小" }, { k: "medium", l: "中" }, { k: "large", l: "大" }].forEach(({ k, l }) => {
      const btn = el("button", {
        type: "button",
        className: `lg-seg-btn ${store.get("fontSize") === k ? "is-active" : ""}`,
        dataset: { val: k },
        text: l,
        onClick: () => {
          store.set("fontSize", k);
          applyThemeAttrs();
        }
      });
      fontBtns.push(btn);
      fontSeg.appendChild(btn);
    });
    store.onChange((_, key) => {
      if (key === "fontSize" || key === "*") {
        const cur = store.get("fontSize");
        fontBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.val === cur));
      }
    });
    mount.appendChild(el("section", { className: "lg-card", style: "display:flex;flex-direction:column;gap:12px;" }, [
      data.parsedTitle.tags.length ? el("div", { style: "display:flex;flex-wrap:wrap;gap:5px;" }, renderTags(data.parsedTitle.tags)) : null,
      el("h1", { className: "lg-hero-title", style: "font-size:clamp(18px,2.2vw,23px);line-height:1.35;", text: data.rawTitle }),
      el("div", { className: "lg-toolbar-row" }, [
        el("div", { style: "display:flex;flex-wrap:wrap;gap:6px;" }, [
          data.prevThreadHref ? el("a", { className: "lg-btn lg-btn-sm", href: data.prevThreadHref, html: `${icon("chevron_left")}<span>上一主题</span>` }) : null,
          data.nextThreadHref ? el("a", { className: "lg-btn lg-btn-sm", href: data.nextThreadHref, html: `<span>下一主题</span>${icon("chevron_right")}` }) : null,
          data.opOnlyHref ? el("a", { className: "lg-btn lg-btn-sm lg-btn-tinted", href: data.opOnlyHref, html: `${icon("eye")}<span>只看楼主</span>` }) : null,
          data.tid ? el("button", { type: "button", className: "lg-btn lg-btn-sm lg-btn-tinted", html: `${icon("bookmark")}<span>收藏主题</span>`, onClick: () => favorThread(data.tid, { onNotify: showToast }) }) : null,
          el("button", {
            type: "button",
            className: "lg-btn lg-btn-sm",
            html: `${icon("copy")}<span>复制链接</span>`,
            onClick: async () => {
              const ok = await copyText(location.href);
              showToast(ok ? "已复制帖子链接" : "复制失败，请手动复制地址栏");
            }
          }),
          data.printHref ? el("a", { className: "lg-icon-btn", href: data.printHref, title: "打印", html: icon("print") }) : null
        ]),
        el("div", { style: "display:flex;align-items:center;gap:8px;flex-wrap:wrap;" }, [
          fontSeg,
          data.replyPageHref ? el("a", { className: "lg-btn lg-btn-sm lg-btn-primary", href: data.replyPageHref, html: `${icon("reply")}<span>高级回复</span>` }) : null,
          data.newPostHref ? el("a", { className: "lg-btn lg-btn-sm lg-btn-tinted", href: data.newPostHref, html: `${icon("edit")}<span>发新帖</span>` }) : null
        ])
      ])
    ]));
    const topPag = renderPagination(data.pagination);
    if (topPag) mount.appendChild(topPag);
    const authorPop = el("div", { className: "lg-popover lg-overlay-glass", id: "sp-lg-author-pop" });
    document.body.appendChild(authorPop);
    const list = el("div", { className: "lg-post-list" });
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
          b.node.replaceWith(el("div", { className: "lg-buy-card is-unlocked" }, [
            el("div", {}, [el("strong", { text: "资源已解锁 · 已购买" }), el("div", { text: b.text, style: "font-size:12.5px;color:var(--lg-text-secondary);" })]),
            el("span", { className: "lg-badge lg-badge-primary", text: "已购买" })
          ]));
        } else {
          b.node.replaceWith(el("div", { className: "lg-buy-card" }, [
            el("div", {}, [el("strong", { text: "付费资源内容" }), el("div", { text: b.text, style: "font-size:12.5px;color:var(--lg-text-secondary);" })]),
            el("button", {
              type: "button",
              className: "lg-btn lg-btn-primary",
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
        className: "lg-avatar-btn",
        title: "查看作者信息",
        onClick: (e) => {
          e.stopPropagation();
          authorPop.innerHTML = "";
          authorPop.appendChild(el("div", { text: f.authorName, style: "font-weight:700;font-size:15px;margin-bottom:8px;" }));
          if (f.showFace) {
            const stats = htmlToLines(f.showFace).filter((l) => /^(UID|发帖|SP币|注册时间):/i.test(l));
            if (stats.length) authorPop.appendChild(el("div", { style: "display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px;" }, stats.map((s) => el("span", { className: "lg-badge lg-badge-neutral", text: s }))));
            qsa(".listread li a", f.showFace).forEach((actA) => {
              authorPop.appendChild(el("button", {
                type: "button",
                className: "lg-menu-item",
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
            authorPop.appendChild(el("a", { className: "lg-menu-item", href: f.authorHref, target: "_blank", text: "访问作者主页" }));
          }
          openPopoverNear(authorPop, avatarBtn);
        }
      }, [el("img", { src: f.avatarSrc || "images/face/none.gif", alt: f.authorName, referrerpolicy: "no-referrer" })]);
      list.appendChild(el("article", { className: `lg-post-card ${f.isOP ? "is-op" : ""}`, id: `sp-floor-${f.anchorName}` }, [
        el("header", { className: "lg-post-head" }, [
          el("div", { style: "display:flex;align-items:center;gap:12px;" }, [
            avatarBtn,
            el("div", {}, [
              el("div", { style: "display:flex;align-items:center;gap:6px;" }, [
                f.authorHref ? el("a", { href: f.authorHref, target: "_blank", text: f.authorName, style: "font-weight:700;" }) : el("strong", { text: f.authorName }),
                f.isOP ? el("span", { className: "lg-badge lg-badge-primary", text: "楼主" }) : null
              ]),
              el("div", { text: `${f.timeText}${f.bianjiText ? ` · ${f.bianjiText}` : ""}`, style: "font-size:12px;color:var(--lg-text-secondary);" })
            ])
          ]),
          el("span", { className: "lg-badge lg-badge-neutral", text: f.floorText })
        ]),
        createReplyBanner(f.replyTarget, data.floors, "lg-reply-banner", icon("reply")),
        el("div", { className: "lg-post-body" }, [f.contentBox]),
        f.markEl ? el("div", { style: "margin:0 22px 14px;padding:10px 14px;border-radius:14px;background:var(--lg-surface-sub);font-size:12.5px;" }, [f.markEl]) : null,
        f.commentEl ? el("div", { style: "margin:0 22px 14px;padding:10px 14px;border-radius:14px;background:var(--lg-surface-sub);font-size:12.5px;" }, [f.commentEl]) : null,
        el("footer", { className: "lg-post-foot" }, [
          el("div", { style: "display:flex;gap:6px;flex-wrap:wrap;" }, [
            f.replyOrigA ? el("button", {
              type: "button",
              className: "lg-btn lg-btn-sm lg-btn-tinted",
              html: `${icon("reply")}<span>回复</span>`,
              onClick: () => triggerFloorReply(f, data.quickReplyForm, qs("#sp-lg-qreply"), { onNotify: showToast, onTarget: qreplyTarget.update })
            }) : null,
            createActionLink(f.quoteOrigA, "lg-btn lg-btn-sm", `${icon("quote")}<span>引用</span>`),
            f.editHref ? el("a", { className: "lg-btn lg-btn-sm lg-btn-tinted", href: f.editHref, html: `${icon("edit")}<span>编辑</span>` }) : null,
            ...(f.bianjiActions || []).map((act) => createActionLink(act.origA, "lg-btn lg-btn-sm", "", act.text)),
            f.favorOrigA ? el("button", { type: "button", className: "lg-btn lg-btn-sm", html: `${icon("bookmark")}<span>收藏</span>`, onClick: () => favorThread(data.tid, { onNotify: showToast }) }) : null
          ]),
          el("div", { style: "display:flex;gap:6px;align-items:center;" }, [
            f.onlyAuthorHref ? el("a", { className: "lg-chip", href: f.onlyAuthorHref, text: "只看该作者" }) : null,
            ...f.peacemakers.map((pm) => {
              pm.classList.add("lg-chip");
              return pm;
            })
          ])
        ])
      ]));
    });
    mount.appendChild(list);
    const botPag = renderPagination(data.pagination);
    if (botPag) mount.appendChild(botPag);
    const qreplyTarget = createQreplyTargetBar(data.quickReplyForm, { barCls: "lg-qreply-target", btnCls: "lg-icon-btn", closeIconHtml: icon("close") });
    if (data.quickReplyForm) {
      const ta = qs("textarea", data.quickReplyForm);
      ta?.addEventListener("keydown", (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
          e.preventDefault();
          data.quickReplyForm.requestSubmit?.() || data.quickReplyForm.submit();
        }
      });
      mount.appendChild(el("section", { className: "lg-native-host", id: "sp-lg-qreply" }, [
        el("div", { style: "display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;" }, [
          el("strong", { text: "快速回复", style: "font-size:15.5px;" }),
          el("span", { className: "lg-kbd", text: "⌘/Ctrl + Enter 提交" })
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
    mount.appendChild(el("section", { className: "lg-hero" }, [
      el("div", {}, [el("h1", { className: "lg-hero-title", text: data.forumName ? `${data.modeTitle} · ${data.forumName}` : data.modeTitle })]),
      el("a", { className: "lg-btn lg-btn-sm", href: data.backHref, html: `${icon("chevron_left")}<span>返回版块</span>` })
    ]));
    if (data.postRuleEl) mount.appendChild(el("div", { className: "lg-notice-strip" }, [data.postRuleEl]));
    const card = el("section", { className: "lg-native-host" }, [data.form]);
    if (data.previewForm) card.appendChild(data.previewForm);
    mount.appendChild(card);
  }
  function renderUserPage(mount, userCtx) {
    const data = extractUserSpaceData(document, userCtx);
    const honorRow = el("div", { style: "display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:4px;font-size:13px;color:var(--lg-text-secondary);" });
    if (data.honorEl) honorRow.appendChild(data.honorEl);
    if (data.setHonorEl) {
      data.setHonorEl.classList.add("lg-chip");
      honorRow.appendChild(data.setHonorEl);
    }
    mount.appendChild(el("section", { className: "lg-hero" }, [
      el("div", { style: "display:flex;align-items:center;gap:14px;" }, [
        el("img", { src: data.avatarSrc, alt: data.profileName, referrerpolicy: "no-referrer", style: "width:68px;height:68px;border-radius:20px;object-fit:cover;border:1.5px solid var(--lg-sep);" }),
        el("div", {}, [
          el("h1", { className: "lg-hero-title", text: data.profileName }),
          honorRow,
          el("div", { style: "display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;" }, data.statLines.map((l) => el("span", { className: "lg-badge lg-badge-neutral", text: l })))
        ])
      ]),
      el("div", { style: "display:flex;flex-wrap:wrap;gap:8px;" }, data.actions.map((a) => el("a", { className: "lg-btn lg-btn-sm lg-btn-tinted", href: a.href, text: a.text })))
    ]));
    if (data.tabs.length) mount.appendChild(el("nav", { style: "display:flex;flex-wrap:wrap;gap:7px;" }, data.tabs.map((t) => el("a", { className: `lg-chip ${t.active ? "is-selected" : ""}`, href: t.href, text: t.text }))));
    if (data.uMain && data.uSide) {
      mount.appendChild(el("div", { className: "lg-u-grid" }, [el("div", { className: "lg-native-host" }, [data.uMain]), el("div", { className: "lg-native-host" }, [data.uSide])]));
    } else if (data.uProfileMain || data.uProfileSide) {
      mount.appendChild(el("div", { className: data.uProfileSide ? "lg-u-grid" : "" }, [
        data.uProfileMain ? el("div", { className: "lg-native-host" }, [data.uProfileMain]) : null,
        data.uProfileSide ? el("div", { className: "lg-native-host" }, [data.uProfileSide]) : null
      ]));
    } else if (data.uMain || data.uContent) {
      mount.appendChild(el("div", { className: "lg-native-host" }, [data.uMain || data.uContent]));
    } else {
      renderGenericPage(mount);
    }
  }
  function renderSettingsCenterPage(mount, crumbsInfo, routeType) {
    const data = extractSettingsCenterData(document, crumbsInfo, routeType);
    mount.appendChild(el("section", { className: "lg-hero" }, [
      el("div", {}, [el("h1", { className: "lg-hero-title", text: data.title }), el("p", { className: "lg-hero-sub", text: data.desc })]),
      el("a", { className: "lg-btn lg-btn-sm lg-btn-primary", href: data.actionHref, text: data.actionLabel })
    ]));
    const host = el("div", { className: "lg-native-host" });
    if (data.contentWrap) host.appendChild(data.contentWrap);
    else renderGenericPage(host);
    if (data.menuItems.length) {
      mount.appendChild(el("div", { className: "lg-settings-grid" }, [
        el("aside", { className: "lg-settings-nav" }, data.menuItems.map((m) => el("a", { className: m.active ? "is-active" : "", href: m.href, text: m.text }))),
        host
      ]));
    } else {
      mount.appendChild(host);
    }
  }
  function renderTasksPage(mount) {
    const data = extractTasksData(document);
    mount.appendChild(el("section", { className: "lg-hero" }, [
      el("div", {}, [el("h1", { className: "lg-hero-title", text: "社区论坛任务" }), el("p", { className: "lg-hero-sub", text: data.introLines[0] || "完成社区指定任务领取 SP 币奖励" })]),
      data.opsTabs.length ? el("nav", { className: "lg-segmented" }, data.opsTabs.map((t) => el("a", { className: `lg-seg-btn ${t.active ? "is-active" : ""}`, href: t.href, text: t.text }))) : null
    ]));
    if (data.tasks.length) {
      mount.appendChild(el("section", { className: "lg-task-grid" }, data.tasks.map((t) => {
        const actionHost = el("div", { style: "display:inline-flex;align-items:center;" });
        if (t.actionCell) while (t.actionCell.firstChild) actionHost.appendChild(t.actionCell.firstChild);
        return el("article", { className: "lg-task-card", dataset: { filterText: t.filterText } }, [
          el("div", { style: "display:flex;align-items:flex-start;gap:12px;" }, [
            el("div", { style: "width:48px;height:48px;border-radius:14px;background:var(--lg-surface-sub);display:flex;align-items:center;justify-content:center;flex-shrink:0;", html: t.iconSrc ? `<img src="${escapeHtml(t.iconSrc)}" alt="" style="width:38px;height:38px;object-fit:contain;">` : icon("task") }),
            el("div", { style: "min-width:0;" }, [
              el("strong", { text: t.title, style: "font-size:15px;" }),
              el("div", { style: "display:flex;flex-wrap:wrap;gap:5px;margin-top:5px;" }, [
                t.popularity ? el("span", { className: "lg-badge lg-badge-neutral", text: t.popularity }) : null,
                t.validity ? el("span", { className: "lg-badge lg-badge-primary", text: t.validity }) : null
              ])
            ])
          ]),
          t.descText ? el("div", { text: t.descText, style: "font-size:13px;color:var(--lg-text-secondary);" }) : null,
          el("div", { style: "display:flex;align-items:center;justify-content:space-between;margin-top:auto;padding-top:8px;border-top:1px solid var(--lg-sep);" }, [
            t.rewardText ? el("span", { className: "lg-badge lg-badge-warn", html: `${icon("coins")}<span>${escapeHtml(t.rewardText)}</span>` }) : el("span"),
            actionHost
          ])
        ]);
      })));
    } else {
      mount.appendChild(el("div", { className: "lg-card", text: data.emptyText || "当前分类暂无任务。" }));
    }
  }
  function renderSearchPage(mount) {
    mount.appendChild(el("section", { className: "lg-hero" }, [el("div", {}, [el("h1", { className: "lg-hero-title", text: "全站高级搜索" }), el("p", { className: "lg-hero-sub", text: "也可随时按 ⌘K / Ctrl+K 打开 Spotlight 极速跳转" })])]));
    const form = qs('form[name="sF"]');
    if (form) {
      const kw = new URLSearchParams(location.search).get("keyword");
      const kwInp = qs('input[name="keyword"]', form);
      if (kw && kwInp && !kwInp.value) kwInp.value = kw;
      mount.appendChild(el("section", { className: "lg-native-host" }, [form]));
    } else renderGenericPage(mount);
  }
  function renderSearchResultsPage(mount, crumbsInfo) {
    const data = extractSearchResultsData(document, crumbsInfo, SHELL_SEL);
    mount.appendChild(el("section", { className: "lg-hero" }, [
      el("div", {}, [el("h1", { className: "lg-hero-title", text: `${data.title} (${data.rows.length})` })]),
      el("a", { className: "lg-btn lg-btn-sm lg-btn-tinted", href: "search.php", html: `${icon("search")}<span>高级搜索</span>` })
    ]));
    const topPag = renderPagination(data.pagination);
    if (topPag) mount.appendChild(topPag);
    if (data.rows.length) {
      mount.appendChild(el("section", { className: "lg-inset-group" }, data.rows.map((r) => el("article", { className: "lg-thread-row", dataset: { filterText: r.filterText } }, [
        el("div", { className: `lg-thread-status is-${r.statusTone}`, html: icon(r.statusIcon) }),
        el("div", { className: "lg-thread-main" }, [
          el("div", { className: "lg-thread-title-line" }, [
            r.forumName ? el("a", { className: "lg-badge lg-badge-secondary", href: r.forumHref, text: r.forumName }) : null,
            el("a", { className: "lg-thread-title", href: r.href, target: "_blank", text: r.parsed.clean }),
            ...renderTags(r.parsed.tags.slice(0, 3))
          ]),
          el("div", { className: "lg-thread-meta" }, [r.authorName ? el("span", { text: `作者: ${r.authorName}` }) : null, r.lastInfo ? el("span", { text: `· ${r.lastInfo}` }) : null])
        ]),
        el("div", { className: "lg-thread-stats" }, [el("span", { className: "lg-badge lg-badge-primary", text: `回复 ${r.replies}` }), r.views ? el("span", { className: "lg-badge lg-badge-neutral", text: `人气 ${r.views}` }) : null])
      ]))));
    } else mount.appendChild(el("div", { className: "lg-card", text: "未找到符合条件的主题帖。" }));
    const botPag = renderPagination(data.pagination);
    if (botPag) mount.appendChild(botPag);
    return data.pagination;
  }
  function renderAuthPage(mount) {
    const { form, isRegister } = extractAuthData(document);
    const card = el("section", { className: "lg-auth-card lg-overlay-glass lg-native-host" }, [
      el("h1", { className: "lg-hero-title", text: isRegister ? "注册 南+ South Plus" : "登录 南+ South Plus" })
    ]);
    if (form) card.appendChild(form);
    else renderGenericPage(card);
    mount.appendChild(card);
  }
  function renderRedirectPage() {
    if (qs("#sp-lg-redirect")) return;
    const data = extractRedirectData(document);
    Array.from(document.body.children).forEach((ch) => {
      if (ch.tagName !== "SCRIPT") ch.style.display = "none";
    });
    document.body.appendChild(el("div", { id: "sp-lg-backdrop" }, [el("div", { className: "lg-orb lg-orb-1" }), el("div", { className: "lg-orb lg-orb-2" }), el("div", { className: "lg-orb lg-orb-3" })]));
    document.body.appendChild(el("main", { id: "sp-lg-redirect", className: "lg-status-screen" }, [
      el("div", { className: "lg-status-card lg-overlay-glass" }, [
        el("div", { style: "width:54px;height:54px;border-radius:18px;background:var(--lg-accent-soft);color:var(--lg-accent);display:inline-flex;align-items:center;justify-content:center;", html: icon("check") }),
        el("h1", { text: data.statusTitle, style: "margin:0;font-size:20px;" }),
        el("p", { text: data.statusSub, style: "margin:0;font-size:13.5px;color:var(--lg-text-secondary);" }),
        el("div", { style: "display:flex;gap:10px;margin-top:8px;" }, [
          el("a", { className: "lg-btn lg-btn-primary", href: data.targetHref, text: "立即前往 →" }),
          el("a", { className: "lg-btn lg-btn-tinted", href: "index.php", text: "返回首页" })
        ])
      ])
    ]));
    optics.init();
  }
  function renderGenericPage(mount) {
    const legacyMain = qs("#main");
    if (!legacyMain) return;
    const host = el("section", { className: "lg-native-host" });
    while (legacyMain.firstChild) host.appendChild(legacyMain.firstChild);
    mount.appendChild(host);
  }

  // src/themes/liquid-glass/shell.js
  function mountLiquidGlassShell(route) {
    if (qs("#sp-lg-shell")) return;
    if (route.type === "redirect") {
      renderRedirectPage();
      document.documentElement.classList.remove("sp-lg-loading");
      document.documentElement.classList.add("sp-lg-ready");
      return;
    }
    document.body.appendChild(el("div", { id: "sp-lg-backdrop" }, [
      el("div", { className: "lg-orb lg-orb-1" }),
      el("div", { className: "lg-orb lg-orb-2" }),
      el("div", { className: "lg-orb lg-orb-3" })
    ]));
    const userCtx = extractUserContext(document, userProfileCache);
    const forumTree = extractForumTree(document, forumTreeCache);
    const crumbsInfo = extractBreadcrumbs(document);
    const shell = el("div", {
      id: "sp-lg-shell",
      className: store.get("sidebarOpen") ? "" : "sidebar-collapsed"
    });
    const scrim = el("div", { className: "lg-scrim" });
    const closeModals = () => {
      scrim.classList.remove("is-open");
      controlCenter.classList.remove("is-open");
      spotlightObj.root.classList.remove("is-open");
      forumDrawer.classList.remove("is-open");
      shell.classList.remove("sidebar-mobile-open");
      closeAllPopovers();
    };
    scrim.addEventListener("click", closeModals);
    const controlCenter = createControlCenter(closeModals);
    const spotlightObj = createSpotlight(forumTree, userCtx, closeModals);
    const forumDrawer = createForumDrawer(forumTree, closeModals);
    const openControlCenter = () => {
      const wasOpen = controlCenter.classList.contains("is-open");
      closeModals();
      if (!wasOpen) {
        scrim.classList.add("is-open");
        controlCenter.classList.add("is-open");
        optics.refresh(controlCenter);
      }
    };
    const openSpotlight = () => {
      closeModals();
      scrim.classList.add("is-open");
      spotlightObj.root.classList.add("is-open");
      spotlightObj.focus();
      optics.refresh(spotlightObj.root);
    };
    const openDrawer = () => {
      closeModals();
      scrim.classList.add("is-open");
      forumDrawer.classList.add("is-open");
      optics.refresh(forumDrawer);
    };
    const toggleSidebar = () => {
      if (window.innerWidth <= 920) {
        const wasOpen = shell.classList.contains("sidebar-mobile-open");
        closeModals();
        if (!wasOpen) {
          scrim.classList.add("is-open");
          shell.classList.add("sidebar-mobile-open");
          setTimeout(() => optics.refresh(sidebar), 100);
        }
        return;
      }
      const next = !store.get("sidebarOpen");
      store.set("sidebarOpen", next);
      shell.classList.toggle("sidebar-collapsed", !next);
      if (next) setTimeout(() => optics.refresh(sidebar), 100);
    };
    const quickBoards = (userCtx.shortcuts && userCtx.shortcuts.length ? userCtx.shortcuts : DEFAULT_QUICK_BOARDS).slice(0, 5);
    const totalBoards = forumTree.reduce((sum, c) => sum + (c.boards?.length || 0), 0);
    const sidebar = el("aside", { className: "lg-sidebar lg-lens", "aria-label": "侧边导航" }, [
      el("div", { className: "lg-side-head" }, [
        el("a", { className: "lg-side-brand", href: "index.php", title: "返回 南+ 首页" }, [
          el("span", { html: BRAND_LOGO_SVG, style: "display:inline-flex;" }),
          el("span", { text: "南+" }),
          el("span", { className: "lg-brand-pill", text: "Glass" })
        ]),
        el("button", { type: "button", className: "lg-icon-btn", title: "折叠侧栏", html: icon("sidebar_left"), onClick: toggleSidebar })
      ]),
      el("button", { type: "button", className: "lg-side-cta", html: `${icon("forum")}<span>探索版块</span>`, onClick: openDrawer }),
      el("div", { className: "lg-side-section", text: "探索" }),
      el("a", { className: `lg-side-item ${route.type === "index" ? "is-active" : ""}`, href: "index.php", html: `${icon("home")}<span>讨论区</span>` }),
      el("button", {
        type: "button",
        className: "lg-side-item",
        html: `${icon("grid")}<span>全部版块</span>${totalBoards ? `<span class="lg-side-badge">${totalBoards}</span>` : ""}`,
        onClick: openDrawer
      }),
      el("a", { className: `lg-side-item ${route.type === "search" || route.type === "search_results" ? "is-active" : ""}`, href: "search.php", html: `${icon("search")}<span>全站搜索</span>` }),
      el("a", { className: `lg-side-item ${route.type === "tasks" ? "is-active" : ""}`, href: "plugin.php?H_name-tasks.html", html: `${icon("task")}<span>社区任务</span>` }),
      el("div", { className: "lg-side-divider" }),
      el("div", { className: "lg-side-section", text: "个人" }),
      el("a", { className: `lg-side-item ${route.type === "message" ? "is-active" : ""}`, href: "message.php", html: `${icon("mail")}<span>短消息${userCtx.hasUnreadMsg ? " ●" : ""}</span>` }),
      el("a", { className: `lg-side-item ${route.type === "user" || route.type === "profile" ? "is-active" : ""}`, href: userCtx.userHref, html: `${icon("person")}<span>${userCtx.loggedIn ? "个人中心" : "登录 / 注册"}</span>` }),
      el("div", { className: "lg-side-divider" }),
      el("div", { className: "lg-side-section", text: "常用版块" }),
      ...quickBoards.map((b) => el("a", { className: "lg-side-item", href: b.href, html: `${icon("star")}<span>${escapeHtml(b.name)}</span>` })),
      el("div", { style: "flex:1;" }),
      el("div", { className: "lg-side-divider" }),
      el("button", { type: "button", className: "lg-side-item", html: `${icon("shield")}<span>屏蔽配置</span>`, onClick: () => {
        if (!triggerNativePeacemaker()) showToast("当前页无原站屏蔽挂点");
      } }),
      el("button", { type: "button", className: "lg-side-item", html: `${icon("control_center")}<span>主题与玻璃设置</span>`, onClick: openControlCenter })
    ]);
    const searchInp = el("input", {
      type: "search",
      placeholder: route.isForum || route.type === "search_results" || route.type === "tasks" ? "过滤当前页，或按 Enter 站内搜索..." : "过滤版块，或按 Enter 站内搜索..."
    });
    searchInp.addEventListener("input", () => {
      const q = searchInp.value.trim().toLowerCase();
      qsa("[data-filter-text]", mainContent).forEach((n) => {
        n.style.display = !q || (n.dataset.filterText || "").includes(q) ? "" : "none";
      });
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
      className: "lg-icon-btn",
      title: "切换明暗主题",
      html: icon(resolveColorMode(store.get("colorMode")) === "dark" ? "light_mode" : "dark_mode"),
      onClick: () => {
        const next = resolveColorMode(store.get("colorMode")) === "dark" ? "light" : "dark";
        store.set("colorMode", next);
        applyThemeAttrs();
        syncThemeBtnIcon();
        optics.onConfigChange();
      }
    });
    store.onChange((_, key) => {
      if (key === "colorMode" || key === "*") syncThemeBtnIcon();
    });
    const spText = userCtx.sp ? /[a-z]/i.test(userCtx.sp) ? userCtx.sp : `${userCtx.sp} SP` : "";
    const topbar = el("header", { className: "lg-topbar" }, [
      el("div", { className: "lg-topbar-cluster lg-lens" }, [
        el("button", { type: "button", className: "lg-icon-btn", title: "折叠 / 展开侧栏", html: icon("sidebar_left"), onClick: toggleSidebar })
      ]),
      el("div", { className: "lg-search-capsule lg-lens" }, [
        el("span", { html: icon("search"), style: "color:var(--lg-text-secondary);display:inline-flex;" }),
        searchInp,
        el("button", { type: "button", className: "lg-kbd", text: "⌘K", title: "打开 Spotlight", style: "cursor:pointer;", onClick: openSpotlight })
      ]),
      el("div", { className: "lg-topbar-cluster lg-lens" }, [
        themeBtn,
        el("button", { type: "button", className: "lg-icon-btn", title: "Liquid Glass 控制中心", html: icon("control_center"), onClick: openControlCenter }),
        el("a", { className: "lg-user-chip", href: userCtx.userHref, title: userCtx.loggedIn ? `个人空间 · ${userCtx.username}` : "登录 / 注册" }, [
          userCtx.avatar ? el("img", { className: "lg-user-avatar", src: userCtx.avatar, alt: userCtx.username, referrerpolicy: "no-referrer" }) : el("span", { html: icon("person"), style: "display:inline-flex;padding-left:4px;" }),
          el("span", { text: userCtx.username }),
          spText ? el("span", { className: "lg-sp-pill", text: spText }) : null
        ])
      ])
    ]);
    const mainContent = el("main", { className: "lg-content-wrap" });
    if (crumbsInfo.crumbs.length && route.type !== "index") {
      const bc = el("nav", { className: "lg-crumbs" });
      crumbsInfo.crumbs.forEach((c, idx) => {
        if (idx > 0) bc.appendChild(el("span", { text: "›" }));
        bc.appendChild(el("a", { href: c.href, className: c.isCurrent ? "is-current" : "", text: c.text }));
      });
      mainContent.appendChild(bc);
    }
    let activePag = null;
    if (route.type === "index") renderIndexPage(mainContent, userCtx);
    else if (route.type === "thread_list") activePag = renderThreadListPage(mainContent, crumbsInfo);
    else if (route.type === "thread_wall") activePag = renderThreadWallPage(mainContent, crumbsInfo);
    else if (route.type === "read") activePag = renderReadPage(mainContent);
    else if (route.type === "post") renderPostPage(mainContent, crumbsInfo);
    else if (route.type === "user") renderUserPage(mainContent, userCtx);
    else if (route.isSettingsCenter) renderSettingsCenterPage(mainContent, crumbsInfo, route.type);
    else if (route.type === "tasks") renderTasksPage(mainContent);
    else if (route.type === "search") renderSearchPage(mainContent);
    else if (route.type === "search_results") activePag = renderSearchResultsPage(mainContent, crumbsInfo);
    else if (route.isAuth) renderAuthPage(mainContent);
    else renderGenericPage(mainContent);
    const dock = el("nav", { className: "lg-dock lg-lens", "aria-label": "快捷悬浮栏" }, [
      el("a", { className: "lg-dock-btn", href: "index.php", html: `${icon("home")}<span class="lg-dock-label">首页</span>` }),
      el("button", { type: "button", className: "lg-dock-btn", html: `${icon("forum")}<span class="lg-dock-label">版块</span>`, onClick: openDrawer }),
      el("button", { type: "button", className: "lg-dock-btn", html: `${icon("command")}<span class="lg-dock-label">Spotlight</span>`, onClick: openSpotlight }),
      route.type === "read" ? el("button", { type: "button", className: "lg-dock-btn", html: `${icon("reply")}<span class="lg-dock-label">回复</span>`, onClick: () => {
        const qr = qs("#sp-lg-qreply textarea");
        if (qr) {
          qr.scrollIntoView({ behavior: "smooth", block: "center" });
          qr.focus();
        }
      } }) : null,
      el("button", { type: "button", className: "lg-dock-btn", html: `${icon("arrow_up")}<span class="lg-dock-label">顶部</span>`, onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }) })
    ]);
    let lastY = window.scrollY;
    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      dock.classList.toggle("is-condensed", y > 180 && y > lastY);
      lastY = y;
    }, { passive: true });
    dock.addEventListener("mouseenter", () => dock.classList.remove("is-condensed"));
    shell.appendChild(sidebar);
    shell.appendChild(el("div", { className: "lg-main-col" }, [topbar, mainContent]));
    document.body.appendChild(shell);
    document.body.appendChild(dock);
    document.body.appendChild(scrim);
    document.body.appendChild(controlCenter);
    document.body.appendChild(spotlightObj.root);
    document.body.appendChild(forumDrawer);
    document.addEventListener("click", closeAllPopovers);
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSpotlight();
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
      } else if (e.key === "g" || e.key === "G") {
        e.preventDefault();
        forumDrawer.classList.contains("is-open") ? closeModals() : openDrawer();
      } else if (e.key === "t" || e.key === "T") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if ((e.key === "r" || e.key === "R") && route.type === "read") {
        const qr = qs("#sp-lg-qreply textarea");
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
        GM_registerMenuCommand("打开 Liquid Glass 控制中心", openControlCenter);
        GM_registerMenuCommand("打开 Spotlight (⌘K)", openSpotlight);
      } catch (_) {
      }
    }
    document.documentElement.classList.remove("sp-lg-loading");
    document.documentElement.classList.add("sp-lg-ready");
    optics.init();
  }

  // src/themes/liquid-glass/index.js
  var STYLE_IDS = ["sp-lg-tokens", "sp-lg-core", "sp-lg-pages"];
  if (isHtmlDocument(document)) {
    watchSystemColorScheme(() => {
      if (store.get("colorMode") === "auto") {
        applyThemeAttrs();
        optics.onConfigChange();
      }
    });
    onDocumentElementReady((html) => {
      html.classList.add("sp-lg-loading");
      applyThemeAttrs();
      injectStyle("sp-lg-tokens", tokens_default);
    });
    const bootstrap = () => {
      try {
        const route = detectRoute();
        injectStyle("sp-lg-core", core_default);
        injectStyle("sp-lg-pages", pages_default);
        applyThemeAttrs();
        mountLiquidGlassShell(route);
        ensureStylesLast(STYLE_IDS);
      } catch (err) {
        document.documentElement?.classList.remove("sp-lg-loading");
        console.error("[South Plus Liquid Glass] bootstrap failed:", err);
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

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const pkg = JSON.parse(await fs.readFile(path.join(rootDir, 'package.json'), 'utf8'));

const COMMON_MATCHES = [
  '*://south-plus.net/*',
  '*://*.south-plus.net/*',
  '*://south-plus.org/*',
  '*://*.south-plus.org/*',
  '*://north-plus.net/*',
  '*://*.north-plus.net/*',
  '*://white-plus.net/*',
  '*://*.white-plus.net/*',
  '*://level-plus.net/*',
  '*://*.level-plus.net/*',
  '*://spring-plus.net/*',
  '*://*.spring-plus.net/*',
  '*://summer-plus.net/*',
  '*://*.summer-plus.net/*',
  '*://snow-plus.net/*',
  '*://*.snow-plus.net/*',
  '*://soul-plus.net/*',
  '*://*.soul-plus.net/*',
  '*://blue-plus.net/*',
  '*://*.blue-plus.net/*',
  '*://east-plus.net/*',
  '*://*.east-plus.net/*',
  '*://imoutolove.me/*',
  '*://*.imoutolove.me/*'
];

const COMMON_EXCLUDES = [
  '*://*/simple/*',
  '*://*/rss.php*',
  '*://*/pw_ajax.php*',
  '*://*/ck.php*'
];

const svgDataIcon = (svg) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.replace(/\s+/g, ' ').trim())}`;

const TARGETS = [
  {
    id: 'md3e',
    name: 'South Plus MD3E — 南+ Material Design 3 Expressive',
    namespace: 'https://south-plus.net/md3e',
    description: '将南+ (South Plus / North Plus 等镜像站) 重构为 Google Material Design 3 Expressive (MD3E) 视觉风格与现代交互操作逻辑',
    icon: svgDataIcon('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="2" y="2" width="28" height="28" rx="10" fill="#B33B5F"/><path d="M16 7.2L17.9 12.1L22.8 14L17.9 15.9L16 20.8L14.1 15.9L9.2 14L14.1 12.1Z" fill="#FFF"/><circle cx="22.5" cy="22.5" r="4.8" fill="#FFDCBE"/><path d="M22.5 20.2V24.8M20.2 22.5H24.8" stroke="#2D1600" stroke-width="1.9" stroke-linecap="round"/></svg>'),
    entry: 'src/themes/md3e/index.js',
    outfile: 'dist/south-plus-md3e.user.js'
  },
  {
    id: 'liquid-glass',
    name: 'South Plus Liquid Glass — 南+ 苹果液态玻璃重构',
    namespace: 'https://south-plus.net/liquid-glass',
    description: '将南+ (South Plus / North Plus 等镜像站) 全面重构为 Apple Liquid Glass (macOS Tahoe 26 / iOS 26 HIG) 真实光学折射材质与交互体验',
    icon: svgDataIcon('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><defs><linearGradient id="g" x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#2E6BFF"/><stop offset="100%" stop-color="#64D2FF"/></linearGradient></defs><rect x="2" y="2" width="28" height="28" rx="9" fill="url(#g)"/><path d="M16 7.5L17.9 12.6L23 14.5L17.9 16.4L16 21.5L14.1 16.4L9 14.5L14.1 12.6Z" fill="#FFF"/><circle cx="23.2" cy="23.2" r="4.3" fill="#FFF"/><path d="M23.2 21.2V25.2M21.2 23.2H25.2" stroke="#2E6BFF" stroke-width="1.8" stroke-linecap="round"/></svg>'),
    entry: 'src/themes/liquid-glass/index.js',
    outfile: 'dist/south-plus-liquid-glass.user.js'
  },
  {
    id: 'fluent2',
    name: 'South Plus Fluent 2 — 南+ 微软 Fluent 2 重构',
    namespace: 'https://south-plus.net/fluent2',
    description: '将南+ (South Plus / North Plus 等镜像站) 全面重构为 Microsoft Fluent 2 (Windows 11 Bloom Mica / WinUI 3) 视觉风格与交互体验',
    icon: svgDataIcon('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#3CC5FF"/><stop offset="52%" stop-color="#0F6CBD"/><stop offset="100%" stop-color="#2B3BA6"/></linearGradient></defs><rect x="2" y="2" width="28" height="28" rx="7.5" fill="url(#g)"/><rect x="7" y="7" width="7.5" height="7.5" rx="2.2" fill="#FFF" opacity="0.96"/><rect x="17.5" y="7" width="7.5" height="7.5" rx="2.2" fill="#FFF" opacity="0.72"/><rect x="7" y="17.5" width="7.5" height="7.5" rx="2.2" fill="#FFF" opacity="0.72"/><path d="M21.25 18.2V24.3M18.2 21.25H24.3" stroke="#FFF" stroke-width="2.4" stroke-linecap="round"/></svg>'),
    entry: 'src/themes/fluent2/index.js',
    outfile: 'dist/south-plus-fluent2.user.js'
  }
];

function buildBanner(target) {
  const isDev = pkg.version.includes('dev');
  const branch = isDev ? 'dev' : 'main';
  const rawUrl = `https://raw.githubusercontent.com/Jenision/south-plus-redesign/${branch}/${target.outfile}`;
  const matchLines = COMMON_MATCHES.map((m) => `// @match        ${m}`).join('\n');
  const excludeLines = COMMON_EXCLUDES.map((e) => `// @exclude      ${e}`).join('\n');
  return `// ==UserScript==
// @name         ${target.name}
// @namespace    ${target.namespace}
// @version      ${pkg.version}
// @description  ${target.description}
// @author       Jenision
// @icon         ${target.icon}
// @homepageURL  https://github.com/Jenision/south-plus-redesign
// @supportURL   https://github.com/Jenision/south-plus-redesign/issues
// @updateURL    ${rawUrl}
// @downloadURL  ${rawUrl}
${matchLines}
${excludeLines}
// @run-at       document-start
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @license      MIT
// ==/UserScript==
`;
}

const cssTextPlugin = {
  name: 'css-text-inline',
  setup(build) {
    build.onLoad({ filter: /\.css$/ }, async (args) => {
      const raw = await fs.readFile(args.path, 'utf8');
      const transformed = await esbuild.transform(raw, {
        loader: 'css',
        minifyWhitespace: true,
        minifySyntax: true
      });
      return {
        contents: `export default ${JSON.stringify(transformed.code.trim())};`,
        loader: 'js'
      };
    });
  }
};

const isWatch = process.argv.includes('--watch');
const onlyArg = process.argv.find((a) => a.startsWith('--only='));
const onlyId = onlyArg ? onlyArg.slice('--only='.length) : '';
const activeTargets = onlyId ? TARGETS.filter((t) => t.id === onlyId) : TARGETS;

if (!activeTargets.length) {
  console.error(`[build] Unknown target: ${onlyId}`);
  process.exit(1);
}

function makeBuildOptions(target) {
  return {
    entryPoints: [path.join(rootDir, target.entry)],
    outfile: path.join(rootDir, target.outfile),
    bundle: true,
    format: 'iife',
    target: ['es2020'],
    charset: 'utf8',
    minify: false,
    legalComments: 'none',
    banner: { js: buildBanner(target) },
    plugins: [cssTextPlugin]
  };
}

if (isWatch) {
  const contexts = [];
  for (const target of activeTargets) {
    const outDir = path.dirname(path.join(rootDir, target.outfile));
    await fs.mkdir(outDir, { recursive: true });
    const ctx = await esbuild.context(makeBuildOptions(target));
    await ctx.watch();
    contexts.push(ctx);
  }
  console.log(`[build] Watching ${activeTargets.map((t) => t.id).join(', ')} (${pkg.version})...`);
} else {
  for (const target of activeTargets) {
    const outPath = path.join(rootDir, target.outfile);
    await fs.mkdir(path.dirname(outPath), { recursive: true });
    await esbuild.build(makeBuildOptions(target));
    const stat = await fs.stat(outPath);
    const content = await fs.readFile(outPath, 'utf8');
    const lines = content.split('\n').length;
    console.log(`[${target.id}] Built ${target.outfile} (${lines} lines, ${(stat.size / 1024).toFixed(1)} KB)`);
  }
}

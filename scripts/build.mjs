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
  '*://*/pw_ajax.php*'
];

const TARGETS = [
  {
    id: 'md3e',
    name: 'South Plus MD3E — 南+ Material Design 3 Expressive',
    namespace: 'https://south-plus.net/md3e',
    description: '将南+ (South Plus / North Plus 等镜像站) 重构为 Google Material Design 3 Expressive (MD3E) 视觉风格与现代交互操作逻辑',
    entry: 'src/themes/md3e/index.js',
    outfile: 'md3e/south-plus-md3e.user.js'
  },
  {
    id: 'liquid-glass',
    name: 'South Plus Liquid Glass — 南+ 苹果液态玻璃重构',
    namespace: 'https://south-plus.net/liquid-glass',
    description: '将南+ (South Plus / North Plus 等镜像站) 全面重构为 Apple Liquid Glass (macOS Tahoe 26 / iOS 26 HIG) 真实光学折射材质与交互体验',
    entry: 'src/themes/liquid-glass/index.js',
    outfile: 'liquid-glass/south-plus-liquid-glass.user.js'
  },
  {
    id: 'fluent2',
    name: 'South Plus Fluent 2 — 南+ 微软 Fluent 2 重构',
    namespace: 'https://south-plus.net/fluent2',
    description: '将南+ (South Plus / North Plus 等镜像站) 全面重构为 Microsoft Fluent 2 (Windows 11 Bloom Mica / WinUI 3) 视觉风格与交互体验',
    entry: 'src/themes/fluent2/index.js',
    outfile: 'fluent2/south-plus-fluent2.user.js'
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
// @homepageURL  https://github.com/Jenision/south-plus-redesign
// @supportURL   https://github.com/Jenision/south-plus-redesign/issues
// @updateURL    ${rawUrl}
// @downloadURL  ${rawUrl}
${matchLines}
${excludeLines}
// @run-at       document-start
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_addStyle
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

<!-- spell-checker: disable -->

<div align="center">
  <h1>South Plus Redesign</h1>
</div>
<br>
<div align="center">

「 南+ 现代设计语言重构脚本合集 — MD3E / Liquid Glass / Fluent 2 」

</div>

> 当前项目处于 **`v1.0.0` 正式发布前的模块化重构与测试阶段**（开发版本号冻结为 `1.0.0-dev`），所有重构代码与问题修复均在 `dev` 分支迭代，待完整验收通过后统一合并至 `main` 并发布首个正式版 `v1.0.0`。

## 开发版安装 (`dev` 分支预览)

需要浏览器装有 [Tampermonkey](https://tampermonkey.net/)、[Violentmonkey](https://violentmonkey.github.io/) 或 [ScriptCat](https://docs.scriptcat.org/) 插件，按个人喜好**挑选其中一套**安装（请勿同时启用多套主题脚本）：

| 主题风格 | 开发版 (jsDelivr 源) | 开发版 (GitHub 源) | 正式版 | 详细说明 |
| :--- | :--- | :--- | :--- | :--- |
| **Material Design 3 Expressive (MD3E)** | [安装 `1.0.0-dev`](https://cdn.jsdelivr.net/gh/Jenision/south-plus-redesign@dev/md3e/south-plus-md3e.user.js) | [安装 `1.0.0-dev`](https://raw.githubusercontent.com/Jenision/south-plus-redesign/dev/md3e/south-plus-md3e.user.js) | 暂未发版 | [查看](./md3e/README.md) |
| **Apple Liquid Glass (macOS Tahoe / iOS 26)** | [安装 `1.0.0-dev`](https://cdn.jsdelivr.net/gh/Jenision/south-plus-redesign@dev/liquid-glass/south-plus-liquid-glass.user.js) | [安装 `1.0.0-dev`](https://raw.githubusercontent.com/Jenision/south-plus-redesign/dev/liquid-glass/south-plus-liquid-glass.user.js) | 暂未发版 | [查看](./liquid-glass/README.md) |
| **Microsoft Fluent 2 (Win11 Bloom Mica)** | [安装 `1.0.0-dev`](https://cdn.jsdelivr.net/gh/Jenision/south-plus-redesign@dev/fluent2/south-plus-fluent2.user.js) | [安装 `1.0.0-dev`](https://raw.githubusercontent.com/Jenision/south-plus-redesign/dev/fluent2/south-plus-fluent2.user.js) | 暂未发版 | [查看](./fluent2/README.md) |

## 三套独立设计语言架构

仓库采用 **「无头共享内核 (`src/shared/`) + 三套完全独立的规范主题层 (`src/themes/*/`)」** 架构，通过 `esbuild` 多入口分别打包并自动压缩内联 CSS：

- **`src/shared/`**：100% 与视觉无关的南+ 底层协议与解析层（15 类页面路由识别、用户信息/版块树/`#cate_children`/分页/标题标签/图墙/楼层付费与评分/任务/搜索解析器、PHPWind AJAX 协议、存储迁移、屏蔽面板桥接）。
- **`src/themes/md3e/`**：严格遵循 Google Material Design 3 Expressive（5 套动态色板、可折叠 Navigation Rail、Top App Bar、Squircle FAB、Material Ripple、按路由注入 CSS）。
- **`src/themes/liquid-glass/`**：严格遵循 Apple Liquid Glass HIG 三层架构（升级版 `optics.js` 1/4 象限对称 SDF 物理折射 + 矢量双光源 Fresnel + 分级 RGB 棱镜色散、离岸悬浮 Sidebar、胶囊顶栏、控制中心、`⌘K` Spotlight、iOS 26 自动收折 Dock）。
- **`src/themes/fluent2/`**：严格遵循 Microsoft Fluent 2 / WinUI 3（动态呼吸 Bloom Mica 画布、定制 SVG 徽标、TitleBar + AutoSuggestBox、可折叠 NavigationView + 内联 TreeView、帖子粘性 CommandBar、Pivot 滑动条、Fluent Reveal 悬停微光、Win11 右侧设置抽屉）。

## 开发、构建与测试规范

```bash
npm install
npm run build        # 构建全部 3 套 .user.js（支持 --only=md3e / liquid-glass / fluent2）
npm run dev          # 监听 src/ 变化实时增量构建
npm test             # 运行 node:test 单元测试
```

- **分支策略**：日常开发与 Bug 修复均在 `dev` 分支进行；`main` 仅在确认稳定发版时合并更新。
- **版本号冻结**：开发期间保持 `1.0.0-dev` 不变，不递增版本号、不写入正式更新日志；仅在正式发版时统一更新版本号与变更日志并打 Tag。

## 快捷键

| 按键 | MD3E | Liquid Glass | Fluent 2 |
| :--- | :--- | :--- | :--- |
| `Ctrl/⌘ + K` | — | 打开 Spotlight 全局命令面板 | 聚焦顶部 AutoSuggestBox |
| `/` | 聚焦搜索 / 页内过滤 | 聚焦搜索 / 页内过滤 | 聚焦顶部 AutoSuggestBox |
| `G` | 打开 / 关闭版块目录抽屉 | 打开 / 关闭版块目录抽屉 | — |
| `R` | （看帖页）聚焦快速回复框 | （看帖页）聚焦快速回复框 | — |
| `T` | 返回页面顶部 | 返回页面顶部 | — |
| `[` / `]` | 上一页 / 下一页 | 上一页 / 下一页 | `[` 折叠导航 / `]` 下一页 |
| `Esc` | 关闭灯箱 / 抽屉 / 弹窗 | 关闭灯箱 / Spotlight / 控制中心 | 关闭灯箱 / 建议框 / 设置抽屉 |
| `Ctrl/⌘ + Enter` | — | 快速回复框提交 | — |

## 开源许可

[MIT License](./LICENSE).

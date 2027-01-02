<div align="center"><a name="readme-top"></a>

# [South Plus Redesign][github-project-link]

> 南+ 现代设计语言重构脚本合集 — MD3E / Liquid Glass / Fluent 2

**简体中文** · [反馈问题][github-issues-link] · [开源许可](./LICENSE)

<!-- SHIELD GROUP -->

[![GitHub stars][github-stars-shield]][github-stars-link]
[![GitHub forks][github-forks-shield]][github-forks-link]
[![GitHub issues][github-issues-shield]][github-issues-link]
[![license MIT][github-license-shield]][github-license-link]

</div>

> [!NOTE]
> 当前项目处于 **`v1.0.0` 正式发布前的模块化重构与测试阶段**（开发版本号冻结为 `1.0.0-dev`），所有重构代码与问题修复均在 `dev` 分支迭代，待完整验收通过后统一合并至 `main` 并发布首个正式版 `v1.0.0`。

<details>
<summary><kbd>目录树</kbd></summary>

#### TOC
- [🌟 功能特性](#-功能特性)
- [🌐 兼容环境](#-兼容环境)
- [💻 安装指南](#-安装指南)
- [⌨️ 快捷键](#-快捷键)
- [🔧 本地开发与构建](#-本地开发与构建)
- [🔄 更新日志](#-更新日志)
- [🤝 参与贡献](#-参与贡献)
- [🖼️ 效果预览](#-效果预览)
- [🙏 特别鸣谢](#-特别鸣谢)
- [📈 项目统计](#-项目统计)
- [🎁 欢迎打赏](#-欢迎打赏)
</details>

## 🌟 功能特性

- [x] **无头共享解析内核（`src/shared/`）**：100% 与视觉无关的南+ 底层协议与解析层，覆盖全站 15 类页面路由识别、用户信息/版块树/`#cate_children`/分页/标题标签/图墙/楼层付费与评分/任务/搜索解析器、PHPWind AJAX 协议、存储迁移与屏蔽面板桥接。
- [x] **South Plus MD3E（`src/themes/md3e/`）**：严格遵循 Google Material Design 3 Expressive（5 套动态色板、可折叠 Navigation Rail、Top App Bar、Squircle FAB、Material Ripple、按路由注入压缩 CSS）。
- [x] **South Plus Liquid Glass（`src/themes/liquid-glass/`）**：严格遵循 Apple Liquid Glass HIG 三层架构（升级版 `optics.js` 1/4 象限对称 SDF 物理折射 + 矢量双光源 Fresnel + 分级 RGB 棱镜色散、离岸悬浮 Sidebar、胶囊顶栏、控制中心、`⌘K` Spotlight、iOS 26 自动收折 Dock）。
- [x] **South Plus Fluent 2（`src/themes/fluent2/`）**：严格遵循 Microsoft Fluent 2 / WinUI 3（动态呼吸 Bloom Mica 画布、定制 SVG 徽标、TitleBar + AutoSuggestBox、可折叠 NavigationView + 内联 TreeView、帖子粘性 CommandBar、Pivot 滑动条、Fluent Reveal 悬停微光与 Win11 右侧设置抽屉）。

## 🌐 兼容环境

浏览器类型 | 支持的脚本管理器
:---: | :---:
Chrome / Edge（Chromium 内核） | [Tampermonkey][Tampermonkey], [Violentmonkey][Violentmonkey], [ScriptCat][ScriptCat]
Firefox（Gecko 内核） | [Tampermonkey][Tampermonkey], [Violentmonkey][Violentmonkey]
Safari（macOS / iOS） | [Tampermonkey][Tampermonkey], [Stay][Stay]

## 💻 安装指南

1. 安装用户脚本管理器：
   - 推荐：[Tampermonkey][Tampermonkey]、[Violentmonkey][Violentmonkey] 或 [ScriptCat][ScriptCat]
2. **基于 Chrome / Chromium 内核浏览器：**
   1. 务必开启“扩展程序”管理中的 **“开发者模式”**
   2. 务必开启“扩展程序”管理中脚本管理器扩展的 **“允许运行用户脚本”**
   3. 具体可参考 [Tampermonkey 官方指引](https://www.tampermonkey.net/faq.php#Q209)
3. 按个人喜好**挑选其中一套**主题脚本安装：

| 主题风格 | 开发版 (jsDelivr 源) | 开发版 (GitHub 源) | 正式版 (`main`) | 详细说明 |
| :--- | :---: | :---: | :---: | :---: |
| **Material Design 3 Expressive (MD3E)** | [安装 `1.0.0-dev`][md3e-jsdelivr] | [安装 `1.0.0-dev`][md3e-github] | 暂未发版 | [查看](./docs/md3e.md) |
| **Apple Liquid Glass (macOS Tahoe / iOS 26)** | [安装 `1.0.0-dev`][lg-jsdelivr] | [安装 `1.0.0-dev`][lg-github] | 暂未发版 | [查看](./docs/liquid-glass.md) |
| **Microsoft Fluent 2 (Win11 Bloom Mica)** | [安装 `1.0.0-dev`][fluent2-jsdelivr] | [安装 `1.0.0-dev`][fluent2-github] | 暂未发版 | [查看](./docs/fluent2.md) |

4. 刷新南+ 页面后，脚本即可生效。

> [!IMPORTANT]
> 三套主题脚本相互独立，**请勿同时启用多套主题脚本**，以免样式与 DOM 结构冲突。

## ⌨️ 快捷键

| 按键 | MD3E | Liquid Glass | Fluent 2 |
| :---: | :--- | :--- | :--- |
| `Ctrl/⌘ + K` | — | 打开 Spotlight 全局命令面板 | 聚焦顶部 AutoSuggestBox |
| `/` | 聚焦搜索 / 页内过滤 | 聚焦搜索 / 页内过滤 | 聚焦顶部 AutoSuggestBox |
| `G` | 打开 / 关闭版块目录抽屉 | 打开 / 关闭版块目录抽屉 | — |
| `B` | — | — | 折叠 / 展开侧边导航栏 |
| `R` | （看帖页）聚焦快速回复框 | （看帖页）聚焦快速回复框 | （看帖页）聚焦快速回复框 |
| `T` | 返回页面顶部 | 返回页面顶部 | 返回页面顶部 |
| `[` / `]` | 上一页 / 下一页 | 上一页 / 下一页 | 上一页 / 下一页 |
| `←` / `→` | （灯箱内）切换上一张 / 下一张图片 | （灯箱内）切换上一张 / 下一张图片 | （灯箱内）切换上一张 / 下一张图片 |
| `Esc` | 关闭灯箱 / 抽屉 / 弹窗 | 关闭灯箱 / Spotlight / 控制中心 | 关闭灯箱 / 建议框 / 设置抽屉 |
| `Ctrl/⌘ + Enter` | 快速回复框提交 | 快速回复框提交 | 快速回复框提交 |

## 🔧 本地开发与构建

1. 克隆仓库并安装依赖：
   ```bash
   git clone -b dev https://github.com/Jenision/south-plus-redesign.git
   cd south-plus-redesign
   npm install
   ```
2. 构建与测试：
   ```bash
   npm run build   # 构建全部 3 套 .user.js（支持 --only=md3e / liquid-glass / fluent2）
   npm run dev     # 监听 src/ 变化实时增量构建
   npm test        # 运行 node:test 单元测试
   ```

> [!NOTE]
> **分支与发版规范**：
> - 日常开发与测试在 `dev` 分支进行；`main` 仅在正式发版时合并更新。
> - 开发期间版本号冻结为 `1.0.0-dev`，仅在正式发版时统一更新版本号、更新日志并打 Tag。

<div align="right">

[![][back-to-top]](#readme-top)

</div>

## 🔄 更新日志

### 最新版本

#### v1.0.0-dev (开发中)

1. 架构重构：
   - 建立无头共享解析内核（`src/shared/`）与三套独立设计语言主题层（`src/themes/*/`）。
   - 采用 `esbuild` 多入口打包并按路由压缩内联 CSS，统一输出产物至 `dist/`，主题说明文档归档至 `docs/`。
2. 体验优化：
   - 修复三套主题的编辑按钮、信息流预取与排版细节。

<div align="right">

[![][back-to-top]](#readme-top)

</div>

## 🤝 参与贡献

欢迎通过以下方式参与贡献：

1. 提交议题（Issue）反馈页面解析异常、样式兼容问题或交互建议
2. 提交 Pull Request 完善解析器、主题视觉或单元测试

[![][pr-welcome-shield]][pr-welcome-link]

## 🖼️ 效果预览

<div align="center">

#### Material Design 3 Expressive (MD3E)
<img src="./images/preview-md3e.png" alt="South Plus MD3E 预览图" width="85%" />

#### Apple Liquid Glass
<img src="./images/preview-liquid-glass.png" alt="South Plus Liquid Glass 预览图" width="85%" />

#### Microsoft Fluent 2
<img src="./images/preview-fluent2.png" alt="South Plus Fluent 2 预览图" width="85%" />

</div>

## 🙏 特别鸣谢

### 核心团队

- [Jenision](https://github.com/Jenision) - 项目作者

### 设计与参考

- Google [Material Design 3 Expressive](https://m3.material.io/)
- Apple [Human Interface Guidelines — Liquid Glass](https://developer.apple.com/design/human-interface-guidelines/)
- Microsoft [Fluent 2 Design System](https://fluent2.microsoft.design/)
- README 排版参考：[maboloshi/github-chinese](https://github.com/maboloshi/github-chinese)

### 开源许可

本项目基于 [MIT License](./LICENSE) 开源。

<div align="right">

[![][back-to-top]](#readme-top)

</div>

## 📈 项目统计

<a href="https://star-history.dera.page/#Jenision/south-plus-redesign&Timeline">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://star-history.dera.page/svg?repos=Jenision/south-plus-redesign&type=Timeline&theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://star-history.dera.page/svg?repos=Jenision/south-plus-redesign&type=Timeline" />
    <img alt="Star History Chart" src="https://star-history.dera.page/svg?repos=Jenision/south-plus-redesign&type=Timeline" width="75%" />
  </picture>
</a>

<div align="right">

[![][back-to-top]](#readme-top)

</div>

## 🎁 欢迎打赏

| 微信赞赏 | 支付宝赞赏 |
| :---: | :---: |
| <img src="./images/wechat.jpg" alt="WeChat QRcode" width="200" /><br><small>☕ 喝点咖啡继续干 ☕</small> | <img src="./images/alipay.jpg" alt="AliPay QRcode" width="200" /><br><small>🌶️ 来包辣条吧~ 🍪</small> |

<!-- LINK GROUP -->

[back-to-top]: https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square
[github-project-link]: https://github.com/Jenision/south-plus-redesign "South Plus Redesign"
[github-issues-link]: https://github.com/Jenision/south-plus-redesign/issues "议题"
[github-issues-shield]: https://img.shields.io/github/issues/Jenision/south-plus-redesign?style=flat-square&logo=github&label=Issue
[github-stars-link]: https://github.com/Jenision/south-plus-redesign/stargazers "星标"
[github-stars-shield]: https://img.shields.io/github/stars/Jenision/south-plus-redesign?style=flat-square&logo=github&label=Star
[github-forks-link]: https://github.com/Jenision/south-plus-redesign/network "复刻"
[github-forks-shield]: https://img.shields.io/github/forks/Jenision/south-plus-redesign?style=flat-square&logo=github&label=Fork
[github-license-link]: https://opensource.org/licenses/MIT "MIT 许可证"
[github-license-shield]: https://img.shields.io/github/license/Jenision/south-plus-redesign?style=flat-square&logo=github&label=License
[pr-welcome-link]: https://github.com/Jenision/south-plus-redesign/pulls
[pr-welcome-shield]: https://img.shields.io/badge/🤯_pr_welcome-%E2%86%92-ffcb47?labelColor=black&style=for-the-badge "欢迎提交 PR"
[Tampermonkey]: https://www.tampermonkey.net/ "篡改猴"
[Violentmonkey]: https://violentmonkey.github.io/ "暴力猴"
[ScriptCat]: https://docs.scriptcat.org/ "脚本猫"
[Stay]: https://apps.apple.com/cn/app/stay-for-safari-%E6%B5%8F%E8%A7%88%E5%99%A8%E4%BC%B4%E4%BE%A3/id1591620171 "Stay"
[md3e-jsdelivr]: https://cdn.jsdelivr.net/gh/Jenision/south-plus-redesign@dev/dist/south-plus-md3e.user.js "South Plus MD3E - jsDelivr"
[md3e-github]: https://raw.githubusercontent.com/Jenision/south-plus-redesign/dev/dist/south-plus-md3e.user.js "South Plus MD3E - GitHub"
[lg-jsdelivr]: https://cdn.jsdelivr.net/gh/Jenision/south-plus-redesign@dev/dist/south-plus-liquid-glass.user.js "South Plus Liquid Glass - jsDelivr"
[lg-github]: https://raw.githubusercontent.com/Jenision/south-plus-redesign/dev/dist/south-plus-liquid-glass.user.js "South Plus Liquid Glass - GitHub"
[fluent2-jsdelivr]: https://cdn.jsdelivr.net/gh/Jenision/south-plus-redesign@dev/dist/south-plus-fluent2.user.js "South Plus Fluent 2 - jsDelivr"
[fluent2-github]: https://raw.githubusercontent.com/Jenision/south-plus-redesign/dev/dist/south-plus-fluent2.user.js "South Plus Fluent 2 - GitHub"

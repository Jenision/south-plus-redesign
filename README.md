<div align="center"><a name="readme-top"></a>

# [South Plus Redesign][github-project-link]

> 让 南+ (South Plus / North Plus 等镜像站) 全面拥抱现代设计语言 | MD3E / Liquid Glass / Fluent 2

**简体中文** · [发行版][github-releases-link] · [反馈问题][github-issues-link] · [开源许可](./LICENSE)

<!-- SHIELD GROUP -->

[![GitHub release][github-release-shield]][github-releases-link]
[![GitHub stars][github-stars-shield]][github-stars-link]
[![GitHub forks][github-forks-shield]][github-forks-link]
[![GitHub issues][github-issues-shield]][github-issues-link]
[![license MIT][github-license-shield]][github-license-link]

</div>

<details>
<summary><kbd>目录树</kbd></summary>

#### TOC
- [🌟 功能特性](#-功能特性)
- [🌐 兼容环境](#-兼容环境)
- [💻 安装指南](#-安装指南)
- [⌨️ 快捷键](#-快捷键)
- [🔧 本地开发与调试](#-本地开发与调试)
- [🔄 更新日志](#-更新日志)
- [🤝 参与贡献](#-参与贡献)
- [🖼️ 效果预览](#-效果预览)
- [🙏 特别鸣谢](#-特别鸣谢)
- [📈 项目统计](#-项目统计)
- [🎁 欢迎打赏](#-欢迎打赏)
</details>

## 🌟 功能特性

- [x] **无头共享解析内核（`src/shared/`）**：与视觉完全解耦的南+ 底层协议与解析层，覆盖全站 15 类页面路由、用户信息/版块树/子版块/分页/智能标题标签/资源图墙/楼层付费与评分/任务/搜索解析器、PHPWind AJAX 协议、旧版偏好迁移与原站屏蔽面板桥接
- [x] **South Plus MD3E（`src/themes/md3e/`）**：遵循 Google Material Design 3 Expressive（5 套动态色板、可展开 Navigation Rail、吸顶毛玻璃 Top App Bar、Squircle FAB、Material Ripple、按路由注入压缩 CSS）
- [x] **South Plus Liquid Glass（`src/themes/liquid-glass/`）**：遵循 Apple Liquid Glass HIG 三层架构（1/4 象限对称 SDF 物理光学折射引擎 `optics.js` + 矢量双光源 Fresnel 高光 + 分级 RGB 棱镜色散、离岸悬浮 Sidebar、胶囊顶栏、控制中心、`⌘K` Spotlight、iOS 26 自动收折 Dock）
- [x] **South Plus Fluent 2（`src/themes/fluent2/`）**：遵循 Microsoft Fluent 2 / WinUI 3（动态呼吸 Bloom Mica 画布、定制几何 SVG 徽标、TitleBar + AutoSuggestBox、可折叠 NavigationView + 内联 TreeView、帖子粘性 CommandBar、Pivot 滑动指示条、Fluent Reveal 悬停微光与 Win11 右侧设置抽屉）
- [x] **全站镜像与深浅色自适应**：内置 12 组南+ 常用镜像域名匹配、自动跟随系统明暗主题、窄屏响应式抽屉适配、灯箱预览与楼层锚点定位

## 🌐 兼容环境

浏览器类型 | 支持的脚本管理器
:---: | :---:
Chrome / Edge（Chromium 内核） | [Tampermonkey][Tampermonkey], [Violentmonkey][Violentmonkey], [ScriptCat][ScriptCat]
Firefox（Gecko 内核） | [Tampermonkey][Tampermonkey], [Violentmonkey][Violentmonkey]
Safari（macOS / iOS） | [Tampermonkey][Tampermonkey], [Stay][Stay]

## 💻 安装指南

1. 安装用户脚本管理器：
   - 推荐：[Tampermonkey][Tampermonkey]、[Violentmonkey][Violentmonkey] 或 [ScriptCat][ScriptCat]
1. **基于 Chrome / Chromium 内核浏览器：**
   1. 务必开启“扩展程序”管理中的 **“开发者模式”**
   1. 务必开启“扩展程序”管理中脚本管理器扩展的 **“允许运行用户脚本”**
   1. 具体可参考 [Tampermonkey 官方指引](https://www.tampermonkey.net/faq.php#Q209)
1. 按个人喜好**挑选其中一套**主题脚本与安装源：

| 主题风格 | 正式版（jsDelivr 镜像源） | 正式版（GitHub 源） | 开发版（`dev`） | 详细说明 |
| :--- | :---: | :---: | :---: | :---: |
| **Material Design 3 Expressive (MD3E)** | [安装 `v1.0.0`][md3e-main-jsdelivr] | [安装 `v1.0.0`][md3e-main-github] | [预览 `dev`][md3e-dev-github] | [查看](./docs/md3e.md) |
| **Apple Liquid Glass (macOS Tahoe / iOS 26)** | [安装 `v1.0.0`][lg-main-jsdelivr] | [安装 `v1.0.0`][lg-main-github] | [预览 `dev`][lg-dev-github] | [查看](./docs/liquid-glass.md) |
| **Microsoft Fluent 2 (Win11 Bloom Mica)** | [安装 `v1.0.0`][fluent2-main-jsdelivr] | [安装 `v1.0.0`][fluent2-main-github] | [预览 `dev`][fluent2-dev-github] | [查看](./docs/fluent2.md) |

1. 刷新南+ 页面后，脚本即可生效
1. 必要时，重启浏览器或硬刷新（`Ctrl/⌘ + Shift + R`）

> [!NOTE]
> **版本说明**：
> - 🛡️ **正式版（`main`）**：经过完整验收与自动化测试，推荐日常使用，并支持脚本管理器自动检查更新。
> - 🚀 **开发版（`dev`）**：包含最新实验性改进与问题修复，适合尝鲜与协助测试。

> [!IMPORTANT]
> 三套主题脚本相互独立，**请勿同时启用多套主题脚本**，以免样式与 DOM 结构冲突。

> [!TIP]
> **安装后未生效或加载缓慢？**
> - 国内访问 GitHub 较慢时，优先选择 **jsDelivr 镜像源** 安装。
> - 如您访问的南+ 新镜像域名未在默认 `@match` 列表中，可在脚本管理器“设置 → 用户匹配”中手动追加对应域名，或提交 [Issue][github-issues-link] 反馈补充。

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

## 🔧 本地开发与调试

> 环境要求：Node.js `>= 22.15.0`

1. 克隆仓库并安装依赖：
   ```bash
   git clone https://github.com/Jenision/south-plus-redesign.git
   cd south-plus-redesign
   npm install
   ```
1. 构建与测试：
   ```bash
   npm run build   # 构建全部 3 套 .user.js（支持 --only=md3e / liquid-glass / fluent2）
   npm run dev     # 监听 src/ 变化实时增量构建
   npm test        # 运行 node:test 单元测试
   ```
1. 在脚本管理器中导入构建生成的 `dist/south-plus-*.user.js`，刷新页面即可调试。

> [!NOTE]
> **分支与发版规范**：
> - 日常开发与测试在 `dev` 分支进行；`main` 仅在正式发版时合并更新并打 Tag。
> - 每次提交都会由 GitHub Actions 自动校验单元测试、构建产物语法以及 `dist/` 同步状态。

<div align="right">

[![][back-to-top]](#readme-top)

</div>

## 🔄 更新日志

### 最新版本

#### v1.0.0 (2027-01-02)

1. 架构重构：
   - 确立无头共享解析内核（`src/shared/`）与三套独立设计语言主题层（`src/themes/{md3e,liquid-glass,fluent2}/`）模块化架构。
   - 引入 `esbuild` 多入口打包与 CSS 压缩内联管线，统一输出产物至 `dist/`，主题说明文档归档至 `docs/`。
1. 视觉与交互：
   - 完整实现 **MD3E**（5 套动态色板 + Navigation Rail + Ripple）、**Liquid Glass**（1/4 象限对称 SDF 光学折射引擎 + 控制中心 + Spotlight + 自动收折 Dock）与 **Fluent 2**（Bloom Mica 画布 + AutoSuggestBox + NavigationView/TreeView + CommandBar + Pivot 滑动条）。
   - 全站 15 类页面适配、首页实时信息流预取与缓存、编辑按钮与原生发帖/任务/屏蔽功能完整保留。
   - 三套主题统一快捷键体系、灯箱 `←`/`→` 切图与大图缩放滚动、楼层 Hash 锚点自动跳转、顶栏与设置面板双向同步，以及窄屏移动端抽屉导航适配。
1. 修复与加固：
   - 修复 MD3E 跨路由复用组件（子版块卡片、版块公告、看帖标签）样式缺失问题。
   - 修复路由检测在 `message.php` / `profile.php`、游客页内嵌登录框及 `search.php` POST 结果页上的误判。
   - 修复收藏接口对 HTTP 200 错误文本误报成功、Liquid Glass 顶栏切换深浅色未重绘光学滤镜、窄屏设置中心网格溢出与旧版独立外层容器残留问题。
   - 为三套主题入口增加非 HTML 文档守卫与 `bootstrap()` 异常兜底（防止异常白屏），并加固信息流实体解码与快捷版块名转义。
1. 工程与质量：
   - 精简未使用的 `GM_addStyle` 权限，补充 `ck.php` 排除规则与各主题内联 SVG `@icon`。
   - 补全 13 组 `node:test` 核心回归单元测试，新增 GitHub Actions CI 自动验证测试、构建与 `dist/` 同步。

<div align="right">

[![][back-to-top]](#readme-top)

</div>

## 🤝 参与贡献

欢迎通过以下方式参与贡献：

1. 提交 [Issue][github-issues-link] 反馈页面解析异常、新镜像域名适配、样式兼容问题或交互建议
1. 提交 Pull Request 完善解析内核、主题视觉细节或单元测试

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
- README 排版模板参考：[maboloshi/github-chinese](https://github.com/maboloshi/github-chinese)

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
[github-releases-link]: https://github.com/Jenision/south-plus-redesign/releases "发行版"
[github-release-shield]: https://img.shields.io/github/v/release/Jenision/south-plus-redesign?style=flat-square&logo=github&label=Release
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
[md3e-main-jsdelivr]: https://cdn.jsdelivr.net/gh/Jenision/south-plus-redesign@main/dist/south-plus-md3e.user.js "South Plus MD3E 正式版 - jsDelivr"
[md3e-main-github]: https://raw.githubusercontent.com/Jenision/south-plus-redesign/main/dist/south-plus-md3e.user.js "South Plus MD3E 正式版 - GitHub"
[md3e-dev-github]: https://raw.githubusercontent.com/Jenision/south-plus-redesign/dev/dist/south-plus-md3e.user.js "South Plus MD3E 开发版 - GitHub"
[lg-main-jsdelivr]: https://cdn.jsdelivr.net/gh/Jenision/south-plus-redesign@main/dist/south-plus-liquid-glass.user.js "South Plus Liquid Glass 正式版 - jsDelivr"
[lg-main-github]: https://raw.githubusercontent.com/Jenision/south-plus-redesign/main/dist/south-plus-liquid-glass.user.js "South Plus Liquid Glass 正式版 - GitHub"
[lg-dev-github]: https://raw.githubusercontent.com/Jenision/south-plus-redesign/dev/dist/south-plus-liquid-glass.user.js "South Plus Liquid Glass 开发版 - GitHub"
[fluent2-main-jsdelivr]: https://cdn.jsdelivr.net/gh/Jenision/south-plus-redesign@main/dist/south-plus-fluent2.user.js "South Plus Fluent 2 正式版 - jsDelivr"
[fluent2-main-github]: https://raw.githubusercontent.com/Jenision/south-plus-redesign/main/dist/south-plus-fluent2.user.js "South Plus Fluent 2 正式版 - GitHub"
[fluent2-dev-github]: https://raw.githubusercontent.com/Jenision/south-plus-redesign/dev/dist/south-plus-fluent2.user.js "South Plus Fluent 2 开发版 - GitHub"

<!-- spell-checker: disable -->

<div align="center">
  <h1>South Plus Liquid Glass</h1>
</div>
<br>
<div align="center">

「 南+ Apple Liquid Glass 液态玻璃重构脚本 」

</div>

> 本脚本为 [South Plus Redesign](../README.md) 仓库的子项目之一.

[📦 安装](#安装)

[⚙ 设置](#设置)

[📚 功能](#功能)

[👻 兼容性](#兼容性)

[🐛 版本历史与更新日志](#版本历史与更新日志)

[❤ 捐助](#捐助)

# 安装
需要浏览器装有 [Tampermonkey](https://tampermonkey.net/)、[Violentmonkey](https://violentmonkey.github.io/) 或 [ScriptCat](https://docs.scriptcat.org/) 插件, 下方表格中挑一个链接安装.

**注意事项**
- **⚠ 使用正式版 (GitHub 源) 须翻墙.**
- 支持南+ (South Plus / North Plus / White Plus / Level Plus / Spring Plus / Summer Plus / Snow Plus / Soul Plus / Blue Plus / East Plus / imoutolove.me 等官方镜像站), 打开任意镜像站即可自动生效.
- 也可直接手动新建脚本, 将本目录下的 [`south-plus-liquid-glass.user.js`](./south-plus-liquid-glass.user.js) 全部内容粘贴保存.

| 正式版 (jsDelivr 源) | 正式版 (GitHub 源) | 预览版 |
| --- | --- | --- |
| [安装](https://cdn.jsdelivr.net/gh/Jenision/south-plus-redesign@main/liquid-glass/south-plus-liquid-glass.user.js) | [安装](https://raw.githubusercontent.com/Jenision/south-plus-redesign/main/liquid-glass/south-plus-liquid-glass.user.js) | |

# 设置
脚本启用后, 可通过右上角 **macOS 控制中心弹层** 或设置弹窗一键调节外观与偏好:

- 外观模式: **自动 / 浅色 / 深色**
- 玻璃通透度: **标准玻璃 / 高透水晶 / 高对比磨砂**
- 光学折射与色散强度: **柔和 / 标准 / 强烈**
- 强调色板: **清澈、深蓝、樱雾、翡翠、暖金** 5 套强调色
- 布局选项: 宽屏模式与紧凑密度

## 快捷键

| 快捷键 | 功能 |
| :--- | :--- |
| `Ctrl + K` / `⌘ + K` | 打开 Spotlight 全局快速跳转面板 |
| `/` | 聚焦顶部搜索 / 页内实时过滤框 |
| `G` | 打开 / 关闭全部版块目录抽屉 |
| `R` | 在帖子页滚动并聚焦至快速回复框 |
| `T` | 平滑返回页面顶部 |
| `[` / `]` | 切换上一页 / 下一页 |
| `Esc` | 关闭灯箱、Spotlight、设置面板或弹层 |
| `Ctrl / ⌘ + Enter` | 在快速回复框内直接提交回复 |

# 功能
将南+ (South Plus / North Plus / White Plus / Level Plus 等官方镜像站) 全面重构为 **Apple Liquid Glass (macOS Tahoe 26 / iOS 26)** 视觉风格与现代交互操作逻辑的油猴脚本.

- **Apple Liquid Glass 官方 HIG 三层架构**:
  - **Tier 1 顶层悬浮导航与弹层**: 采用 Chromium `backdrop-filter: url(#svg-filter)` + Canvas SDF 位移贴图 + RGB 棱镜色散 + Schlick 菲涅尔高光, 同屏活跃 SVG `<filter>` 严格控制在个位数, 保障 60fps 流畅滚动.
  - **Tier 2 侧边栏与局部导航控件**: 克制纯 CSS 玻璃与 `140ms` 干脆切换过渡.
  - **Tier 3 主体内容层**: 轻量化 Apple Inset Grouped 卡片, 保证长文阅读清晰度与折射层次感.
- **macOS 风格悬浮侧边栏 + 胶囊顶栏 + Spotlight 全局命令面板 (`Ctrl/⌘ + K`) + iOS 26 自动收折底部悬浮胶囊**.
- **完整保留原生功能**: 覆盖首页、版块列表/图墙、帖子阅读（含付费/引用/评分）、登录页、个人中心全部子页、账号设置、积分管理、短消息、社区任务及搜索页面.

# 兼容性
- 脚本管理器: Tampermonkey / Violentmonkey / ScriptCat
- 浏览器: 推荐使用**最新版** Chrome / Edge 等 Chromium 内核浏览器（以获得完整的 `backdrop-filter: url(#svg-filter)` 真实 SVG 光学折射效果）

# 版本历史与更新日志

### v1.0.1 (2026-12-03)
- **修复帖子页翻页缺失**: 增强 `extractPagination`, 支持通过 `page-N` / `page=` 链接反查无 `.pages` 外壳的 `<ul>` 分页容器, 并过滤「上一主题 / 下一主题」链接干扰, 确保多页帖子顶部与底部翻页条正常渲染.

### v1.0.0 (2026-11-29)
- 合并至 `south-plus-redesign` 仓库并发布 v1.0.0, 同步完成父版块多列子版块卡片网格、多页分页增强与第 1 页纯置顶空列表修复.

----

<a id="捐助"></a>

**喜欢的话就点个⭐Star 吧(°∀°)ﾉ**

支付宝

<img alt="支付宝" src="../images/alipay.jpg" width="400">

微信

<img alt="微信" src="../images/wechat.jpg" width="400">

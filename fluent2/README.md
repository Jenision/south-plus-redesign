<!-- spell-checker: disable -->

<div align="center">
  <h1>South Plus Fluent 2</h1>
</div>
<br>
<div align="center">

「 南+ 微软 Fluent 2 现代重构脚本 」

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
- 采用 Virtual DOM 重建架构, 零外部依赖, 完整保留站点原生脚本与 AJAX 请求交互.
- 也可直接手动新建脚本, 将本目录下的 [`south-plus-fluent2.user.js`](./south-plus-fluent2.user.js) 全部内容粘贴保存.

| 正式版 (jsDelivr 源) | 正式版 (GitHub 源) | 预览版 |
| --- | --- | --- |
| [安装](https://cdn.jsdelivr.net/gh/Jenision/south-plus-redesign@main/fluent2/south-plus-fluent2.user.js) | [安装](https://raw.githubusercontent.com/Jenision/south-plus-redesign/main/fluent2/south-plus-fluent2.user.js) | |

# 设置
脚本启用后, 可通过页面右上角入口打开 **Win11 右侧设置抽屉**, 支持以下偏好设置:

- 外观模式: `跟随系统 / 浅色 / 深色`
- 强调色: 5 套强调色主题（联动动态呼吸 Bloom Mica 画布与定制 SVG 徽标）
- 界面密度: 舒适 / 紧凑
- 画布宽度: 标准 / 宽屏
- 内容选项: 推广过滤与折叠偏好

## 快捷键

| 快捷键 | 功能 |
| :--- | :--- |
| `Ctrl + K` / `/` | 聚焦顶部 AutoSuggestBox（版块直达与全站搜索） |
| `[` | 展开 / 折叠左侧 NavigationView |
| `Esc` | 关闭浮层、建议框、Win11 设置抽屉与图片灯箱 |

# 功能
将 **南+ South Plus** 全面重构为新一代消费级 **Microsoft Fluent 2 Design System（Windows 11 Bloom + Microsoft Store + Copilot 时代）** 视觉风格与 **Windows 11 / Microsoft 365** 操作逻辑的油猴用户脚本.

- **新一代消费级 Fluent 2 材质、标志与微动效**: Windows 11 定制 SVG 徽标、动态呼吸 Bloom Mica 画布、WinUI 3 定向光照描边 + Acrylic 磨砂噪点 + 滚动抬升、Pivot 滑动指示条与 Fluent Reveal 悬停微光追踪.
- **Windows 11 / Microsoft 365 交互逻辑**: 顶部一体化 TitleBar + AutoSuggestBox、可折叠 NavigationView + 内联 TreeView、帖子上下文粘性 CommandBar.
- **全页面 Virtual DOM 重建**: 覆盖论坛首页、版块主题列表与图墙模式、帖子详情与购买贴、个人空间、设置中心、短消息、积分管理、登录页与操作跳转提示页.

# 兼容性
- 脚本管理器: Tampermonkey / Violentmonkey / ScriptCat
- 浏览器: 最新版 Chrome、Edge、Firefox 等现代浏览器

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

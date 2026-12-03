<!-- spell-checker: disable -->

<div align="center">
  <h1>South Plus Redesign</h1>
</div>
<br>
<div align="center">

「 南+ 现代设计语言重构脚本合集 — MD3E / Liquid Glass / Fluent 2 」

</div>

[📦 安装](#安装)

[⚙ 设置](#设置)

[📚 功能](#功能)

[👻 兼容性](#兼容性)

[🐛 版本历史与更新日志](#版本历史与更新日志)

[📌 更新计划](#更新计划)

[📕 文档站点](#文档站点)

[📖 参与开发](#参与项目)

[❤ 捐助](#捐助)

# 安装
需要浏览器装有 [Tampermonkey](https://tampermonkey.net/)、[Violentmonkey](https://violentmonkey.github.io/) 或 [ScriptCat](https://docs.scriptcat.org/) 插件, 下方表格中按个人喜好**挑选其中一套**设计风格安装即可.

**注意事项**
- **⚠ 使用正式版 (GitHub 源) 须翻墙.**
- **⚠ 请勿同时启用多套主题脚本**, 如需切换风格请先在脚本管理器中禁用另外两套.
- 支持南+ (South Plus / North Plus / White Plus / Level Plus / Spring Plus / Summer Plus / Snow Plus / Soul Plus / Blue Plus / East Plus / imoutolove.me 等官方镜像站), 打开任意镜像站即可自动生效.
- 零外部字体/图标 CDN 依赖, 也可直接手动新建脚本, 将对应目录下的 `.user.js` 全部内容粘贴保存.

| 主题风格 | 正式版 (jsDelivr 源) | 正式版 (GitHub 源) | 预览版 | 详细说明 |
| --- | --- | --- | --- | --- |
| **Material Design 3 Expressive (MD3E)** | [安装](https://cdn.jsdelivr.net/gh/Jenision/south-plus-redesign@main/md3e/south-plus-md3e.user.js) | [安装](https://raw.githubusercontent.com/Jenision/south-plus-redesign/main/md3e/south-plus-md3e.user.js) | | [查看](./md3e/README.md) |
| **Apple Liquid Glass (macOS Tahoe / iOS 26)** | [安装](https://cdn.jsdelivr.net/gh/Jenision/south-plus-redesign@main/liquid-glass/south-plus-liquid-glass.user.js) | [安装](https://raw.githubusercontent.com/Jenision/south-plus-redesign/main/liquid-glass/south-plus-liquid-glass.user.js) | | [查看](./liquid-glass/README.md) |
| **Microsoft Fluent 2 (Win11 Bloom Mica)** | [安装](https://cdn.jsdelivr.net/gh/Jenision/south-plus-redesign@main/fluent2/south-plus-fluent2.user.js) | [安装](https://raw.githubusercontent.com/Jenision/south-plus-redesign/main/fluent2/south-plus-fluent2.user.js) | | [查看](./fluent2/README.md) |

# 设置
脚本启用后, 点击页面右上角（或左下角）设置图标即可随时调整外观与偏好:

- **外观模式**: 跟随系统 / 浅色 / 深色
- **动态色板 / 强调色**: 每套风格均内置 5 套专属色板（MD3E 动态色板、Liquid Glass 强调色与玻璃通透度/光学折射强度、Fluent 2 强调色与 Bloom Mica 画布）
- **界面布局**: 侧边栏展开/收起、舒适/紧凑密度、标准/宽屏画布、推广过滤及公告/置顶默认折叠

## 快捷键

| 按键 | MD3E | Liquid Glass | Fluent 2 |
| :--- | :--- | :--- | :--- |
| `Ctrl + K` / `⌘ + K` | — | 打开 Spotlight 全局命令面板 | 聚焦顶部 AutoSuggestBox |
| `/` | 聚焦顶部搜索 / 页内过滤栏 | 聚焦顶部搜索 / 页内实时过滤框 | 聚焦顶部 AutoSuggestBox |
| `g` | 打开 / 关闭全部版块目录抽屉 | 打开 / 关闭全部版块目录抽屉 | — |
| `r` | （看帖页）滚动并聚焦快速回复框 | （看帖页）滚动并聚焦快速回复框 | — |
| `t` | 回到页面顶部 | 平滑返回页面顶部 | — |
| `[` / `]` | 上一页 / 下一页 | 切换上一页 / 下一页 | `[` 展开 / 折叠左侧导航 |
| `Esc` | 关闭灯箱、设置弹窗、抽屉或浮层 | 关闭灯箱、Spotlight、设置面板或弹层 | 关闭浮层、建议框、设置抽屉与灯箱 |
| `Ctrl / ⌘ + Enter` | — | 在快速回复框内直接提交回复 | — |

# 功能
将 **南+ (South Plus / North Plus / White Plus / Level Plus 等镜像站)** 全面重构为三大现代设计语言与交互操作逻辑的油猴脚本合集, 完整保留站内原生发帖、回复、收藏、付费购买、评分、屏蔽配置等核心能力:

## 1. [South Plus MD3E](./md3e/README.md) — Google Material Design 3 Expressive
- 5 套 Expressive 动态色板（樱粉 / 电光紫 / 钴蓝 / 青柠茶绿 / 落日琥珀）, Pill 药丸按钮、Squircle FAB、连接式分段按钮组、动态圆角变形与 Material Ripple 涟漪.
- 可展开/收起左侧 Navigation Rail + 吸顶毛玻璃 Top App Bar + 跨页面缓存全部版块目录抽屉.
- 全页面重构: 首页 Bento 分段动态看板、列表/图墙模式、看帖页灯箱与已购状态识别、发帖编辑页、个人中心、短消息、社区任务、全站搜索与跳转页.

![South Plus MD3E 预览](./images/preview-md3e.png)

## 2. [South Plus Liquid Glass](./liquid-glass/README.md) — Apple Liquid Glass (macOS Tahoe 26 / iOS 26)
- 严格遵循 Apple Liquid Glass 官方 HIG 三层架构: 顶层悬浮导航与弹层启用真实 Chromium `backdrop-filter: url(#svg-filter)` 光学折射管线（Canvas SDF + Snell 定律位移贴图 + RGB 棱镜色散 + Schlick 菲涅尔高光）, 主体内容轻量化 Inset Grouped 卡片保障 60fps 流畅滚动.
- macOS 风格离岸悬浮侧边栏 + 胶囊顶栏 + 控制中心弹层 + Spotlight 全局命令面板 (`Ctrl/⌘ + K`) + iOS 26 自动收折底部悬浮 Dock.

![South Plus Liquid Glass 预览](./images/preview-liquid-glass.png)

## 3. [South Plus Fluent 2](./fluent2/README.md) — Microsoft Fluent 2 (Windows 11 Bloom Mica)
- Windows 11 Fluent 2 定制 SVG 徽标、动态呼吸 Bloom Mica 环境画布、WinUI 3 定向光照描边、Acrylic 磨砂噪点与 Fluent Reveal 悬停微光追踪.
- 顶部一体化 TitleBar + AutoSuggestBox（版块直达与全站搜索）、可折叠 NavigationView + 内联 TreeView、帖子上下文粘性 CommandBar 与 Win11 右侧设置抽屉.

![South Plus Fluent 2 预览](./images/preview-fluent2.png)

# 配置
## 最低配置

## 推荐配置

# 兼容性

## 脚本管理器

### [Tampermonkey](https://tampermonkey.net/) / [Violentmonkey](https://violentmonkey.github.io/) / [ScriptCat](https://docs.scriptcat.org/)
兼容.

### [Greasemonkey](https://www.greasespot.net/)

### [AdGuard](https://adguard.com/zh_cn/adguard-windows/overview.html)

## 浏览器

支持**最新版** Chrome、Edge、Firefox 等现代浏览器. 其中 **Liquid Glass** 推荐使用 Chrome / Edge 等 Chromium 内核浏览器以获得完整的 `backdrop-filter: url(#svg-filter)` 真实 SVG 光学折射效果.

# 版本历史与更新日志

### v1.0.1 (2026-12-03)
- **修复帖子详情页翻页缺失问题**: 重构三套主题的 `extractPagination` 解析逻辑, 支持通过 `page-N` / `page=` 分页链接反查无 `.pages` 外壳的 `<ul>` 分页容器; 过滤「上一主题 / 下一主题」（`goto-previous` / `goto-next`）等非页码链接干扰, 并在多候选框中择优匹配完整分页栏, 确保多页帖子顶部与底部翻页控件稳定显示.

### v1.0.0 (2026-11-29)
- **三合一整合发布**: 将 `MD3E`、`Liquid Glass`、`Fluent 2` 三套南+ 现代重构脚本统一合并至 `south-plus-redesign` 仓库, 统一元信息、文档规范与独立安装链接.
- **同步优化子版块展示**: 进入父版块（如免空区）时, 三套主题的 `#cate_children` 子版块均重构为与各自首页一致的多列卡片网格, 兼容单行单版块与单行多列结构, 完整保留版块简介、今日发帖数、主题/帖数、嵌套子版块与最新回复信息.
- **同步修复多页帖子分页**: 增强三套主题的 `extractPagination` 与 `buildPaginationNode`, 跳过空 `.pages` 占位符并兼容无 `<ul>` 分页结构, 支持 `prefix + page + suffix`（含 `.html` 后缀）跳转模板, 规范并自动补全「首页」「末页」按钮与页码跳转校验.
- **同步修复版块第 1 页空列表误报**: 当第 1 页仅包含置顶/公告帖而无普通主题时自动展开置顶区, 移除误导性的「当前筛选下暂无主题帖」提示并补充「前往第 2 页」直达按钮; 区分真实筛选与无筛选空态提示; 放宽主题行解析至兼容 4 列子版块.

# 更新计划

# 文档站点

# 开发者

<a href="https://github.com/Jenision/south-plus-redesign/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=Jenision/south-plus-redesign" />
</a>

## 参与项目

## 更换 CDN

# 隐私声明
本仓库所有脚本均零外部依赖, 所有偏好设置与缓存数据均保存在浏览器本地, 不会向任何第三方服务器收集或上传用户数据.

# 开源许可

[MIT License](./LICENSE).

# 第三方开源组件

# 相关推荐

----

<a id="捐助"></a>

**喜欢的话就点个⭐Star 吧(°∀°)ﾉ**

**或者也可以考虑捐助支持一下哦(｀・ω・´)**

支付宝

<img alt="支付宝" src="./images/alipay.jpg" width="400">

微信

<img alt="微信" src="./images/wechat.jpg" width="400">

----

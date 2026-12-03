<!-- spell-checker: disable -->

<div align="center">
  <h1>South Plus MD3E</h1>
</div>
<br>
<div align="center">

「 南+ Material Design 3 Expressive 重构脚本 」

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
- 零外部字体/图标 CDN 依赖, 内联 Material Symbols Rounded SVG 图标与中文无衬线字体栈.
- 也可直接手动新建脚本, 将本目录下的 [`south-plus-md3e.user.js`](./south-plus-md3e.user.js) 全部内容粘贴保存.

| 正式版 (jsDelivr 源) | 正式版 (GitHub 源) | 预览版 |
| --- | --- | --- |
| [安装](https://cdn.jsdelivr.net/gh/Jenision/south-plus-redesign@main/md3e/south-plus-md3e.user.js) | [安装](https://raw.githubusercontent.com/Jenision/south-plus-redesign/main/md3e/south-plus-md3e.user.js) | |

# 设置
脚本启用后, 点击右上角或左下角设置图标即可随时调整色板与偏好:

- 色彩模式: 浅色 / 深色 / 跟随系统
- Expressive 动态色板: 樱粉 / 电光紫 / 钴蓝 / 青柠茶绿 / 落日琥珀
- 界面布局: 左侧 Navigation Rail 展开/收起、舒适/紧凑密度与推广过滤

## 快捷键

| 按键 | 功能 |
| :--- | :--- |
| `/` | 聚焦顶部搜索 / 页内过滤栏 |
| `g` | 打开 / 关闭全部版块目录抽屉 |
| `r` | （看帖页）滚动并聚焦快速回复框 |
| `t` | 回到页面顶部 |
| `[` / `]` | 上一页 / 下一页 |
| `Esc` | 关闭灯箱、设置弹窗、抽屉或浮层菜单 |

# 功能
将 **南+ (South Plus / North Plus / White Plus / Level Plus 等镜像站)** 全面重构为 **Google Material Design 3 Expressive (MD3E)** 视觉风格与现代交互操作逻辑的油猴脚本.

1. **原汁原味的 MD3E 视觉与动态变形 (Shape Morphing & Spring Motion)**
   - 5 套内置 Expressive 动态色板（樱粉 / 电光紫 / 钴蓝 / 青柠茶绿 / 落日琥珀）, 完整支持浅色 / 深色 / 跟随系统模式.
   - Pill 药丸按钮、Squircle 悬浮操作按钮 (FAB)、连接式分段按钮组 (Connected Segmented Buttons)、分组列表 (Grouped Surface List) 悬停/按压动态圆角变形与 Material Ripple 涟漪.
   - 零外部字体/图标 CDN 依赖, 内联 Material Symbols Rounded SVG 图标与中文无衬线字体栈.
   - 针对深色模式自动修正帖子内传统 `<font color="#000000">` 等高对比度失效问题.

2. **现代 App Shell 导航与操作逻辑**
   - **自定义 MD3E 几何品牌徽标**: 顶栏与左侧导航栏采用几何圆角方框 + 南+星标组合 SVG Emblem, 支持悬停弹簧微交互.
   - **左侧 Navigation Rail**: 可展开/收起（80px ↔ 248px, 移动端自动转为抽屉）, 根据页面上下文动态切换主操作按钮（发帖 / 快速回复 / 聚焦编辑 / 探索版块）, 集成「屏蔽配置」(`#peacemakerconfig`) 原生面板.
   - **吸顶毛玻璃 Top App Bar**: 品牌胶囊、面包屑导航、停靠式胶囊搜索/过滤栏、账号积分胶囊弹窗（跨页面持久化积分与签名缓存）.
   - **全部版块目录抽屉**: 跨页面缓存主版块与子版块树, 支持关键词即时检索任意主版块或子版块.

3. **全页面类型重构并保留完整原生功能**
   - 覆盖首页 (`index.php`)、列表模式 (`thread.php`)、图墙模式 (`thread_new.php`)、帖子详情 (`read.php`)、发帖/编辑 (`post.php`)、个人中心 (`u.php`)、短消息中心 (`message.php`)、社区任务 (`plugin.php?H_name-tasks`)、全站搜索与结果页 (`search.php` / `search2.php`) 及操作跳转页.

# 兼容性
- 脚本管理器: Tampermonkey / Violentmonkey / ScriptCat
- 浏览器: 最新版 Chrome、Edge、Firefox 等现代浏览器

# 版本历史与更新日志

### v1.0.1 (2026-12-03)
- **修复帖子页翻页缺失**: 增强 `extractPagination`, 支持通过 `page-N` / `page=` 链接反查无 `.pages` 外壳的 `<ul>` 分页容器, 并过滤「上一主题 / 下一主题」链接干扰, 确保多页帖子顶部与底部翻页条正常渲染.

### v1.0.0 (2026-11-29)
- 合并至 `south-plus-redesign` 仓库并发布 v1.0.0, 包含完整 MD3E 全页面重构、父版块多列子版块卡片网格、多页分页增强与第 1 页纯置顶空列表修复.

----

<a id="捐助"></a>

**喜欢的话就点个⭐Star 吧(°∀°)ﾉ**

支付宝

<img alt="支付宝" src="../images/alipay.jpg" width="400">

微信

<img alt="微信" src="../images/wechat.jpg" width="400">

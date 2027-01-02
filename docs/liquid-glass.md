# South Plus Liquid Glass (`v1.0.0`)

本脚本为 [South Plus Redesign](../README.md) 的 **Apple Liquid Glass (macOS Tahoe 26 / iOS 26 HIG)** 主题实现，由 `src/themes/liquid-glass/` 与共享内核 `src/shared/` 经 `esbuild` 构建生成。

- **当前版本**：`1.0.0`（正式版）
- **正式版安装（jsDelivr 镜像源）**：[south-plus-liquid-glass.user.js](https://cdn.jsdelivr.net/gh/Jenision/south-plus-redesign@main/dist/south-plus-liquid-glass.user.js)
- **正式版安装（GitHub 源）**：[south-plus-liquid-glass.user.js](https://raw.githubusercontent.com/Jenision/south-plus-redesign/main/dist/south-plus-liquid-glass.user.js)
- **核心特性**：
  - 升级版物理光学折射引擎（`optics.js`）：1/4 象限对称 SDF Snell 位移贴图（CPU 算力降低 75%）、纯 CSS 矢量双光源 Fresnel 边缘高光、分级折射管线（标准高效单通道折射 + `RGB 棱镜` 三通道色散档位）及弹层按需懒生成。
  - macOS 离岸悬浮侧栏 + 胶囊顶栏 + 控制中心 + `⌘K` Spotlight 全局命令面板 + iOS 26 自动收折底部悬浮 Dock + Inset Grouped 内容卡片，完整适配全站 15 类页面与窄屏交互。

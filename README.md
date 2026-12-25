<!-- spell-checker: disable -->

<div align="center">
  <h1>South Plus Redesign</h1>
</div>
<br>
<div align="center">

「 南+ 现代设计语言重构脚本合集 — MD3E / Liquid Glass / Fluent 2 」

</div>

> 当前项目处于 **`v1.0.0` 正式发布前的模块化重构与测试阶段**（开发版本号冻结为 `1.0.0-dev`），所有重构代码、开发版产物与问题修复均在 [`dev`](https://github.com/Jenision/south-plus-redesign/tree/dev) 分支迭代；`main` 分支暂未发布正式版，待完整验收通过后再统一合并发布首个正式版 `v1.0.0`。

## 三套独立设计语言脚本

| 主题风格 | 设计语言规范 | 开发版 (`dev` 分支) | 正式版 (`main` 分支) |
| :--- | :--- | :--- | :--- |
| **South Plus MD3E** | Google Material Design 3 Expressive | [查看 `dev` 分支](https://github.com/Jenision/south-plus-redesign/blob/dev/md3e/south-plus-md3e.user.js) | 暂未发版 |
| **South Plus Liquid Glass** | Apple Liquid Glass (macOS Tahoe 26 / iOS 26 HIG) | [查看 `dev` 分支](https://github.com/Jenision/south-plus-redesign/blob/dev/liquid-glass/south-plus-liquid-glass.user.js) | 暂未发版 |
| **South Plus Fluent 2** | Microsoft Fluent 2 (Windows 11 Bloom Mica / WinUI 3) | [查看 `dev` 分支](https://github.com/Jenision/south-plus-redesign/blob/dev/fluent2/south-plus-fluent2.user.js) | 暂未发版 |

## 开发与发版规范

- **模块化构建**：基于 `esbuild`（共享无头南+解析内核 `src/shared/` + 三套完全独立的主题实现 `src/themes/*/` + 按路由压缩内联 CSS）。
- **分支策略**：日常开发与测试在 `dev` 分支进行；`main` 仅在正式发版时合并更新。
- **版本冻结**：开发期版本保持 `1.0.0-dev` 不变，仅在正式发版时统一更新版本号与更新日志并打 Tag。

## 开源许可

[MIT License](./LICENSE).

# 🏗️ Revit Download Hub

[![Revit](https://img.shields.io/badge/Revit-2016%E2%80%932027-ff3d00?style=flat-square&logo=autodesk&logoColor=white)](https://www.autodesk.com/products/revit)
[![Static](https://img.shields.io/badge/Static%20Site-HTML%2BCSS%2BJS-ff6d00?style=flat-square)](https://developer.mozilla.org/docs/Web/HTML)
[![i18n](https://img.shields.io/badge/i18n-%E4%B8%AD%2FEN-ffea00?style=flat-square)](.)
[![License](https://img.shields.io/badge/license-EDUCATIONAL-9e9e9e?style=flat-square)](.)

> 红橙科技风 HUD 仪表盘 · Revit 官方下载中心
> 🔗 **线上地址**：https://37ng8x7e54lr5fb72vf.traesite.cn

---

## ✨ Features

| 功能 | 说明 |
|---|---|
| 🎨 **HUD 科技风皮肤** | 霓虹橙红 `#ff3d00` 主色 + Share Tech Mono 等宽字体 + 扫描线 / 粒子 / 四角装饰 / 光标光晕 / glitch 故障标题 / boot 启动序列 |
| 📦 **12 个版本** | Revit 2016 → 2027，每个版本含官方安装包 + 中文族库 + 部分版本补丁 |
| 🔧 **详情页多 Tab** | 安装包 / 补丁 / 族库 三分栏，每个文件支持「复制链接」和「直接下载」 |
| 🌐 **中英文切换** | 右上角 `中/EN` 按钮即时切换，导航 / Hero / 过滤器 / Tab / Tip / About / Footer / Toast 全覆盖 |
| 📱 **多端响应式** | 三层断点（1280 / 1024 / 640 / 420 / 360px）+ 横屏 480px + `prefers-reduced-motion` 降级 |
| 🚀 **性能降级** | 移动端自动切换 `.is-mobile` class → 粒子数 140→40 / 关闭 cursor-glow / 关闭 3D tilt |
| 🖱️ **3D 卡片倾斜** | 桌面端鼠标位置驱动 `perspective + rotateX/Y` CSS 变量，硬件加速零 JS 重绘 |
| 📊 **动态统计** | Hero 区统计版本数 / 补丁数 / 链接数，随数据自动更新 |
| 🔍 **搜索 + 过滤** | 实时搜索版本号 / 全部 / Top 3 |

---

## 🗂️ 目录结构

```
revit-download-site/
├── index.html          # 单页面入口，含 Home / Detail / About 三个 section
├── data.json           # 版本数据（安装包 / 补丁 / 族库）
├── assets/
│   ├── style.css       # HUD 皮肤 + 响应式断点 + i18n 激活态
│   ├── app.js          # 路由 / 数据渲染 / 粒子 / 3D tilt / i18n / 复制
│   └── logo.svg        # favicon（BIM 乐趣 logo）
└── README.md
```

---

## 🛠️ 技术栈

- **纯静态** — 无构建步骤，零依赖
- `Hash 路由` — `#/` → Home、`#/detail/revit/YYYY` → Detail、`#/about` → About
- `CSS Grid` — 版本网格 5×N 自适应
- `CSS Custom Properties` — 3D tilt、主题色、语言激活态
- `Canvas 2D` — 粒子连线 + 鼠标牵引（桌面端）
- `Clip-path + @keyframes` — glitch 故障标题动画

---

## ▶️ 本地运行

```bash
cd revit-download-site

# Python 3
python -m http.server 8080

# 或 Node
npx serve .

# 打开 http://localhost:8080
```

---

## 📝 数据来源

- 官方下载链接：`trial2.autodesk.com` / `revit.downloads.autodesk.com` / `dds.autodesk.com`
- 参考整理：[naivemep.com](https://www.naivemep.com)
- GitHub 镜像：[iamlovedit/Revit](https://github.com/iamlovedit/Revit)

---

## ⚠️ 免责声明

本站仅提供官方下载链接的索引与整理，**不存储任何安装包**。所有文件版权归 Autodesk 所有，**仅供学习交流使用**，严禁用于商业用途。

---

## 📜 License

Educational Use Only.

# 🔥 BIM Package Hub

[![Software](https://img.shields.io/badge/Software-3%20Active-ff3d00?style=flat-square)](.)
[![Versions](https://img.shields.io/badge/Versions-37-ff6d00?style=flat-square)](.)
[![Static](https://img.shields.io/badge/Static%20Site-HTML%2BCSS%2BJS-ffea00?style=flat-square)](https://developer.mozilla.org/docs/Web/HTML)
[![i18n](https://img.shields.io/badge/i18n-%E4%B8%AD%2FEN-ffffff?style=flat-square)](.)
[![License](https://img.shields.io/badge/license-EDUCATIONAL-9e9e9e?style=flat-square)](.)

> 红橙科技风 HUD 仪表盘 · Autodesk BIM 软件官方下载中心
> 🔗 **线上地址**：https://bimpackage.traesite.cn/

---

## ✨ Features

| 功能 | 说明 |
|---|---|
| 🎨 **HUD 科技风皮肤** | 霓虹橙红 `#ff3d00` 主色 + Share Tech Mono 等宽字体 + 扫描线 / 粒子连线 / 四角装饰 / 光标光晕 / glitch 故障标题 / boot 启动序列 |
| 🧭 **多软件 Tab 切换** | 动态渲染所有 `status:'active'` 软件；点击切换版本网格、Hero 统计和详情页数据 |
| 📦 **3 款软件 · 37 版本** | **Revit** 2016–2027 · **AutoCAD** 2015–2027 · **Civil 3D** 2016–2027；共 112 安装包 / 80 补丁 / 137 资源包 |
| 🏷️ **动态版本前缀** | 版本卡和详情页 Hero 自动生成软件前缀：`REVIT_2027` / `AUTOCAD_2027` / `CIVIL_3D_2027` |
| 📂 **详情页多 Tab** | 安装包 / 补丁 / 族库 三分栏，每个文件支持「复制链接」和「直接下载」 |
| 🌐 **中英文切换** | 右上角 `中 / EN` 按钮即时切换（30+ key），导航 / Hero / 过滤器 / Tab / 详情 chip / Tip / About / Footer / Toast 全覆盖 |
| 📱 **多端响应式** | 5 档断点（1280 / 1024 / 640 / 420 / 360px）+ 横屏 480px + `prefers-reduced-motion` 自动降级 |
| 🚀 **性能降级** | `.is-mobile` 自动触发 —— 粒子 140→40 / 关闭 cursor-glow / 关闭 3D tilt / 四角 HUD 缩小 |
| 🖱️ **3D 卡片倾斜** | 桌面端鼠标位置驱动 `perspective + rotateX/Y` CSS 变量，硬件加速零 JS 重绘 |
| 📊 **动态统计** | Hero 区版本数 / 补丁数 / 链接数随当前软件自动更新 |
| 🔍 **搜索 + 过滤** | 实时搜索版本号 / 全部 / Top 3 |
| 🛠️ **数据构建脚本** | `build-data.js` 从硬编码 URL 数组生成标准 `data.json`，方便 upstream 更新后一键同步 |

---

## 🗂️ 目录结构

```
revit-download-site/
├── index.html          # 单页 SPA 入口，含 Home / Detail / About 三个 section
├── data.json           # 版本数据（安装包 / 补丁 / 族库）—— 可由 build-data.js 重新生成
├── build-data.js       # 数据构建脚本（硬编码 URL → data.json）
├── assets/
│   ├── style.css       # HUD 皮肤 + 响应式断点 + i18n 激活态
│   ├── app.js          # 路由 / 数据渲染 / 粒子 / 3D tilt / i18n / 复制
│   └── logo.svg        # favicon（BIM 乐趣 logo）
└── README.md
```

---

## 🛠️ 技术栈

- **纯静态** — 无构建步骤，零依赖
- `Hash 路由` — `#/` → Home、`#/detail/{sw}/{YYYY}` → Detail、`#/about` → About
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

### 重新生成 data.json

当 upstream（`iamlovedit/*`）仓库更新了 README 下载链接后：

```bash
node build-data.js
# ✅ data.json written.
#    Active software : 3
#    Total versions  : 37
#    Installers      : 112
#    Patches         : 80
#    Libraries       : 137
```

---

## 📝 数据来源

| 软件 | GitHub 仓库 |
|---|---|
| Revit | [iamlovedit/Revit](https://github.com/iamlovedit/Revit) |
| AutoCAD | [iamlovedit/AutoCAD](https://github.com/iamlovedit/AutoCAD) |
| Civil 3D | [iamlovedit/Civil3D](https://github.com/iamlovedit/Civil3D) |

官方下载域名：`trial2.autodesk.com` / `revit.downloads.autodesk.com` / `dds.autodesk.com`

参考整理：[naivemep.com](https://www.naivemep.com)

---

## 🧩 添加新软件

在 `data.json` 的 `software` 数组里新增一条：

```json
{
  "id": "3dsmax",
  "name": "3ds Max",
  "fullName": "Autodesk 3ds Max",
  "icon": "🎮",
  "status": "active",
  "repo": "iamlovedit/3dsMax",
  "versions": [ ... ]
}
```

- `status: "active"` → Tab UI 自动显示
- `status: "coming-soon"` → 预留位，UI 不显示
- 在 `app.js` 的 `I18N.zh` / `I18N.en` 补 `'tab.3dsmax': '🎮 3ds Max'`
- 版本卡前缀自动生成：`3DS_MAX_2027`

---

## ⚠️ 免责声明

本站仅提供官方下载链接的索引与整理，**不存储任何安装包**。所有文件版权归 Autodesk 所有，**仅供学习交流使用**，严禁用于商业用途。

---

## 📜 License

Educational Use Only.

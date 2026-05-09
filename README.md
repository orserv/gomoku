<div align="center">

# 🏁 五子棋 Gomoku

**一个基于 TypeScript + Canvas 的经典五子棋游戏**

*采用玻璃拟态（Glassmorphism）UI 设计，兼具美感与交互体验*

![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?logo=vite&logoColor=white)
![Canvas](https://img.shields.io/badge/HTML5-Canvas-E34F26?logo=html5&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

</div>

---

## 📖 项目简介

五子棋（Gomoku）是一款经典的双人对弈棋类游戏，起源于中国古代，规则简单却富于策略。本项目使用纯前端技术实现了一个完整的五子棋对战游戏，玩家轮流在 15×15 的棋盘上落子，先将五颗棋子连成一线者获胜。

游戏采用 **HTML5 Canvas** 进行棋盘渲染，支持高 DPI 屏幕适配，配合玻璃拟态风格的 UI 界面，带来流畅且美观的对弈体验。

## ✨ 功能特性

### 🎮 核心玩法
- **标准规则**：15×15 棋盘，黑棋先手，五子连珠即胜
- **四向判胜**：支持水平、垂直、两条对角线方向的胜负判定
- **悔棋功能**：支持撤销上一步操作，即使在获胜后也可悔棋继续
- **计分系统**：自动记录双方胜场，重置游戏时保留比分

### 🎨 视觉效果
- **木纹棋盘**：Canvas 绘制仿真木纹纹理背景，带正弦波纹细节
- **光影棋子**：黑白棋子均采用径向渐变渲染，模拟真实光泽效果
- **棋子阴影**：每颗棋子带有偏移投影，增强立体层次感
- **星位标记**：标准五子棋 5 个星位点（四角 + 天元）
- **落子高亮**：最后落子位置以红色圆环标记，便于追踪棋局
- **悬停预览**：鼠标悬停时空位显示半透明预览棋子
- **获胜动画**：获胜提示文字带脉冲缩放动画效果

### 💎 界面设计
- **玻璃拟态**：信息面板和按钮采用磨砂玻璃效果（backdrop-filter）
- **渐变背景**：深紫色系渐变底色，搭配浮动光斑装饰动画
- **圆角风格**：统一的圆角设计语言，视觉柔和
- **响应式布局**：棋盘尺寸自适应窗口变化，最大 600px
- **高 DPI 适配**：Canvas 自动适配 Retina 等高分辨率屏幕

## 🛠️ 技术栈

| 技术 | 用途 |
|------|------|
| **TypeScript** | 类型安全的开发语言 |
| **Vite** | 极速构建工具，支持热更新 |
| **HTML5 Canvas** | 棋盘与棋子的 2D 渲染 |
| **CSS3** | 玻璃拟态 UI、渐变、动画 |

## 🚀 快速开始

### 环境要求

- [Node.js](https://nodejs.org/) >= 16
- npm >= 7

### 安装与运行

```bash
# 克隆项目
git clone git@github_orserv:orserv/gomoku.git
cd gomoku

# 安装依赖
npm install

# 启动开发服务器（支持热更新）
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview

# 仅运行类型检查
npm run typecheck
```

## 📁 项目结构

```
gomoku/
├── index.html              # 入口页面（内嵌 CSS 样式）
├── src/
│   ├── main.ts             # 主入口：事件绑定、游戏流程控制
│   ├── board.ts            # Canvas 渲染：棋盘绘制、棋子渲染、点击检测
│   ├── game.ts             # 游戏逻辑：落子、判胜、悔棋、重置
│   └── types.ts            # TypeScript 类型定义与常量
├── package.json
├── tsconfig.json
├── vite.config.ts
└── .gitignore
```

### 模块说明

| 文件 | 职责 |
|------|------|
| `main.ts` | 应用入口，绑定 Canvas 点击/悬停事件、按钮事件，协调游戏流程 |
| `board.ts` | 负责所有 Canvas 渲染逻辑：木纹背景、网格线、星位、棋子（含渐变与阴影）、悬停预览、坐标转换 |
| `game.ts` | 纯逻辑层：创建游戏状态、落子、四向胜负检测、悔棋撤销、游戏重置 |
| `types.ts` | 定义 `Player`、`GameState`、`BoardContext` 等核心类型，以及棋盘尺寸常量 |

## 🎯 游戏规则

1. 黑棋先行，双方轮流在棋盘交叉点上落子
2. 每次只能在空位落子，棋子落下后不可移动
3. 先将 **五颗或以上** 同色棋子连成一条直线（横、竖、斜均可）的玩家获胜
4. 若棋盘填满仍无人获胜，则为平局（当前版本未实现平局检测）

## 📜 License

MIT

---

<div align="center">

**⭐ 如果觉得不错，请给个 Star 支持一下！**

</div>

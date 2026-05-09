# 五子棋 Gomoku

一个基于 TypeScript + Canvas 的经典五子棋游戏，采用玻璃拟态（Glassmorphism）UI 设计风格。

## 功能特性

- 15×15 标准五子棋棋盘
- 黑白双方轮流落子
- 自动判胜（横、竖、斜方向五子连珠）
- 悔棋功能
- 计分板记录胜负
- 悬停预览落子效果
- 响应式布局，自适应窗口大小
- 玻璃拟态视觉风格，带背景动画

## 技术栈

- **语言**：TypeScript
- **构建工具**：Vite
- **渲染**：HTML5 Canvas

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 类型检查
npm run typecheck
```

## 项目结构

```
gomoku/
├── index.html          # 入口页面（含样式）
├── src/
│   ├── main.ts         # 主入口，事件绑定与游戏流程
│   ├── board.ts        # Canvas 棋盘渲染
│   ├── game.ts         # 游戏逻辑（落子、判胜、悔棋）
│   └── types.ts        # 类型定义
├── package.json
├── tsconfig.json
└── vite.config.ts
```

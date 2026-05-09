import { type GameState, type BoardContext, BOARD_SIZE } from './types';

// 棋盘背景色（深木色，更现代）
const BG_COLOR = '#c8a86e';
// 棋盘木纹深色
const BG_DARK = '#b89858';
// 网格线颜色
const LINE_COLOR = '#6b5a3a';
// 星位点颜色
const STAR_COLOR = '#5a4a2a';
// 黑棋颜色
const BLACK_COLOR = '#1a1a1a';
// 白棋颜色
const WHITE_COLOR = '#f0f0f0';
// 白棋边框色
const WHITE_BORDER = '#aaa';
// 最后落子高亮色
const LAST_MOVE_COLOR = '#ff6b6b';
// 悬停预览颜色（半透明）
const HOVER_BLACK = 'rgba(26, 26, 26, 0.4)';
const HOVER_WHITE = 'rgba(240, 240, 240, 0.4)';
// 点击容差比例（相对于格子大小）
const CLICK_TOLERANCE = 0.4;

// 星位坐标（标准五子棋5个星位）
const STAR_POINTS: [number, number][] = [
  [3, 3], [3, 11], [11, 3], [11, 11], [7, 7],
];

// 初始化Canvas，返回渲染上下文
export function initCanvas(canvas: HTMLCanvasElement): BoardContext {
  const container = canvas.parentElement!;
  // 计算Canvas显示尺寸，最大600px
  const displaySize = Math.min(container.clientWidth - 16, 600);
  const dpr = window.devicePixelRatio || 1;
  const padding = displaySize / (BOARD_SIZE + 1);
  const cellSize = (displaySize - 2 * padding) / (BOARD_SIZE - 1);

  // 设置Canvas实际像素大小（适配高DPI屏幕）
  canvas.width = displaySize * dpr;
  canvas.height = displaySize * dpr;
  canvas.style.width = `${displaySize}px`;
  canvas.style.height = `${displaySize}px`;

  const ctx = canvas.getContext('2d')!;
  ctx.scale(dpr, dpr);

  return { ctx, cellSize, padding, displaySize };
}

// 计算棋盘坐标对应的像素位置
function getPixelPos(ctx: BoardContext, row: number, col: number): { x: number; y: number } {
  return {
    x: ctx.padding + col * ctx.cellSize,
    y: ctx.padding + row * ctx.cellSize,
  };
}

// 绘制木纹背景
function drawBackground(ctx: BoardContext): void {
  const { ctx: canvasCtx, displaySize } = ctx;
  // 基础木色
  canvasCtx.fillStyle = BG_COLOR;
  canvasCtx.fillRect(0, 0, displaySize, displaySize);

  // 木纹纹理（细线条模拟）
  canvasCtx.strokeStyle = BG_DARK;
  canvasCtx.lineWidth = 0.5;
  canvasCtx.globalAlpha = 0.3;
  for (let i = 0; i < displaySize; i += 8) {
    canvasCtx.beginPath();
    canvasCtx.moveTo(0, i + Math.sin(i * 0.05) * 3);
    canvasCtx.lineTo(displaySize, i + Math.cos(i * 0.03) * 2);
    canvasCtx.stroke();
  }
  canvasCtx.globalAlpha = 1;
}

// 绘制网格线
function drawGrid(ctx: BoardContext): void {
  const { ctx: canvasCtx, cellSize, padding } = ctx;
  canvasCtx.strokeStyle = LINE_COLOR;
  canvasCtx.lineWidth = 0.8;

  for (let i = 0; i < BOARD_SIZE; i++) {
    // 水平线
    const startY = padding + i * cellSize;
    canvasCtx.beginPath();
    canvasCtx.moveTo(padding, startY);
    canvasCtx.lineTo(padding + (BOARD_SIZE - 1) * cellSize, startY);
    canvasCtx.stroke();

    // 垂直线
    const startX = padding + i * cellSize;
    canvasCtx.beginPath();
    canvasCtx.moveTo(startX, padding);
    canvasCtx.lineTo(startX, padding + (BOARD_SIZE - 1) * cellSize);
    canvasCtx.stroke();
  }

  // 棋盘边框加粗
  canvasCtx.strokeStyle = LINE_COLOR;
  canvasCtx.lineWidth = 2;
  canvasCtx.strokeRect(
    padding,
    padding,
    (BOARD_SIZE - 1) * cellSize,
    (BOARD_SIZE - 1) * cellSize,
  );
}

// 绘制星位点
function drawStarPoints(ctx: BoardContext): void {
  const { ctx: canvasCtx, cellSize } = ctx;
  canvasCtx.fillStyle = STAR_COLOR;
  const radius = cellSize * 0.1;

  for (const [row, col] of STAR_POINTS) {
    const { x, y } = getPixelPos(ctx, row, col);
    canvasCtx.beginPath();
    canvasCtx.arc(x, y, radius, 0, Math.PI * 2);
    canvasCtx.fill();
  }
}

// 绘制单个棋子（带阴影和渐变）
function drawStone(
  ctx: BoardContext,
  row: number,
  col: number,
  player: 'black' | 'white',
): void {
  const { ctx: canvasCtx, cellSize } = ctx;
  const { x, y } = getPixelPos(ctx, row, col);
  const radius = cellSize * 0.43;

  // 棋子阴影
  canvasCtx.save();
  canvasCtx.shadowColor = 'rgba(0, 0, 0, 0.35)';
  canvasCtx.shadowBlur = 6;
  canvasCtx.shadowOffsetX = 2;
  canvasCtx.shadowOffsetY = 2;

  canvasCtx.beginPath();
  canvasCtx.arc(x, y, radius, 0, Math.PI * 2);

  if (player === 'black') {
    // 黑棋径向渐变（模拟光泽）
    const gradient = canvasCtx.createRadialGradient(
      x - radius * 0.3, y - radius * 0.3, radius * 0.05,
      x, y, radius,
    );
    gradient.addColorStop(0, '#666');
    gradient.addColorStop(0.7, '#222');
    gradient.addColorStop(1, BLACK_COLOR);
    canvasCtx.fillStyle = gradient;
  } else {
    // 白棋径向渐变
    const gradient = canvasCtx.createRadialGradient(
      x - radius * 0.3, y - radius * 0.3, radius * 0.05,
      x, y, radius,
    );
    gradient.addColorStop(0, '#ffffff');
    gradient.addColorStop(0.7, '#eee');
    gradient.addColorStop(1, WHITE_COLOR);
    canvasCtx.fillStyle = gradient;
  }

  canvasCtx.fill();
  canvasCtx.restore();

  // 白棋添加边框
  if (player === 'white') {
    canvasCtx.strokeStyle = WHITE_BORDER;
    canvasCtx.lineWidth = 1;
    canvasCtx.beginPath();
    canvasCtx.arc(x, y, radius, 0, Math.PI * 2);
    canvasCtx.stroke();
  }
}

// 绘制悬停预览棋子
export function drawHoverStone(
  ctx: BoardContext,
  row: number,
  col: number,
  player: 'black' | 'white',
): void {
  const { ctx: canvasCtx, cellSize } = ctx;
  const { x, y } = getPixelPos(ctx, row, col);
  const radius = cellSize * 0.43;

  canvasCtx.beginPath();
  canvasCtx.arc(x, y, radius, 0, Math.PI * 2);
  canvasCtx.fillStyle = player === 'black' ? HOVER_BLACK : HOVER_WHITE;
  canvasCtx.fill();
}

// 绘制所有棋子，最后落子位置添加高亮标记
function drawStones(
  ctx: BoardContext,
  state: GameState,
  lastMove: { row: number; col: number } | null,
): void {
  for (let row = 0; row < BOARD_SIZE; row++) {
    for (let col = 0; col < BOARD_SIZE; col++) {
      const player = state.board[row][col];
      if (player !== null) {
        drawStone(ctx, row, col, player);
      }
    }
  }

  // 高亮最后落子位置（红色圆环）
  if (lastMove !== null) {
    const { ctx: canvasCtx, cellSize } = ctx;
    const { x, y } = getPixelPos(ctx, lastMove.row, lastMove.col);
    canvasCtx.strokeStyle = LAST_MOVE_COLOR;
    canvasCtx.lineWidth = 2;
    canvasCtx.beginPath();
    canvasCtx.arc(x, y, cellSize * 0.15, 0, Math.PI * 2);
    canvasCtx.stroke();
  }
}

// 完整渲染棋盘
export function renderBoard(
  ctx: BoardContext,
  state: GameState,
  lastMove: { row: number; col: number } | null = null,
): void {
  drawBackground(ctx);
  drawGrid(ctx);
  drawStarPoints(ctx);
  drawStones(ctx, state, lastMove);
}

// 将鼠标点击位置转换为棋盘坐标，超出范围返回null
export function getClickPosition(
  ctx: BoardContext,
  event: MouseEvent,
): { row: number; col: number } | null {
  const rect = (event.target as HTMLCanvasElement).getBoundingClientRect();
  const clickX = event.clientX - rect.left;
  const clickY = event.clientY - rect.top;

  // 计算最近的交叉点
  const col = Math.round((clickX - ctx.padding) / ctx.cellSize);
  const row = Math.round((clickY - ctx.padding) / ctx.cellSize);

  // 检查是否在棋盘范围内
  if (row < 0 || row >= BOARD_SIZE || col < 0 || col >= BOARD_SIZE) {
    return null;
  }

  // 检查点击位置是否足够接近交叉点（容差检查）
  const { x, y } = getPixelPos(ctx, row, col);
  const distance = Math.sqrt((clickX - x) ** 2 + (clickY - y) ** 2);
  if (distance > ctx.cellSize * CLICK_TOLERANCE) {
    return null;
  }

  return { row, col };
}

import { initCanvas, renderBoard, getClickPosition, drawHoverStone } from './board';
import { createGameState, placeStone, checkWin, resetGame, undoMove } from './game';
import { type GameState } from './types';

// 获取DOM元素
const canvas = document.getElementById('board') as HTMLCanvasElement;
const infoEl = document.getElementById('info')!;
const resetBtn = document.getElementById('reset-btn') as HTMLButtonElement;
const undoBtn = document.getElementById('undo-btn') as HTMLButtonElement;
const scoreBlackEl = document.getElementById('score-black')!;
const scoreWhiteEl = document.getElementById('score-white')!;

// 初始化Canvas渲染上下文
let boardCtx = initCanvas(canvas);
// 初始化游戏状态
let state: GameState = createGameState();
// 记录最后落子位置（用于高亮显示）
let lastMove: { row: number; col: number } | null = null;
// 当前悬停位置
let hoverPos: { row: number; col: number } | null = null;

// 更新状态提示文字
function updateInfo(): void {
  infoEl.className = '';
  if (state.winner) {
    const winnerName = state.winner === 'black' ? '黑棋' : '白棋';
    infoEl.textContent = `${winnerName}获胜！`;
    infoEl.classList.add('winner');
  } else {
    const currentName = state.currentPlayer === 'black' ? '黑棋' : '白棋';
    infoEl.textContent = `${currentName}回合`;
    infoEl.classList.add(state.currentPlayer === 'black' ? 'black-turn' : 'white-turn');
  }
}

// 更新计分板
function updateScore(): void {
  scoreBlackEl.textContent = String(state.score.black);
  scoreWhiteEl.textContent = String(state.score.white);
}

// 重新绘制（含悬停预览）
function redraw(): void {
  renderBoard(boardCtx, state, lastMove);
  // 在空位上绘制悬停预览
  if (hoverPos && !state.gameOver && state.board[hoverPos.row][hoverPos.col] === null) {
    drawHoverStone(boardCtx, hoverPos.row, hoverPos.col, state.currentPlayer);
  }
}

// Canvas点击事件处理
canvas.addEventListener('click', (event: MouseEvent) => {
  // 游戏已结束时忽略点击
  if (state.gameOver) return;

  // 将像素坐标转换为棋盘坐标
  const pos = getClickPosition(boardCtx, event);
  if (pos === null) return;

  // 尝试落子
  const placed = placeStone(state, pos.row, pos.col);
  if (!placed) return;

  // 记录最后落子位置
  lastMove = { row: pos.row, col: pos.col };

  // 检查是否获胜
  const winner = checkWin(state, pos.row, pos.col);
  if (winner) {
    state.winner = winner;
    state.gameOver = true;
    // 更新比分
    state.score[winner]++;
    updateScore();
  }

  // 重新渲染棋盘
  hoverPos = null;
  renderBoard(boardCtx, state, lastMove);
  // 更新提示文字
  updateInfo();
});

// 悬停预览效果
canvas.addEventListener('mousemove', (event: MouseEvent) => {
  if (state.gameOver) {
    if (hoverPos) {
      hoverPos = null;
      renderBoard(boardCtx, state, lastMove);
    }
    return;
  }

  const pos = getClickPosition(boardCtx, event);
  // 悬停位置变化时才重绘
  if (pos?.row !== hoverPos?.row || pos?.col !== hoverPos?.col) {
    hoverPos = pos;
    redraw();
  }
});

// 鼠标离开棋盘时清除悬停
canvas.addEventListener('mouseleave', () => {
  if (hoverPos) {
    hoverPos = null;
    renderBoard(boardCtx, state, lastMove);
  }
});

// 重置按钮点击事件
resetBtn.addEventListener('click', () => {
  state = resetGame(state);
  lastMove = null;
  hoverPos = null;
  renderBoard(boardCtx, state, lastMove);
  updateInfo();
});

// 悔棋按钮点击事件
undoBtn.addEventListener('click', () => {
  if (undoMove(state)) {
    // 更新最后落子位置
    lastMove = state.history.length > 0
      ? state.history[state.history.length - 1]
      : null;
    hoverPos = null;
    renderBoard(boardCtx, state, lastMove);
    updateInfo();
  }
});

// 窗口大小变化时重新初始化Canvas
let resizeTimer: ReturnType<typeof setTimeout>;
window.addEventListener('resize', () => {
  // 防抖处理，避免频繁重绘
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    boardCtx = initCanvas(canvas);
    renderBoard(boardCtx, state, lastMove);
  }, 100);
});

// 初始渲染
renderBoard(boardCtx, state, lastMove);
updateInfo();
updateScore();

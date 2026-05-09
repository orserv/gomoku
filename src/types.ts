// 棋盘尺寸（15×15标准五子棋棋盘）
export const BOARD_SIZE = 15;

// 玩家类型：黑棋或白棋
export type Player = 'black' | 'white';

// 游戏状态
export interface GameState {
  // 棋盘二维数组，null表示空位
  board: (Player | null)[][];
  // 当前回合玩家
  currentPlayer: Player;
  // 获胜者，null表示尚未分出胜负
  winner: Player | null;
  // 游戏是否结束
  gameOver: boolean;
  // 落子历史记录（用于悔棋）
  history: { row: number; col: number }[];
  // 双方得分
  score: { black: number; white: number };
}

// 棋盘渲染上下文，缓存Canvas相关计算结果
export interface BoardContext {
  // Canvas 2D渲染上下文
  ctx: CanvasRenderingContext2D;
  // 每个格子的像素大小
  cellSize: number;
  // 棋盘边距（像素）
  padding: number;
  // Canvas显示尺寸
  displaySize: number;
}

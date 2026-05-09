import { type GameState, type Player, BOARD_SIZE } from './types';

// 创建初始游戏状态，黑棋先手
export function createGameState(): GameState {
  // 初始化空棋盘
  const board: (Player | null)[][] = [];
  for (let i = 0; i < BOARD_SIZE; i++) {
    board.push(new Array(BOARD_SIZE).fill(null));
  }
  return {
    board,
    currentPlayer: 'black',
    winner: null,
    gameOver: false,
    history: [],
    score: { black: 0, white: 0 },
  };
}

// 在指定位置落子，返回是否成功
export function placeStone(state: GameState, row: number, col: number): boolean {
  // 游戏已结束或位置已有棋子时不能落子
  if (state.gameOver || state.board[row][col] !== null) {
    return false;
  }
  // 记录落子历史
  state.history.push({ row, col });
  // 放置棋子
  state.board[row][col] = state.currentPlayer;
  // 切换玩家
  state.currentPlayer = state.currentPlayer === 'black' ? 'white' : 'black';
  return true;
}

// 悔棋操作，撤销最后一步
export function undoMove(state: GameState): boolean {
  // 没有历史记录或游戏已结束时不能悔棋
  if (state.history.length === 0) return false;

  const last = state.history.pop()!;
  state.board[last.row][last.col] = null;
  // 如果游戏已结束（有人获胜），需要清除获胜状态
  if (state.gameOver) {
    state.winner = null;
    state.gameOver = false;
  }
  // 切换回上一个玩家
  state.currentPlayer = state.currentPlayer === 'black' ? 'white' : 'black';
  return true;
}

// 检查指定位置是否形成五连，返回获胜玩家或null
export function checkWin(state: GameState, row: number, col: number): Player | null {
  const player = state.board[row][col];
  if (player === null) return null;

  // 四个方向：水平、垂直、右下对角线、左下对角线
  const directions: [number, number][] = [
    [0, 1],  // 水平
    [1, 0],  // 垂直
    [1, 1],  // 右下对角线
    [1, -1], // 左下对角线
  ];

  for (const [dr, dc] of directions) {
    let count = 1; // 当前棋子本身

    // 正方向延伸
    for (let step = 1; step <= 4; step++) {
      const nr = row + dr * step;
      const nc = col + dc * step;
      if (nr >= 0 && nr < BOARD_SIZE && nc >= 0 && nc < BOARD_SIZE && state.board[nr][nc] === player) {
        count++;
      } else {
        break;
      }
    }

    // 反方向延伸
    for (let step = 1; step <= 4; step++) {
      const nr = row - dr * step;
      const nc = col - dc * step;
      if (nr >= 0 && nr < BOARD_SIZE && nc >= 0 && nc < BOARD_SIZE && state.board[nr][nc] === player) {
        count++;
      } else {
        break;
      }
    }

    // 五连即胜
    if (count >= 5) return player;
  }

  return null;
}

// 重置游戏，保留比分
export function resetGame(state: GameState): GameState {
  const { score } = state;
  const newState = createGameState();
  newState.score = score;
  return newState;
}

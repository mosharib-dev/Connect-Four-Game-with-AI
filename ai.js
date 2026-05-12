const AI_PLAYER = 2;
const HUMAN_PLAYER = 1;
const AI_DEPTH = 4;

function scoreWindow(window, player) {
  const opp = player === AI_PLAYER ? HUMAN_PLAYER : AI_PLAYER;
  let score = 0;
  const count = window.filter(c => c === player).length;
  const empty = window.filter(c => c === 0).length;
  const oppCount = window.filter(c => c === opp).length;

  if (count === 4) score += 100;
  else if (count === 3 && empty === 1) score += 5;
  else if (count === 2 && empty === 2) score += 2;
  if (oppCount === 3 && empty === 1) score -= 4;

  return score;
}

function scoreBoard(player) {
  let score = 0;

  const centerCol = grid.map(row => row[Math.floor(COLS / 2)]);
  score += centerCol.filter(c => c === player).length * 3;

  // Horizontal
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS - 3; c++) {
      const window = [grid[r][c], grid[r][c+1], grid[r][c+2], grid[r][c+3]];
      score += scoreWindow(window, player);
    }
  }

  // Vertical
  for (let c = 0; c < COLS; c++) {
    for (let r = 0; r < ROWS - 3; r++) {
      const window = [grid[r][c], grid[r+1][c], grid[r+2][c], grid[r+3][c]];
      score += scoreWindow(window, player);
    }
  }

  // Diagonal 
  for (let r = 0; r < ROWS - 3; r++) {
    for (let c = 0; c < COLS - 3; c++) {
      const window = [grid[r][c], grid[r+1][c+1], grid[r+2][c+2], grid[r+3][c+3]];
      score += scoreWindow(window, player);
    }
  }

  // Diagonal 
  for (let r = 3; r < ROWS; r++) {
    for (let c = 0; c < COLS - 3; c++) {
      const window = [grid[r][c], grid[r-1][c+1], grid[r-2][c+2], grid[r-3][c+3]];
      score += scoreWindow(window, player);
    }
  }

  return score;
}

function isTerminal() {
  for (let c = 0; c < COLS; c++) {
    for (let r = 0; r < ROWS; r++) {
      const p = grid[r][c];
      if (p !== 0 && checkWinner(r, c, p)) return true;
    }
  }
  return isBoardFull();
}

function getValidCols() {
  return Array.from({ length: COLS }, (_, c) => c).filter(c => !isColumnFull(c));
}

function minimax(depth, isMaximising, alpha, beta) {
  if (depth === 0 || isTerminal()) {
    return { score: scoreBoard(AI_PLAYER) - scoreBoard(HUMAN_PLAYER), col: -1 };
  }

  const validCols = getValidCols();
  let bestCol = validCols[Math.floor(Math.random() * validCols.length)];
  let bestScore = isMaximising ? -Infinity : Infinity;

  for (const col of validCols) {
    const row = dropPiece(col, isMaximising ? AI_PLAYER : HUMAN_PLAYER);
    const result = minimax(depth - 1, !isMaximising, alpha, beta);
    grid[row][col] = 0; // undo move

    const score = result.score;

    if (isMaximising) {
      if (score > bestScore) { bestScore = score; bestCol = col; }
      alpha = Math.max(alpha, score);
    } else {
      if (score < bestScore) { bestScore = score; bestCol = col; }
      beta = Math.min(beta, score);
    }

    if (beta <= alpha) break; // prune
  }

  return { score: bestScore, col: bestCol };
}

function getAIMove() {
  const result = minimax(AI_DEPTH, true, -Infinity, Infinity);
  return result.col;
}
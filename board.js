const ROWS = 6;
const COLS = 7;

let grid = [];

function createGrid() {
  grid = Array.from({ length: ROWS }, () => Array(COLS).fill(0));
}

function dropPiece(col, player) {
  for (let row = ROWS - 1; row >= 0; row--) {
    if (grid[row][col] === 0) {
      grid[row][col] = player;
      return row;
    }
  }
  return -1; 
}

function isColumnFull(col) {
  return grid[0][col] !== 0;
}

function isBoardFull() {
  return grid[0].every(cell => cell !== 0);
}

function checkWinner(lastRow, lastCol, player) {
  const directions = [
    [0, 1],   // horizontal
    [1, 0],   // vertical
    [1, 1],   // diagonal 
    [1, -1],  // diagonal 
  ];

  for (const [dr, dc] of directions) {
    const cells = [[lastRow, lastCol]];

    for (let i = 1; i < 4; i++) {
      const r = lastRow + dr * i;
      const c = lastCol + dc * i;
      if (r >= 0 && r < ROWS && c >= 0 && c < COLS && grid[r][c] === player) {
        cells.push([r, c]);
      } else break;
    }

    for (let i = 1; i < 4; i++) {
      const r = lastRow - dr * i;
      const c = lastCol - dc * i;
      if (r >= 0 && r < ROWS && c >= 0 && c < COLS && grid[r][c] === player) {
        cells.push([r, c]);
      } else break;
    }

    if (cells.length >= 4) return cells;
  }

  return null;
}
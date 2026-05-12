let currentPlayer = 1;  
let gameMode = "pvp";     
let gameOver = false;

function setMode(mode) {
  gameMode = mode;
  document.getElementById("btn-pvp").classList.toggle("active", mode === "pvp");
  document.getElementById("btn-ai").classList.toggle("active",  mode === "ai");
  restartGame();
}

function setStatus(text) {
  document.getElementById("status").textContent = text;
}

function currentPlayerLabel(player) {
  if (gameMode === "ai") {
    return player === 1 ? "Player 🔴" : "🤖 AI 🟡";
  }
  return player === 1 ? "Player 1 🔴" : "Player 2 🟡";
}

function renderBoard(winCells) {
  const boardEl = document.getElementById("board");
  boardEl.innerHTML = "";

  const winSet = new Set((winCells || []).map(([r, c]) => `${r},${c}`));

  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const cell = document.createElement("div");
      cell.className = "cell";
      cell.dataset.col = col;

      const val = grid[row][col];
      if (val === 1) cell.classList.add("red");
      if (val === 2) cell.classList.add("yellow");
      if (winSet.has(`${row},${col}`)) cell.classList.add("win");

      cell.addEventListener("click", () => onCellClick(col));
      boardEl.appendChild(cell);
    }
  }
}

function onCellClick(col) {
  if (gameOver) return;
  if (gameMode === "ai" && currentPlayer === AI_PLAYER) return; // AI's turn
  if (isColumnFull(col)) return;

  playTurn(col);
}

function playTurn(col) {
  const row = dropPiece(col, currentPlayer);
  if (row === -1) return;

  const winCells = checkWinner(row, col, currentPlayer);

  if (winCells) {
    renderBoard(winCells);
    setStatus(`${currentPlayerLabel(currentPlayer)} wins! 🎉`);
    gameOver = true;
    return;
  }

  if (isBoardFull()) {
    renderBoard();
    setStatus("It's a draw! 🤝");
    gameOver = true;
    return;
  }

  currentPlayer = currentPlayer === 1 ? 2 : 1;
  renderBoard();
  setStatus(`${currentPlayerLabel(currentPlayer)} — your turn!`);

  if (gameMode === "ai" && currentPlayer === AI_PLAYER) {
    setStatus("🤖 AI is thinking...");
    setTimeout(playAITurn, 400);
  }
}

function playAITurn() {
  if (gameOver) return;
  const col = getAIMove();
  if (col === -1) return;
  playTurn(col);
}

function restartGame() {
  currentPlayer = 1;
  gameOver = false;
  createGrid();
  renderBoard();
  setStatus(`${currentPlayerLabel(1)} — your turn!`);
}

document.addEventListener("DOMContentLoaded", () => {
  restartGame();
});
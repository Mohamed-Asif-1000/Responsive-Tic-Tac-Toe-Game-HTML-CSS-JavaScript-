const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const nextPlayerText = document.getElementById("nextPlayer");
const resetBtn = document.getElementById("resetBtn");

let currentPlayer = "X";
let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

const winningCombos = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

// Cell Click Logic 
cells.forEach(cell => {
  cell.addEventListener("click", () => {
    const index = cell.getAttribute("data-index");
    if (board[index] !== "" || !gameActive) return;

    board[index] = currentPlayer;
    cell.textContent = currentPlayer;

    checkWinner();
  });
});

// Winner Checking
function checkWinner() {
  for (let combo of winningCombos) {
    const [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      highlightWinningCells(combo);
      statusText.textContent = `🏆 Player ${currentPlayer} Wins!`;
      nextPlayerText.textContent = "";
      gameActive = false;
      return;
    }
  }

  if (!board.includes("")) {
    statusText.textContent = "🤝 It's a Draw!";
    nextPlayerText.textContent = "";
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s Turn`;
  nextPlayerText.textContent = `Next: Player ${currentPlayer === "X" ? "O" : "X"}`;
}

// Highlight Winning Cells
function highlightWinningCells(combo) {
  combo.forEach(index => {
    cells[index].classList.add("win");
  });
}

// Reset Game
resetBtn.addEventListener("click", () => {
  board = ["", "", "", "", "", "", "", "", ""];
  gameActive = true;
  currentPlayer = "X";
  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("win");
  });
  statusText.textContent = "Player X's Turn";
  nextPlayerText.textContent = "Next: Player O";
});

const boardElement = document.getElementById("board");
const scoreboardElement = document.getElementById("scoreboard");
const difficultyDiv = document.getElementById("difficulty");

let board, currentPlayer, mode, difficulty;
let scores = { X: 0, O: 0, Draw: 0 };

function showDifficulty() {
  difficultyDiv.style.display = "block";
}

function setMode(selectedMode, level = "easy") {
  mode = selectedMode;
  difficulty = level;
  difficultyDiv.style.display = "none"; // hide after selection
  resetBoard();
}

function initBoard() {
  board = ["", "", "", "", "", "", "", "", ""];
  boardElement.innerHTML = "";
  currentPlayer = "X";
  board.forEach((_, index) => {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.addEventListener("click", () => makeMove(index));
    boardElement.appendChild(cell);
  });
}

function makeMove(index) {
  if (board[index] || checkWinner()) return;

  board[index] = currentPlayer;
  updateBoard();

  if (checkWinner()) {
    highlightWinner();
    scores[currentPlayer]++;
    updateScore();
    return;
  }

  if (board.every(cell => cell)) {
    scores.Draw++;
    updateScore();
    setTimeout(() => alert("🤝 It's a draw!"), 200);
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";

  if (mode === "ai" && currentPlayer === "O") {
    setTimeout(aiMove, 500);
  }
}

function aiMove() {
  let move;
  if (difficulty === "easy") {
    // Random
    let emptyCells = board.map((val, i) => val === "" ? i : null).filter(v => v !== null);
    move = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  } 
  else if (difficulty === "medium") {
    move = findBestMoveMedium();
  } 
  else {
    move = findBestMoveHard();
  }
  makeMove(move);
}

// Medium AI: tries to win/block, else random
function findBestMoveMedium() {
  const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];
  
  // Try to win
  for (let pattern of winPatterns) {
    let [a,b,c] = pattern;
    if (board[a] === "O" && board[b] === "O" && !board[c]) return c;
    if (board[a] === "O" && board[c] === "O" && !board[b]) return b;
    if (board[b] === "O" && board[c] === "O" && !board[a]) return a;
  }
  
  // Try to block X
  for (let pattern of winPatterns) {
    let [a,b,c] = pattern;
    if (board[a] === "X" && board[b] === "X" && !board[c]) return c;
    if (board[a] === "X" && board[c] === "X" && !board[b]) return b;
    if (board[b] === "X" && board[c] === "X" && !board[a]) return a;
  }
  
  // Else random
  let emptyCells = board.map((val, i) => val === "" ? i : null).filter(v => v !== null);
  return emptyCells[Math.floor(Math.random() * emptyCells.length)];
}

// Hard AI: unbeatable (Minimax)
function findBestMoveHard() {
  let bestScore = -Infinity;
  let move;
  for (let i = 0; i < 9; i++) {
    if (board[i] === "") {
      board[i] = "O";
      let score = minimax(board, 0, false);
      board[i] = "";
      if (score > bestScore) {
        bestScore = score;
        move = i;
      }
    }
  }
  return move;
}

function minimax(newBoard, depth, isMaximizing) {
  let winner = getWinner();
  if (winner === "X") return -10 + depth;
  if (winner === "O") return 10 - depth;
  if (newBoard.every(cell => cell)) return 0;

  if (isMaximizing) {
    let bestScore = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (newBoard[i] === "") {
        newBoard[i] = "O";
        let score = minimax(newBoard, depth + 1, false);
        newBoard[i] = "";
        bestScore = Math.max(score, bestScore);
      }
    }
    return bestScore;
  } else {
    let bestScore = Infinity;
    for (let i = 0; i < 9; i++) {
      if (newBoard[i] === "") {
        newBoard[i] = "X";
        let score = minimax(newBoard, depth + 1, true);
        newBoard[i] = "";
        bestScore = Math.min(score, bestScore);
      }
    }
    return bestScore;
  }
}

function getWinner() {
  const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];
  for (let pattern of winPatterns) {
    const [a, b, c] = pattern;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
}

function updateBoard() {
  const cells = document.querySelectorAll(".cell");
  board.forEach((mark, i) => {
    cells[i].textContent = mark;
    cells[i].classList.remove("X", "O");
    if (mark) cells[i].classList.add(mark);
  });
}

function checkWinner() {
  const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];
  return winPatterns.find(pattern =>
    board[pattern[0]] &&
    board[pattern[0]] === board[pattern[1]] &&
    board[pattern[1]] === board[pattern[2]]
  );
}

function highlightWinner() {
  const winnerPattern = checkWinner();
  if (winnerPattern) {
    const cells = document.querySelectorAll(".cell");
    winnerPattern.forEach(i => cells[i].classList.add("winner"));
    setTimeout(() => alert(`🎉 ${currentPlayer} Wins! 🎉`), 200);
  }
}

function updateScore() {
  scoreboardElement.textContent =
    `X Wins: ${scores.X} | O Wins: ${scores.O} | Draws: ${scores.Draw}`;
}

function resetBoard() {
  initBoard();
}

function resetScore() {
  scores = { X: 0, O: 0, Draw: 0 };
  updateScore();
  resetBoard();
}

// Start default
setMode("pvp");

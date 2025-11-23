    const board = document.getElementById("board");
    const status = document.getElementById("status");
    const resetBtn = document.getElementById("reset");
    const computerBtn = document.getElementById("computer");

    let cells = [];
    let currentPlayer = "X";
    let gameActive = true;
    let vsComputer = false;

    // Initialize board
    function createBoard() {
      board.innerHTML = "";
      cells = [];
      for (let i = 0; i < 9; i++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        cell.dataset.index = i;
        cell.addEventListener("click", handleCellClick);
        board.appendChild(cell);
        cells.push(cell);
      }
      currentPlayer = "X";
      gameActive = true;
      status.textContent = "Player X's turn";
    }

    function handleCellClick(e) {
      const cell = e.target;
      const index = cell.dataset.index;

      if (!gameActive || cell.textContent !== "") return;

      cell.textContent = currentPlayer;
      if (checkWin()) {
        status.textContent = `Player ${currentPlayer} wins!`;
        gameActive = false;
        return;
      } else if (cells.every(c => c.textContent !== "")) {
        status.textContent = "It's a draw!";
        gameActive = false;
        return;
      }

      currentPlayer = currentPlayer === "X" ? "O" : "X";
      status.textContent = `Player ${currentPlayer}'s turn`;

      if (vsComputer && currentPlayer === "O" && gameActive) {
        setTimeout(computerMove, 500);
      }
    }

    function computerMove() {
      const emptyCells = cells.filter(c => c.textContent === "");
      if (emptyCells.length === 0) return;
      const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
      randomCell.textContent = "O";

      if (checkWin()) {
        status.textContent = "Computer wins!";
        gameActive = false;
        return;
      } else if (cells.every(c => c.textContent !== "")) {
        status.textContent = "It's a draw!";
        gameActive = false;
        return;
      }

      currentPlayer = "X";
      status.textContent = "Player X's turn";
    }

    function checkWin() {
      const winPatterns = [
        [0,1,2], [3,4,5], [6,7,8], // rows
        [0,3,6], [1,4,7], [2,5,8], // cols
        [0,4,8], [2,4,6]           // diagonals
      ];

      return winPatterns.some(pattern => {
        const [a,b,c] = pattern;
        return cells[a].textContent &&
               cells[a].textContent === cells[b].textContent &&
               cells[a].textContent === cells[c].textContent;
      });
    }

    resetBtn.addEventListener("click", () => {
      vsComputer = false;
      createBoard();
    });

    computerBtn.addEventListener("click", () => {
      vsComputer = true;
      createBoard();
    });

    // Start game
    createBoard();

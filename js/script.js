function GameBoard() {
  const rows = 3;
  const columns = 3;
  
  const board = [];
  const getBoard = () => board;

  // fill the board with 'Cell' object
  for (let n = 0; n < rows; n++) {
    board[n] = [];
    for (let m = 0; m < columns; m++) {
      board[n].push( Cell() );
    }
  }

  const printBoard = function() {
    const boardDisplay = board.map(row => row.map(cell => cell.getValue()));
    console.log(boardDisplay);
  }

  const isCellValid = function(cellNumber) {
    const [row, column] = cellNumber.split("");
    // Already taken
    if (board[row][column].getValue()) return false;

    return true;
  }

  const addToken = function(cellNumber, token) {
    const [row, column] = cellNumber.split("");
    board[row][column].setValue(token);
  }

  const resetBoard = function() {
    for (const row of board) {
      for (const cell of row) {
        cell.setValue("");
      }
    }
  }

  return { getBoard, printBoard, addToken, isCellValid, resetBoard };
}

function Cell() {
  let value = "";
  const getValue = () => value;

  const setValue = function(playerToken) {
    value = playerToken;
  }

  return { getValue, setValue };
}

function GameController(
  player1Name = "Player 1",
  player2Name = "Player 2"
) {
  const gameBoard = GameBoard();

  const players = [
    { name: player1Name, token: "X" },
    { name: player2Name, token: "O" },
  ];

  let activePlayer = players[0];
  const getActivePlayer = () => activePlayer;

  const switchTurn = function() {
    activePlayer = (activePlayer === players[0]) ? players[1] : players[0];
  }

  const printNewRound = function() {
    gameBoard.printBoard();
    console.log(`${activePlayer.name}'s Turn`);
  }

  const wonTheGame = function(cellNumber) {
    const board = gameBoard.getBoard();
    const token = activePlayer.token;
    const [row, column] = cellNumber.split("");

    function checkMatch(rowDelta, columnDelta) {
      let r = +row;
      let c = +column;
      let count = 0;

      while (
        r >= 0 && r < board.length &&
        c >= 0 && c < board[r].length &&
        board[r][c].getValue() === token
      ) {
        count++;
        r += rowDelta;
        c += columnDelta;
      }

      return count;
    }

    function checkDirection(rowDelta, columnDelta) {
      const total = 
        checkMatch(rowDelta, columnDelta) +
        checkMatch(-rowDelta, -columnDelta) - 1; // multiple count on current cell

      return total >= 3;
    }

    return (
      checkDirection(0, 1) || // vertical
      checkDirection(1, 0) || // horizontal
      checkDirection(1, 1) || // diagonal bottom-right
      checkDirection(1, -1)   // diagonal bottom-left
    )
  }

  const isTie = function() {
    const board = gameBoard.getBoard();

    for (const row of board) {
      for (const cell of row) {
        if (cell.getValue() === "") return false;
      }
    }

    return true;
  }

  const playRound = function(cellNumber) {
    if ( !gameBoard.isCellValid(cellNumber) ) return;

    // to group logs
    console.log();
    console.log(`placing ${activePlayer.name}'s token at cellNumber ${cellNumber}`);

    gameBoard.addToken(cellNumber, activePlayer.token);

    if ( wonTheGame(cellNumber) ) {
      console.log();
      console.log(`${activePlayer.name} - WON THE GAME!`);
      gameBoard.printBoard();

      return { won: true };
    }

    if ( isTie() ) {
      console.log();
      console.log(`THE GAME TIED!`);
      gameBoard.printBoard();
      
      return { won: false };
    }

    switchTurn();
    printNewRound();
  }

  const resetGame = function() {
    gameBoard.resetBoard();
    activePlayer = players[0];
  }

  // Initial Output
  printNewRound();

  return { 
    playRound,
    getActivePlayer,
    isCellValid: gameBoard.isCellValid,
    getBoard: gameBoard.getBoard,
    resetGame
  };
}

function DisplayGame() {
  let controller = GameController();
  const uiBoard = document.querySelector(".board");
  const output = document.querySelector(".output");
  const restartButton = document.querySelector(".restart-button");
  
  const updateCells = function() {
    uiBoard.textContent = "";

    const box = document.createDocumentFragment();

    for (let n = 0; n < 3; n++) {
      for (let m = 0; m < 3; m++) {
        const cell = document.createElement("button");
        cell.classList.add("cell");
        cell.dataset.cellNumber = `${n}${m}`;
        cell.textContent = controller.getBoard()[n][m].getValue();

        box.appendChild(cell);
      }
    }

    uiBoard.appendChild(box);
    output.textContent = `${controller.getActivePlayer().name}'s Turn`;
  }

  const playGame = function(e) {
    const cellNumber = e.target.dataset.cellNumber;

    if ( !cellNumber ) return;
    if ( !controller.isCellValid(cellNumber) ) return;

    const activePlayer = controller.getActivePlayer();
    const result = controller.playRound(cellNumber);
    updateCells();

    // return if win or tie
    if (result) {
      uiBoard.removeEventListener("click", playGame);

      if (result.won) {
        output.textContent = `${activePlayer.name} [won the game!]`;
      } else {
        output.textContent = "[The game tied]";
      }

      return;
    }
  }

  const getNames = function() {
    const [p1, p2] = document.querySelectorAll("input");
    return [p1.value || undefined, p2.value || undefined];
  }

  const printReset = function() {
    const [p1Name, p2Name] = getNames();
    controller = GameController(p1Name, p2Name);

    controller.resetGame();
    updateCells();
  }

  uiBoard.addEventListener("click", playGame);
  restartButton.addEventListener("click", printReset);

  updateCells();
}

DisplayGame();
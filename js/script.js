function GameBoard() {
  const rows = 3;
  const columns = 3;
  const cells = rows * columns;
  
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

  return { getBoard, printBoard, addToken, isCellValid };
}

function Cell() {
  let value = 0;
  const getValue = () => value;

  const setValue = function(playerToken) {
    value = playerToken;
  }

  return { getValue, setValue };
}

function GameController(
  player1Name = "John",
  player2Name = "Wick"
) {
  const gameBoard = GameBoard();

  const players = [
    { name: player1Name, token: 1 },
    { name: player2Name, token: 2 },
  ];

  let activePlayer = players[0];

  const switchTurn = function() {
    activePlayer = (activePlayer === players[0]) ? players[1] : players[0];
  }

  const printNewRound = function() {
    gameBoard.printBoard();
    console.log(`${activePlayer.name}'s Turn`);
  }

  const playRound = function(cellNumber) {
    if ( !gameBoard.isCellValid(cellNumber) ) return;

    gameBoard.addToken(cellNumber, activePlayer.token);

    // to group logs
    console.log();
    console.log(`placing ${activePlayer.name}'s token at cellNumber ${cellNumber}`);

    switchTurn();
    printNewRound();
  }

  // Initial Output
  printNewRound();

  return { playRound };
}

const game = GameController();

game.playRound("02");
game.playRound("02"); // filled cell
game.playRound("01");
game.playRound("11");
function GameBoard() {
  const rows = 3;
  const columns = 3;
  
  let valid = false;
  const isValid = () => valid;
  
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

  const addToken = function(cellNumber, player) {
    // validate each token
    valid = false;

    // cellNumber = 00, 01, 12, 22, ...
    // row = cellNumber[1], column = cellNumber[2]
    const [row, column] = cellNumber.split('');

    // Invalid Number(cellNumber)
    if (+row > 2 || +column > 2) return;

    const cell = board[row][column];
    // Already taken
    if (cell.getValue()) return;

    cell.setValue(player.token);
    // pass cellNumber validation
    valid = true;
  }

  return { getBoard, printBoard, addToken, isValid };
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
    gameBoard.addToken(cellNumber, activePlayer);
    if ( !gameBoard.isValid() ) return;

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
game.playRound("12");
game.playRound("15"); // invalid cellNumber
game.playRound("20");
function GameBoard() {
  const rows = 3;
  const columns = 3;
  const cells = rows * columns;
  
  const board = [];
  const getBoard = () => board;

  // fill the board with 'Cell' object
  for (let n = 0; n < cells; n++) {
    board.push( Cell() );
  }

  const printBoard = function() {
    const boardDisplay = board.map(cell => cell.getValue());
    console.log(boardDisplay);
  }

  const isCellNumberValid = function(cellNumber) {
    // Invalid Number(cellNumber)
    if (cellNumber > 9 || cellNumber < 0) return false;
    
    // Already taken
    if (board[cellNumber].getValue()) return false;

    return true;
  }

  const addToken = function(cellNumber, token) {
    board[cellNumber].setValue(token);
  }

  return { getBoard, printBoard, addToken, isCellNumberValid };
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
    if ( !gameBoard.isCellNumberValid(cellNumber) ) return;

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

game.playRound("2");
game.playRound("2"); // filled cell
game.playRound("5");
game.playRound("-2"); // invalid cellNumber
game.playRound("8");
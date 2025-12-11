function GameBoard() {
  const rows = 3;
  const columns = 3;
  
  const board = [];
  const getBoard = () => board;

  // fill the board with 'Cell' object
  for (let n = 0; n < rows; n++) {
    board[n] = [];

    for (let m = 0; m < columns; m++) {
      board[m].push( Cell() );
    }
  }

  const addToken = function(cellNumber, player) {
    // cellNumber = 00, 01, 12, 22, ...
    // row = cellNumber[1], column = cellNumber[2]

    const [row, column] = cellNumber.split('');
    board[row][column].setValue(player.token);
  }

  return { getBoard, addToken };
}

function Cell() {
  let value = 0;
  const getValue = () => value;

  const setValue = function(playerToken) {
    value = playerToken;
  }

  return { getValue, setValue };
}
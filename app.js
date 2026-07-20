// Board Object
const gameboard = (() => {
    const rows = 3;
    const columns = 3;
    let board = [];

    const start = function () {
        board = [];
        for (let row = 0; row < rows; row++) {
            board[row] = [];
            for (let column = 0; column < columns; column++) {
                board[row][column] = " ";
            }
        }
    }

    const checkBoard = function(playerChar, positionRow, positionColumn) {
        if (board[positionRow][positionColumn] !== " ") {
            console.log("Cannot use this position");
        } else {
            updateBoard(playerChar, positionRow, positionColumn);
        }
    }

    const updateBoard = function (playerChar, positionRow, positionColumn) {
        board[positionRow][positionColumn] = playerChar;
        console.log(board);
    }

    const displayBoard = function () {
        console.log(board);
    }

    return {start, checkBoard, displayBoard}
})();

////////////////////////////////////////////////////////////
// Player Object
function Player(name, boardChar) {
    const playerName = name;
    const playerChar = boardChar;
    let score = 0;

    const displayScore = function () {
        console.log (`${playerName} current score is ${score}`);
    }

    const addPoint = function () {
        console.log (`${playerName} has score a point`);
        score += 1;
    }

    return {displayScore, addPoint};
}

////////////////////////////////////////////////////////////
// Game Object
const gameflow = (() => {
    let boardInput = 0;

    const playRound = function ()  {
        do {
            boardInput = parseInt(prompt("Select a number between 1 - 9"));
            console.log(boardInput);
        } while (!([1,2,3,4,5,6,7,8,9].includes(boardInput)));
        return boardInput;
    }

    const getInputRow = function () {
        return (Math.floor((boardInput - 1) / 3));
    }

    const getInputColumn = function () {
        return (Math.floor((boardInput - 1) % 3));
    }

    return {playRound, getInputRow, getInputColumn}
})();

////////////////////////////////////////////////////////////
// Game Object
const game = (() => {
    const playerOne = Player("Player One", "X");
    const playerTwo = Player("Player Two", "O");
    let boardInput;
    let inputRow;
    let inputColumn;

    gameboard.start();
    gameboard.displayBoard();

    boardInput = gameflow.playRound();
    console.log("Board Input:",boardInput);
    inputRow = gameflow.getInputRow();
    console.log("Input Row: ", inputRow);
    inputColumn = gameflow.getInputColumn();
    console.log("Input Column: ", inputColumn);

    gameboard.checkBoard("X", inputRow, inputColumn)
    gameboard.displayBoard();
})();

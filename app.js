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
            return false;
        } else {
            updateBoard(playerChar, positionRow, positionColumn);
            return true;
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

    const returnPlayerChar = function () {
        return playerChar;
    }

    return {displayScore, addPoint, returnPlayerChar};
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
    let activePlayer = playerOne;
    let boardInput;
    let inputRow;
    let inputColumn;
    let validInput;
    let count = 0;

    gameboard.start();
    gameboard.displayBoard();

    do {
        boardInput = gameflow.playRound();
        inputRow = gameflow.getInputRow();
        inputColumn = gameflow.getInputColumn();

        validInput = gameboard.checkBoard(activePlayer.returnPlayerChar(), inputRow, inputColumn);
        gameboard.displayBoard();

        if (validInput) {
            if (activePlayer === playerOne) {
                activePlayer = playerTwo;
            } else {
                activePlayer = playerOne;
            }
            count += 1;
            console.log("Count = ", count);
        }

    } while (count < 9);

})();

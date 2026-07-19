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

    const updateBoard = function (playerChar, positionRow, positionColumn) {
        board[positionRow][positionColumn] = playerChar;
    }

    const displayBoard = function () {
        console.log(board);
    }

    return {start, updateBoard, displayBoard}
})();

function Player(name, char) {
    const playerName = name;
    const playerChar = char;
    let score = 0;

    const showName = function () {
        console.log(playerName);
    }

    const displayScore = function () {
        console.log (`Player ${playerName} current score is ${score}`);
    }

    const addPoint = function () {
        score += 1;
    }

    return {showName, displayScore, addPoint};
}

const game = (() => {
    const playerOne = Player(name="Player One", "X");
    const playerTwo = Player(name="Player Two", "O");
    gameboard.start();
    gameboard.displayBoard();
    playerOne.showName();
    playerTwo.showName();
})();

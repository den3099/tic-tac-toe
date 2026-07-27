// Board Object
const gameboard = (() => {
    const rows = 3;
    const columns = 3;
    let board = [];
    const winCondition = [
        [[0, 0], [0, 1], [0, 2]],
        [[1, 0], [1, 1], [1, 2]],
        [[2, 0], [2, 1], [2, 2]],
        
        [[0, 0], [1, 0], [2, 0]],
        [[0, 1], [1, 1], [2, 1]],
        [[0, 2], [1, 2], [2, 2]],
        
        [[0, 0], [1, 1], [2, 2]],
        [[0, 2], [1, 1], [2, 0]]
    ];

    const start = function () {
        board = [];
        for (let row = 0; row < rows; row++) {
            board[row] = [];
            for (let column = 0; column < columns; column++) {
                board[row][column] = " ";
            }
        } 
        displayBoard(); 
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
        displayBoard();
    }

    const displayBoard = function () {
        console.log(board);
    }

    function checkWinCondition () {   
        for (let line of winCondition) { 
            let position1 = line[0];
            let position2 = line[1];
            let position3 = line[2];

            let condition1 = board[position1[0]][position1[1]] === board[position2[0]][position2[1]];
            let condition2 = board[position2[0]][position2[1]] === board[position3[0]][position3[1]];
            let condition3 = board[position1[0]][position1[1]] !== " "
                            && board[position2[0]][position2[1]] !== " "
                            && board[position3[0]][position3[1]] !== " ";

            if (condition1 && condition2 && condition3) {
                console.log(line);
                console.log(board);
                return true;
            }
        }
        return false;
    }

    return {start, checkBoard, displayBoard, checkWinCondition}
})();

////////////////////////////////////////////////////////////
// Player Object
function Player(name, boardChar) {
    const playerName = name;
    const playerChar = boardChar;
    let score = 0;

    const displayPlayerName = function () {
        return playerName;
    }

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

    return {displayPlayerName, displayScore, addPoint, returnPlayerChar};
}

////////////////////////////////////////////////////////////
// Gameflow Object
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
    let count = 1;
    let winCheck = false;

    const playGame = function () {
        gameboard.start();
        roundHandler();
    }

    const inputHandler = function () {
        boardInput = gameflow.playRound();
        inputRow = gameflow.getInputRow();
        inputColumn = gameflow.getInputColumn();
        validInput = gameboard.checkBoard(activePlayer.returnPlayerChar(), inputRow, inputColumn);
        return validInput;
    }

    const changeActivePlayer = function () {
        if (activePlayer === playerOne) {
            activePlayer = playerTwo;
        } else {
            activePlayer = playerOne;
        }
    }

    const winnerHandler = function () {
        console.log(`${activePlayer.displayPlayerName()} wins`);
        activePlayer.addPoint();
        playerOne.displayScore();
        playerTwo.displayScore();
    }

    const tieHandler = function () {
        console.log("It's a tie");
        playerOne.displayScore();
        playerTwo.displayScore();
    }

    const roundHandler = function () {
        do {
            console.log(`${activePlayer.displayPlayerName()}'s turn`);
            validInput = inputHandler();

            if (validInput) {
                winCheck = gameboard.checkWinCondition();
                count += 1;

                if (winCheck) {
                    winnerHandler();
                    return
                } else if (count > 9) {
                    tieHandler();
                    return
                }

                changeActivePlayer();
            }

        } while (!winCheck);
    }

    return {playGame};
})();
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

    const checkBoard = function(playerChar, positionRow, positionColumn, square) {
        if (board[positionRow][positionColumn] !== " ") {
            console.log("Cannot use this position");
            return false;
        } else {
            updateBoard(playerChar, positionRow, positionColumn);
            dom.updateBoard(playerChar, square);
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
    let playerName = name;
    const playerChar = boardChar;
    let score = 0;

    const displayPlayerName = function () {
        return playerName;
    }

    const changePlayerName = function (newName) {
        playerName = newName;
    }

    const displayScore = function () {
        console.log (`${playerName} current score is ${score}`);
        return score;
    }

    const addPoint = function () {
        score += 1;
    }

    const resetPoint = function () {
        score = 0;
    }

    const returnPlayerChar = function () {
        return playerChar;
    }

    return {displayPlayerName, changePlayerName, displayScore, addPoint, resetPoint, returnPlayerChar};
}

////////////////////////////////////////////////////////////
// Gameflow Object
const gameflow = (() => {
    let boardInput = 0;

    const playRound = function (input)  {
        boardInput = parseInt(input);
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
    let isGameOver = false;

    const playGame = function () {
        activePlayer = playerOne;
        isGameOver = false;
        dom.cleanBoard();
        gameboard.start();
        dom.updatePlayerTurn(activePlayer);
    }

    const resetGame = function () {
        activePlayer = playerOne;
        isGameOver = false;
        playerOne.resetPoint();
        playerTwo.resetPoint();
        dom.changeDisplayedScore(1, playerOne.displayScore());
        dom.changeDisplayedScore(2, playerTwo.displayScore());
        dom.cleanBoard();
        gameboard.start();
        dom.updatePlayerTurn(activePlayer);
    }

    const inputHandler = function (square, squareInput) {
        boardInput = gameflow.playRound(squareInput);
        inputRow = gameflow.getInputRow();
        inputColumn = gameflow.getInputColumn();
        validInput = gameboard.checkBoard(activePlayer.returnPlayerChar(), inputRow, inputColumn, square);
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

    const roundHandler = function (square, squareInput) {
        if (isGameOver) {
            return;
        }
        console.log(`${activePlayer.displayPlayerName()}'s turn`);
        validInput = inputHandler(square, squareInput);

        if (validInput) {
            winCheck = gameboard.checkWinCondition();
            count += 1;

            if (winCheck) {
                winnerHandler();
                count = 1;
                dom.changeDisplayedScore(1, playerOne.displayScore());
                dom.changeDisplayedScore(2, playerTwo.displayScore());
                isGameOver = true;
                return isGameOver;
            } else if (count > 9) {
                tieHandler();
                count = 1;
                isGameOver = true;
                return isGameOver;
            }

            changeActivePlayer();
            dom.updatePlayerTurn(activePlayer);
        }
    }

    const nameHandler = function (player, newName) {
        if (player === 1) {
            playerOne.changePlayerName(newName);
        } else if (player === 2) {
            playerTwo.changePlayerName(newName);
        }
    }

    return {playGame, resetGame, roundHandler, nameHandler};
})();

////////////////////////////////////////////////////////////
// DOM Object
const dom = (() => {
    const btns = document.getElementById("game-btns");
    const gameSection = document.getElementById("game-section");

    const changeNamePlayerOne = document.getElementById("change-p1");
    const changeNamePlayerTwo = document.getElementById("change-p2");
    const dialogPlayerOne = document.getElementById("dialog-p1");
    const dialogPlayerTwo = document.getElementById("dialog-p2");
    const nameInputPlayerOne = document.getElementById("name-input-1");
    const nameInputPlayerTwo = document.getElementById("name-input-2");
    const cancelBtnPlayerOne = document.getElementById("cancel-btn-p1");
    const cancelBtnPlayerTwo = document.getElementById("cancel-btn-p2");

    const playerOneDisplayedName = document.getElementById("player-one-name");
    const playerTwoDisplayedName = document.getElementById("player-two-name");
    const playerOneDisplayedScore = document.getElementById("player-one-score");
    const playerTwoDisplayedScore= document.getElementById("player-two-score");


    const iconX = `
        <svg viewBox="0 0 100 100" class="icon-x">
            <line x1="20" y1="20" x2="80" y2="80" stroke="currentColor" stroke-width="12" stroke-linecap="round"/>
            <line x1="80" y1="20" x2="20" y2="80" stroke="currentColor" stroke-width="12" stroke-linecap="round"/>
        </svg>
    `;

    const iconO = `
        <svg viewBox="0 0 100 100" class="icon-o">
            <circle cx="50" cy="50" r="30" stroke="currentColor" stroke-width="12" fill="none"/>
        </svg>
    `;

    btns.addEventListener("click", (event) => {
        let target = event.target.id;
        if (target === "start-btn") {
            game.playGame();
        } else if (target === "reset-btn") {
            game.resetGame();
        }
    });

    gameSection.addEventListener("click", (event) => {
        let target = event.target;
        if (target.className === "board-square") {
            game.roundHandler(target, target.dataset.value);
        }
    });

    /// New Name Dialog Prompts
    changeNamePlayerOne.addEventListener("click", () => {
        dialogPlayerOne.showModal();
    });

    changeNamePlayerTwo.addEventListener("click", () => {
        dialogPlayerTwo.showModal();
    });

    nameInputPlayerOne.addEventListener("submit", (event) => {
        let newPlayerOneName = changePlayerName(event);
        game.nameHandler(1, newPlayerOneName);
        playerOneDisplayedName.textContent = newPlayerOneName;
        dialogPlayerOne.close();
    });

    nameInputPlayerTwo.addEventListener("submit", (event) => {
        let newPlayerTwoName = changePlayerName(event);
        game.nameHandler(2, newPlayerTwoName);
        playerTwoDisplayedName.textContent = newPlayerTwoName;
        dialogPlayerTwo.close();
    });

    cancelBtnPlayerOne.addEventListener("click", () => {
        dialogPlayerOne.close();
    });

    cancelBtnPlayerTwo.addEventListener("click", () => {
        dialogPlayerTwo.close();
    });
    //

    const changePlayerName = function (event) {
        event.preventDefault();
        return event.target.name.value;
    }

    const changeDisplayedScore = function (player, score) {
        if (player === 1) {
            playerOneDisplayedScore.textContent = score;
        } else if (player === 2) {
            playerTwoDisplayedScore.textContent = score;
        }
    }

    const updatePlayerTurn = function (player) {
        const currentPlayer = document.getElementById("active-player");
        currentPlayer.textContent = player.displayPlayerName();
    }

    const updateBoard = function (playerChar, target) {
        if (playerChar === "X") {
            target.innerHTML = iconX;
        } else if (playerChar === "O") {
            target.innerHTML = iconO;
        }
    }

    const cleanBoard = function () {
        const squares = document.querySelectorAll(".board-square");
        squares.forEach(square => square.innerHTML = "");
    }

    return {changeDisplayedScore, updatePlayerTurn, updateBoard, cleanBoard};

})();
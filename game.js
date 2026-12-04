const r = require("raylib");
// const { draw } = require("./sketch");

const createMoves = (gridsCount) => {
    const moves = [];

    for (let i = 0; i < gridsCount; i++) {
        moves[i] = {
            player1: [],
            player2: [],
        };
    }

    return moves;
};

const drawSymbol = (coords, symbol, color) => {
    r.DrawText(
        symbol,
        coords.x + coords.width / 3,
        coords.y + coords.width / 3,
        20,
        color,
    );
};

const drawMoves = (gridCoords, moves) => {
    for (let i = 0; i < moves.length; i++) {
        for (const [player, movesPlayed] of Object.entries(moves[i])) {
            const symbol = player === "player1" ? "X" : "O";
            const color = player === "player1" ? r.RED : r.BLUE;

            for (const move of movesPlayed) {
                drawSymbol(gridCoords[i][move], symbol, color);
            }
        }
    }
};

const checkForWin = (moves, currentPlayer) => {
    const winPossibilities = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ];

    for (const winPossibility of winPossibilities) {
        const [first, sec, third] = winPossibility;
        const currentMoves = moves[currentPlayer];
        if (
            currentMoves.includes(first) &&
            currentMoves.includes(sec) &&
            currentMoves.includes(third)
        ) {
            return true;
        }
    }

    return false;
};

const isItWon = (grid, gridsWon) => {
    for (const player of Object.values(gridsWon)) {
        if (player.includes(grid)) return true;
    }

    return false;
};

module.exports = {
    createMoves,
    drawMoves,
    checkForWin,
    isItWon,
};

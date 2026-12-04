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

module.exports = {
    createMoves,
    drawMoves,
};

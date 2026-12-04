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

const drawSeparators = (gridsCoords) => {
    const line1 = {
        point1: {
            x: gridsCoords[0][2].x + gridsCoords[0][2].width,
            y: gridsCoords[0][2].y,
        },
        point2: {
            x: gridsCoords[0][2].x + gridsCoords[0][2].width,
            y: gridsCoords[8][8].y + gridsCoords[0][2].width,
        },
    };

    const line2 = {
        point1: {
            x: gridsCoords[1][2].x + gridsCoords[2][2].width,
            y: gridsCoords[0][2].y,
        },
        point2: {
            x: gridsCoords[1][2].x + gridsCoords[2][2].width,
            y: gridsCoords[8][8].y + gridsCoords[2][2].width,
        },
    };
    const line3 = {
        point1: {
            x: gridsCoords[3][0].x,
            y: gridsCoords[3][0].y,
        },
        point2: {
            x: gridsCoords[5][2].x + gridsCoords[5][2].width,
            y: gridsCoords[3][0].y,
        },
    };
    const line4 = {
        point1: {
            x: gridsCoords[6][0].x,
            y: gridsCoords[6][0].y,
        },
        point2: {
            x: gridsCoords[8][2].x + gridsCoords[8][2].width,
            y: gridsCoords[8][2].y,
        },
    };

    r.DrawLineEx(line1.point1, line1.point2, 5, r.BLACK);
    r.DrawLineEx(line2.point1, line2.point2, 5, r.BLACK);
    r.DrawLineEx(line3.point1, line3.point2, 5, r.BLACK);
    r.DrawLineEx(line4.point1, line4.point2, 5, r.BLACK);
};

const drawGridWon = (coords, gridsWon) => {
    for (const player of Object.keys(gridsWon)) {
        let symbol = player === "player1" ? "X" : "O";
        let color = player === "player1" ? r.RED : r.BLUE;

        if (player === "draw") {
            symbol = "D";
            color = r.GRAY;
        }

        for (grid of gridsWon[player]) {
            const coord = {
                x: coords[grid][0].x + 40,
                y: coords[grid][0].y + 10,
            };

            r.DrawText(symbol, coord.x + 10, coord.y + 10, 200, color);
        }
    }
};

module.exports = {
    createMoves,
    drawMoves,
    checkForWin,
    isItWon,
    drawSeparators,
    drawGridWon,
};

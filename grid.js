const r = require("raylib");

function createGrids(board) {
    const cellSize = board.width / board.grids;
    const grids = [];

    for (let i = 0; i < board.grids; i++) {
        grids.push([]);
        for (let j = 0; j < board.grids; j++) {
            grids[i][j] = {
                x: board.x + i * cellSize,
                y: board.y + j * cellSize,
                height: board.height / board.grids,
                width: board.width / board.grids,
                thickness: 2,
                color: r.BLACK,
            };
        }
    }

    return grids;
}

function drawGrids(grids) {
    for (let i = 0; i < grids.length; i++) {
        for (let j = 0; j < grids.length; j++) {
            const { thickness, color } = grids[i][j];
            r.DrawRectangleLinesEx(grids[i][j], thickness, color);
        }
    }
}

module.exports = {
    createGrids,
    drawGrids,
};

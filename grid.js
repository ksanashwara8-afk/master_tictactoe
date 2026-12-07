const r = require("raylib");

function createGrids(board) {
    const cellSize = board.width / board.grids;
    const grids = [];

    for (let i = 0; i < board.grids; i++) {
        grids.push([]);
        for (let j = 0; j < board.grids; j++) {
            grids[i][j] = {
                x: board.x + cellSize * 3 * (i % 3) + (j % 3) * cellSize,
                y:
                    board.y +
                    Math.floor(i / 3) * (cellSize * 3) +
                    Math.floor(j / 3) * cellSize,
                height: board.height / board.grids,
                width: board.width / board.grids,
                thickness: 1,
                color: { r: 31, g: 41, b: 55, a: 255 },
            };
        }
    }

    return grids;
}

const getGrid = (pos, { x, y, width, height }) => {
    const row = Math.floor((pos.x - x) / (width / 3));
    const col = Math.floor((pos.y - y) / (height / 3));
    return col * 3 + row;
};

const getCell = (pos, grid) => {
    const { x, y, width, height } = grid[0];

    const row = Math.floor((pos.x - x) / width);
    const col = Math.floor((pos.y - y) / height);
    return col * 3 + row;
};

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
    getGrid,
    getCell,
    drawGrids,
};

const r = require("raylib");

function running() {
    return !r.WindowShouldClose();
}

function setup() {
    const screen = {
        WIDTH: 730,
        HEIGHT: 730,
        FPS: 60,
        TITLE: "Master TIC-TAC-TOE",
    };
    const board = {
        x: 50,
        y: 50,
        width: 630,
        height: 630,
        color: r.GRAY,
        grids: 8,
        cellSize: 60,
    };
    const gridsCoords = createCells(board);

    console.log(gridsCoords);

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screen.WIDTH, screen.HEIGHT, screen.TITLE);
    r.SetTargetFPS(screen.FPS);

    return { screen, board, gridsCoords };
}

function createCells(board) {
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

function update(world) {}

function draw(world) {
    const { board, gridsCoords } = world;
    const { color } = board;
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    r.DrawRectangleRec(board, color);
    drawGrids(gridsCoords);

    r.EndDrawing();
}

function teardown() {
    r.CloseWindow();
}

module.exports = {
    running,
    setup,
    update,
    draw,
    teardown,
};

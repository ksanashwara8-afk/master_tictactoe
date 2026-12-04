const r = require("raylib");
const gr = require("./grid");
const gm = require("./game");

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
        grids: 9,
        cellSize: 60,
    };
    const gridsCoords = gr.createGrids(board);
    const gridsWon = gm.createMoves(1);
    const moves = gm.createMoves(board.grids);

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screen.WIDTH, screen.HEIGHT, screen.TITLE);
    r.SetTargetFPS(screen.FPS);

    return { screen, board, gridsCoords, moves };
}

function update(world) {}

function draw(world) {
    const { board, gridsCoords } = world;
    const { color } = board;
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    r.DrawRectangleRec(board, color);
    gr.drawGrids(gridsCoords);
    gm.drawMoves(gridsCoords, world.moves);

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

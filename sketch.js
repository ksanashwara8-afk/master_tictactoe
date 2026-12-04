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
        grids: 9,
        cellSize: 60,
    };
    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screen.WIDTH, screen.HEIGHT, screen.TITLE);
    r.SetTargetFPS(screen.FPS);

    return { screen, board };
}

function update(world) {}

function draw(world) {
    const { board } = world;
    const { color } = board;
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    r.DrawRectangleRec(board, color);

    drawVerticalLines(board);
    drawHorizontalLines(board);

    r.EndDrawing();
}

function drawVerticalLines({ x, y, width, height, grids }) {
    const gridWidth = width / grids;

    for (let offset = gridWidth; offset < x + width; offset += gridWidth) {
        r.DrawLine(x + offset, y, x + offset, y + height, r.BLACK);
    }
}

function drawHorizontalLines({ x, y, width, height, grids }) {
    const gridHeight = height / grids;

    for (let offset = gridHeight; offset < y + height; offset += gridHeight) {
        r.DrawLine(x, y + offset, x + width, y + offset, r.BLACK);
    }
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

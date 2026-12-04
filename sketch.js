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
    const moves = gm.createMoves(board.grids);
    const gridsWon = gm.createMoves(1);
    let currentPlayer = "player1";
    let currentGrid = [0, 1, 2, 3, 4, 5, 6, 7, 8];

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screen.WIDTH, screen.HEIGHT, screen.TITLE);
    r.SetTargetFPS(screen.FPS);

    return {
        screen,
        board,
        gridsCoords,
        moves,
        gridsWon,
        currentGrid,
        currentPlayer,
    };
}

function update(world) {
    const { board, gridsCoords, currentGrid } = world;
    if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
        const pos = r.GetMousePosition();
        const selectedGrid = gr.getGrid(pos, board);
        const selectedCell = gr.getCell(pos, gridsCoords[selectedGrid]);

        // if (!currentGrid[selectedGrid]) return;
        // if (!selectedGrid[selectedCell]) return;
        console.log(selectedGrid, selectedCell);
        // console.log(gridsCoords[selectedGrid]);
    }
}

function draw(world) {
    const { board, gridsCoords, moves } = world;
    const { color } = board;
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    r.DrawRectangleRec(board, color);
    gr.drawGrids(gridsCoords);
    gm.drawMoves(gridsCoords, moves);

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

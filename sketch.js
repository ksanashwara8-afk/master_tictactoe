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
    gridsWon[0].draw = [];
    let currentState = {
        currentPlayer: "player1",
        currentGrid: [0, 1, 2, 3, 4, 5, 6, 7, 8],
        gameOver: false,
    };

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screen.WIDTH, screen.HEIGHT, screen.TITLE);
    r.SetTargetFPS(screen.FPS);

    return {
        screen,
        board,
        gridsCoords,
        moves,
        gridsWon,
        currentState,
    };
}

function isItEmpty(selectedCell, moves) {
    for (const move of Object.values(moves)) {
        if (move.includes(selectedCell)) return false;
    }

    return true;
}

function makeTheMove(moves, currentPlayer, selectedGrid, selectedCell) {
    moves[selectedGrid][currentPlayer].push(selectedCell);
}

function update(world) {
    if (world.currentState.gameOver) {
        return;
    }
    const { board, gridsCoords, currentState, moves, gridsWon } = world;
    const { currentGrid, currentPlayer } = currentState;
    if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
        const pos = r.GetMousePosition();
        const selectedGrid = gr.getGrid(pos, board);

        if (!currentGrid.includes(selectedGrid)) return;

        const selectedCell = gr.getCell(pos, gridsCoords[selectedGrid]);
        if (!isItEmpty(selectedCell, moves[selectedGrid])) return;

        makeTheMove(moves, currentPlayer, selectedGrid, selectedCell);

        if (gm.checkForWin(moves[selectedGrid], currentPlayer)) {
            gridsWon[0][currentPlayer].push(selectedGrid);

            if (gm.checkForWin(gridsWon[0], currentPlayer)) {
                currentState.gameOver = true;
            }
        }

        currentState.currentPlayer =
            currentPlayer === "player1" ? "player2" : "player1";

        currentState.currentGrid = gm.isItWon(selectedCell, gridsWon[0])
            ? [0, 1, 2, 3, 4, 5, 6, 7, 8].filter(
                  (element) => !gm.isItWon(element, gridsWon[0]),
              )
            : [selectedCell];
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

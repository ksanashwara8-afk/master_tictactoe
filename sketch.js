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
        color: { r: 9, g: 13, b: 22, a: 255 },
    };
    const board = {
        x: 50,
        y: 50,
        width: 630,
        height: 630,
        color: r.LIGHTGRAY,
        grids: 9,
        cellSize: 60,
    };
    const gridsCoords = gr.createGrids(board);
    const moves = " "
        .repeat(board.grids)
        .split(" ")
        .map(() => ({ player1: [], player2: [] }));
    const gridsWon = {
        player1: [],
        player2: [],
        draw: [],
    };

    const currentState = {
        currentPlayer: "player1",
        currentGrid: [0, 1, 2, 3, 4, 5, 6, 7, 8],
        gameOver: false,
        winner: "none",
    };
    const separators = gm.calculateSeparators(gridsCoords);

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
        separators,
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

function hasGridsCompleted(moves, selectedGrid, totalGrids) {
    return (
        moves[selectedGrid]["player1"].length +
            moves[selectedGrid]["player2"].length ===
        totalGrids
    );
}

function update(world) {
    const { board, gridsCoords, currentState, moves, gridsWon } = world;
    const { currentGrid, currentPlayer } = currentState;

    if (world.currentState.gameOver) {
        return;
    }

    if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
        const pos = r.GetMousePosition();
        const selectedGrid = gr.getGrid(pos, board);

        if (!currentGrid.includes(selectedGrid)) {
            return;
        }

        const selectedCell = gr.getCell(pos, gridsCoords[selectedGrid]);

        if (!isItEmpty(selectedCell, moves[selectedGrid])) {
            return;
        }

        makeTheMove(moves, currentPlayer, selectedGrid, selectedCell);

        if (gm.checkForWin(moves[selectedGrid], currentPlayer)) {
            gridsWon[currentPlayer].push(selectedGrid);

            if (gm.checkForWin(gridsWon, currentPlayer)) {
                currentState.gameOver = true;
                currentState.winner = currentPlayer;
            }

            if (gm.isItDraw(gridsWon, board.grids)) {
                world.currentState.gameOver = true;
            }
        } else if (hasGridsCompleted(moves, selectedGrid, board.grids)) {
            gridsWon["draw"].push(selectedGrid);
        }

        changeCurrentState(currentState, selectedCell, gridsWon);
    }
}

function changeCurrentState(currentState, selectedCell, gridsWon) {
    currentState.currentPlayer =
        currentState.currentPlayer === "player1" ? "player2" : "player1";

    currentState.currentGrid = gm.isItCompleted(selectedCell, gridsWon)
        ? [0, 1, 2, 3, 4, 5, 6, 7, 8].filter(
              (element) => !gm.isItCompleted(element, gridsWon),
          )
        : [selectedCell];
}

function draw(world) {
    const {
        separators,
        screen,
        board,
        gridsCoords,
        moves,
        gridsWon,
        currentState,
    } = world;
    const { color } = board;
    r.BeginDrawing();
    r.ClearBackground(screen.color);

    r.DrawRectangleRec(board, color);
    gr.drawGrids(gridsCoords);
    gm.drawGridWon(gridsCoords, gridsWon);
    gm.drawMoves(gridsCoords, moves);
    gm.drawSeparators(separators);
    if (world.currentState.gameOver) {
        gm.drawGameOver(world.currentState.winner);
    }
    gm.drawCurrentGrids(gridsCoords, currentState.currentGrid);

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

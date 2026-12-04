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
        color: r.WHITE,
        grids: 9,
        cellSize: 60,
    };
    const gridsCoords = gr.createGrids(board);
    const moves = gm.createMoves(board.grids);
    const gridsWon = gm.createMoves(1);
    gridsWon[0].draw = [];
    gridsWon[0].player1 = [0, 1, 3, 5];
    gridsWon[0].player2 = [2, 4, 7];

    let currentState = {
        currentPlayer: "player1",
        currentGrid: [0, 1, 2, 3, 4, 5, 6, 7, 8],
        gameOver: false,
        winner: "none",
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
    const { board, gridsCoords, currentState, moves, gridsWon } = world;
    const { currentGrid, currentPlayer } = currentState;
    if (world.currentState.gameOver) {
        return;
    }
    const gridsPlayed =
        gridsWon[0]["player1"].length +
        gridsWon[0]["player2"].length +
        gridsWon[0]["draw"].length;
    if (gridsPlayed === 9) {
        world.currentState.gameOver = true;
    }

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
                currentState.winner = currentPlayer;
            }
        } else if (
            moves[selectedGrid]["player1"].length +
                moves[selectedGrid]["player2"].length ===
            9
        ) {
            gridsWon[0]["draw"].push(selectedGrid);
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

const drawGameOver = (winner) => {
    let symbol = winner === "player1" ? "X" : "O";
    let color = winner === "player1" ? r.RED : r.BLUE;
    let result = "won";

    if (winner === "none") {
        symbol = "";
        color = r.GRAY;
        result = "draw";
    }

    r.DrawText(`${symbol} ${result}`, 340, 10, 50, color);
};

function draw(world) {
    const { board, gridsCoords, moves, gridsWon } = world;
    const { color } = board;
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    r.DrawRectangleRec(board, color);
    gr.drawGrids(gridsCoords);
    gm.drawGridWon(gridsCoords, gridsWon[0]);
    gm.drawMoves(gridsCoords, moves);
    gm.drawSeparators(gridsCoords);
    if (world.currentState.gameOver) {
        drawGameOver(world.currentState.winner);
    }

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

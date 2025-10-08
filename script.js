const canvas = document.getElementById('gomoku-board');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');
const newGameBtn = document.getElementById('new-game-btn');

const BOARD_SIZE = 15; // 15x15 棋盤
const PADDING = 20; // 棋盤邊距
const GRID_SIZE = (canvas.width - 2 * PADDING) / (BOARD_SIZE - 1);

let board = []; // 棋盤狀態 (0: 空, 1: 黑, 2: 白)
let currentPlayer; // 1: 黑, 2: 白
let gameOver;

// 繪製棋盤格線
function drawBoard() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#000000";
    ctx.lineWidth = 1;

    for (let i = 0; i < BOARD_SIZE; i++) {
        // 垂直線
        ctx.beginPath();
        ctx.moveTo(PADDING + i * GRID_SIZE, PADDING);
        ctx.lineTo(PADDING + i * GRID_SIZE, canvas.height - PADDING);
        ctx.stroke();

        // 水平線
        ctx.beginPath();
        ctx.moveTo(PADDING, PADDING + i * GRID_SIZE);
        ctx.lineTo(canvas.width - PADDING, PADDING + i * GRID_SIZE);
        ctx.stroke();
    }

    // 繪製星位
    const starPoints = [
        { x: 3, y: 3 }, { x: 11, y: 3 },
        { x: 3, y: 11 }, { x: 11, y: 11 },
        { x: 7, y: 7 } // 天元
    ];
    ctx.fillStyle = "#000";
    starPoints.forEach(p => {
        ctx.beginPath();
        ctx.arc(PADDING + p.x * GRID_SIZE, PADDING + p.y * GRID_SIZE, 4, 0, 2 * Math.PI);
        ctx.fill();
    });
}

// 繪製棋子
function drawPiece(x, y, player) {
    const pieceRadius = GRID_SIZE / 2 * 0.9;
    ctx.beginPath();
    ctx.arc(
        PADDING + x * GRID_SIZE,
        PADDING + y * GRID_SIZE,
        pieceRadius,
        0,
        2 * Math.PI
    );
    ctx.fillStyle = (player === 1) ? '#000' : '#FFF';
    ctx.fill();
    ctx.strokeStyle = (player === 1) ? '#FFF' : '#000';
    ctx.stroke();
}

// 檢查勝利條件
function checkWin(x, y) {
    const player = board[y][x];
    if (player === 0) return false;

    // 檢查四個方向：水平、垂直、主對角線、副對角線
    const directions = [
        { dx: 1, dy: 0 },  // 水平
        { dx: 0, dy: 1 },  // 垂直
        { dx: 1, dy: 1 },  // 主對角線
        { dx: 1, dy: -1 }  // 副對角線
    ];

    for (const { dx, dy } of directions) {
        let count = 1;
        // 檢查一個方向
        for (let i = 1; i < 5; i++) {
            const nx = x + i * dx;
            const ny = y + i * dy;
            if (nx >= 0 && nx < BOARD_SIZE && ny >= 0 && ny < BOARD_SIZE && board[ny][nx] === player) {
                count++;
            } else {
                break;
            }
        }
        // 檢查相反方向
        for (let i = 1; i < 5; i++) {
            const nx = x - i * dx;
            const ny = y - i * dy;
            if (nx >= 0 && nx < BOARD_SIZE && ny >= 0 && ny < BOARD_SIZE && board[ny][nx] === player) {
                count++;
            } else {
                break;
            }
        }

        if (count >= 5) {
            return true;
        }
    }
    return false;
}

// 處理點擊事件
function handleCanvasClick(event) {
    if (gameOver) return;

    const rect = canvas.getBoundingClientRect();
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;

    const x = Math.round((mouseX - PADDING) / GRID_SIZE);
    const y = Math.round((mouseY - PADDING) / GRID_SIZE);

    if (x < 0 || x >= BOARD_SIZE || y < 0 || y >= BOARD_SIZE) return;

    if (board[y][x] === 0) {
        board[y][x] = currentPlayer;
        drawPiece(x, y, currentPlayer);

        if (checkWin(x, y)) {
            gameOver = true;
            statusEl.textContent = `${currentPlayer === 1 ? '黑子' : '白子'}勝利！`;
        } else {
            currentPlayer = (currentPlayer === 1) ? 2 : 1;
            statusEl.textContent = `${currentPlayer === 1 ? '黑子' : '白子'}的回合`;
        }
    }
}

// 初始化新遊戲
function newGame() {
    board = Array(BOARD_SIZE).fill(0).map(() => Array(BOARD_SIZE).fill(0));
    currentPlayer = 1; // 黑子先行
    gameOver = false;
    statusEl.textContent = '黑子先行';
    drawBoard();
}

// 事件監聽
canvas.addEventListener('click', handleCanvasClick);
newGameBtn.addEventListener('click', newGame);

// 啟動遊戲
newGame();

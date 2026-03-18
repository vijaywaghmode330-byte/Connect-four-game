const rows = 6;
const cols = 7;
let board = Array.from({ length: rows }, () => Array(cols).fill(""));
let currentPlayer = "red";

const boardDiv = document.getElementById("board");

// Create board
for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
        let cell = document.createElement("div");
        cell.classList.add("cell");
        cell.dataset.row = r;
        cell.dataset.col = c;
        cell.addEventListener("click", handleClick);
        boardDiv.appendChild(cell);
    }
}

function handleClick(e) {
    let col = parseInt(e.target.dataset.col);

    for (let r = rows - 1; r >= 0; r--) {
        if (board[r][col] === "") {
            board[r][col] = currentPlayer;

            updateUI();

            if (checkWin(r, col)) {
                setTimeout(() => {
                    alert(currentPlayer.toUpperCase() + " WINS! 🎉");
                }, 100);
                return;
            }

            currentPlayer = currentPlayer === "red" ? "yellow" : "red";
            break;
        }
    }
}

function updateUI() {
    document.querySelectorAll(".cell").forEach(cell => {
        let r = cell.dataset.row;
        let c = cell.dataset.col;
        cell.classList.remove("red", "yellow");
        if (board[r][c]) {
            cell.classList.add(board[r][c]);
        }
    });
}

function checkWin(row, col) {
    const player = currentPlayer;

    function countDirection(dr, dc) {
        let count = 0;
        let r = row + dr;
        let c = col + dc;

        while (
            r >= 0 && r < rows &&
            c >= 0 && c < cols &&
            board[r][c] === player
        ) {
            count++;
            r += dr;
            c += dc;
        }

        return count;
    }

    // 4 directions
    const directions = [
        [0, 1], // horizontal
        [1, 0], // vertical
        [1, 1], // diagonal ↘
        [1, -1] // diagonal ↙
    ];

    for (let [dr, dc] of directions) {
        let total =
            1 +
            countDirection(dr, dc) +
            countDirection(-dr, -dc);

        if (total >= 4) return true;
    }

    return false;
}
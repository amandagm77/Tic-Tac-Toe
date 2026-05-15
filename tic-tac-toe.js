function resetGame() {

    const board = new Array(3).fill(null).map(
        () => new Array(3).fill(null)
    );

    let nextMoveSymbol = 'X';

    return [board, nextMoveSymbol];
}

let [board, nextMoveSymbol] = resetGame();

let winner = null;

let winningCells = [];

const container = document.querySelector('.js-container');

const statusText = document.querySelector('.js-status');

container.addEventListener('click', containerAreaClicked);

function containerAreaClicked(event) {

    let dataset = event.target.dataset;

    if (
        typeof dataset.row === 'undefined' ||
        typeof dataset.col === 'undefined'
    ) {
        return;
    }

    if (winner !== null) {
        return;
    }

    const row = Number(dataset.row);

    const col = Number(dataset.col);

    if (board[row][col] === null) {
        board[row][col] = nextMoveSymbol;

        winner = checkWinner();

        if (winner === null) {
            nextMoveSymbol =
                nextMoveSymbol === 'X' ? 'O' : 'X';
            statusText.textContent =
                `Current Turn: ${nextMoveSymbol}`;
        } else {
            statusText.textContent =
                `${winner} Wins!`;
                launchConfetti();
        }

        renderBoard();
    }
}
function checkWinner() {
    for (let row = 0; row < 3; row++) {

        if (
            board[row][0] !== null &&
            board[row][0] === board[row][1] &&
            board[row][1] === board[row][2]
        ) {

            winningCells = [
                [row, 0],
                [row, 1],
                [row, 2]
            ];

            return board[row][0];
        }
    }
    for (let col = 0; col < 3; col++) {

        if (
            board[0][col] !== null &&
            board[0][col] === board[1][col] &&
            board[1][col] === board[2][col]
        ) {

            winningCells = [
                [0, col],
                [1, col],
                [2, col]
            ];

            return board[0][col];
        }
    }
    if (
        board[0][0] !== null &&
        board[0][0] === board[1][1] &&
        board[1][1] === board[2][2]
    ) {

        winningCells = [
            [0, 0],
            [1, 1],
            [2, 2]
        ];

        return board[0][0];
    }
    if (
        board[0][2] !== null &&
        board[0][2] === board[1][1] &&
        board[1][1] === board[2][0]
    ) {

        winningCells = [
            [0, 2],
            [1, 1],
            [2, 0]
        ];

        return board[0][2];
    }
    return null;
}

function launchConfetti() {
    const confettiContainer =
        document.querySelector('.confetti-container');

    const colors = [
        'red',
        'blue',
        'yellow',
        'green',
        'orange',
        'purple',
        'pink'
    ];

    for (let i = 0; i < 150; i++) {
        const confetti =
            document.createElement('div');

        confetti.classList.add('confetti');

        confetti.style.left =
            Math.random() * 100 + 'vw';

        confetti.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        const size =
            Math.random() * 10 + 5;

        confetti.style.width = size + 'px';

        confetti.style.height = size + 'px';

        confetti.style.animationDuration =
            Math.random() * 3 + 2 + 's';

        confetti.style.animationDelay =
            Math.random() * 2 + 's';

        confettiContainer.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}

function renderRow(rowData, rowIndex) {
    let rowHtml = '<tr class="tic-tac-toe-row">';

    for (let i = 0; i < rowData.length; i++) {
        let cell = rowData[i];

        let columnIndex = i;

        const isWinningCell = winningCells.some(
            ([winningRow, winningCol]) =>
                winningRow === rowIndex &&
                winningCol === columnIndex
        );

        const winnerClass =
            isWinningCell ? 'winner' : '';

        rowHtml += `
        <td
            class="tic-tac-toe-cell ${winnerClass}"
            data-row="${rowIndex}"
            data-col="${columnIndex}"
        >
            ${cell ?? ''}
        </td>
        `;
    }
    rowHtml += '</tr>';

    return rowHtml;
}

function renderBoard() {
    let html =
        '<table class="tic-tac-toe-board"><tbody>';

    for (let i = 0; i < board.length; i++) {
        let row = board[i];

        html += renderRow(row, i);
    }
    html += '</tbody></table>';

    container.innerHTML = html;
}

renderBoard();

document.querySelector('.js-new-game')
.addEventListener('click', () => {
    [board, nextMoveSymbol] = resetGame();
    winner = null;
    winningCells = [];
    statusText.textContent =
        'Current Turn: X';
    renderBoard();
});
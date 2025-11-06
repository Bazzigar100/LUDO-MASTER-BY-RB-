const board = document.getElementById('board');
const rollDiceBtn = document.getElementById('rollDice');
const diceDisplay = document.getElementById('dice');
const currentPlayerDisplay = document.getElementById('currentPlayer');

let currentPlayer = 0;
const players = ['red', 'blue', 'green', 'yellow'];
const pieces = {
    red: [{ pos: -1 }, { pos: -1 }, { pos: -1 }, { pos: -1 }],
    blue: [{ pos: -1 }, { pos: -1 }, { pos: -1 }, { pos: -1 }],
    green: [{ pos: -1 }, { pos: -1 }, { pos: -1 }, { pos: -1 }],
    yellow: [{ pos: -1 }, { pos: -1 }, { pos: -1 }, { pos: -1 }]
};
let diceValue = 0;

// Create board
function createBoard() {
    for (let i = 0; i < 15; i++) {
        for (let j = 0; j < 15; j++) {
            const square = document.createElement('div');
            square.classList.add('square');
            if ((i < 6 && j < 6) || (i < 6 && j > 8) || (i > 8 && j < 6) || (i > 8 && j > 8)) {
                square.classList.add('center');
            } else if (i < 7 && j < 7) square.classList.add('red');
            else if (i < 7 && j > 7) square.classList.add('blue');
            else if (i > 7 && j < 7) square.classList.add('green');
            else square.classList.add('yellow');
            board.appendChild(square);
        }
    }
    updatePieces();
}

// Update piece positions on board
function updatePieces() {
    document.querySelectorAll('.piece').forEach(p => p.remove());
    players.forEach(color => {
        pieces[color].forEach((piece, idx) => {
            if (piece.pos >= 0) {
                const square = board.children[piece.pos];
                const pieceEl = document.createElement('div');
                pieceEl.classList.add('piece', `${color}-piece`);
                pieceEl.addEventListener('click', () => movePiece(color, idx));
                square.appendChild(pieceEl);
            }
        });
    });
}

// Roll dice
rollDiceBtn.addEventListener('click', () => {
    diceValue = Math.floor(Math.random() * 6) + 1;
    diceDisplay.textContent = diceValue;
    // Enable moving pieces if possible
});

// Move piece (simplified: just advance on a linear path)
function movePiece(color, idx) {
    if (diceValue > 0 && pieces[color][idx].pos === -1 && diceValue === 6) {
        pieces[color][idx].pos = getStartPos(color);
    } else if (pieces[color][idx].pos >= 0) {
        pieces[color][idx].pos = (pieces[color][idx].pos + diceValue) % 52; // Simplified loop
    }
    diceValue = 0;
    updatePieces();
    nextTurn();
}

function getStartPos(color) {
    const starts = { red: 0, blue: 13, green: 26, yellow: 39 };
    return starts[color];
}

function nextTurn() {
    currentPlayer = (currentPlayer + 1) % 4;
    currentPlayerDisplay.textContent = `${players[currentPlayer].charAt(0).toUpperCase() + players[currentPlayer].slice(1)}'s turn`;
}

createBoard();
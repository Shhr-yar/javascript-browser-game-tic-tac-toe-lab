/*-------------------------------- Constants --------------------------------*/
const winningCombos = [
  [0, 1, 2], // Top row
  [3, 4, 5], // Middle row
  [6, 7, 8], // Bottom row
  [0, 3, 6], // Left column
  [1, 4, 7], // Middle column
  [2, 5, 8], // Right column
  [0, 4, 8], // Diagonal top-left → bottom-right
  [2, 4, 6]  // Diagonal top-right → bottom-left
];

/*---------------------------- Variables (state) ----------------------------*/
let board;      // Array representing board state
let turn;       // Current player: 'X' or 'O'
let winner;     // True if a player has won
let tie;        // True if the game is a tie

/*------------------------ Cached Element References ------------------------*/
const squareEls = document.querySelectorAll('.sqr'); // All squares
const messageEl = document.getElementById('message'); // Status message
const resetBtnEl = document.getElementById('reset');  // Reset button

console.log(squareEls, messageEl, resetBtnEl); // Test cached elements

/*-------------------------------- Functions --------------------------------*/

// Initialize or reset the game
function init() {
  console.log('Game initialized'); // Confirmation check
  board = ['', '', '', '', '', '', '', '', ''];
  turn = 'X';
  winner = false;
  tie = false;
  render();
}

// Render game state to user
function render() {
  updateBoard();
  updateMessage();
}

// Update the board squares
function updateBoard() {
  board.forEach((value, index) => {
    squareEls[index].textContent = value;
  });
}

// Update the message to display current game state
function updateMessage() {
  if (!winner && !tie) {
    messageEl.textContent = `Player ${turn}'s turn`;
  } else if (!winner && tie) {
    messageEl.textContent = "It's a tie!";
  } else {
    messageEl.textContent = `Player ${turn} wins!`;
  }
}

// Handle a player clicking a square
function handleClick(evt) {
  const squareIndex = parseInt(evt.target.id);
  
  // Ignore click if square is taken or game is over
  if (board[squareIndex] !== '' || winner) return;
  
  placePiece(squareIndex);
  checkForWinner();
  checkForTie();
  switchPlayerTurn();
  render();
}

// Place a piece on the board
function placePiece(index) {
  board[index] = turn;
}

// Check if current player has won
function checkForWinner() {
  for (let combo of winningCombos) {
    const [a, b, c] = combo;
    if (board[a] !== '' && board[a] === board[b] && board[a] === board[c]) {
      winner = true;
      return;
    }
  }
  winner = false;
}

// Check if the game is a tie
function checkForTie() {
  if (winner) return; // No tie if someone has won
  tie = board.every(square => square !== '');
}

// Switch player turn
function switchPlayerTurn() {
  if (winner) return;
  turn = turn === 'X' ? 'O' : 'X';
}

/*----------------------------- Event Listeners -----------------------------*/
// Add click listener to all squares
squareEls.forEach(square => square.addEventListener('click', handleClick));

// Add click listener to reset button
resetBtnEl.addEventListener('click', init);

/*----------------------------- Initialize Game -----------------------------*/
init();



const board = document.getElementById('game-board');
const restartBtn = document.getElementById('restart');

let cardsArray = ['A','A','B','B','C','C','D','D','E','E','F','F','G','G','H','H'];
let flippedCards = [];
let matchedCards = [];

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function createBoard() {
  board.innerHTML = '';
  shuffle(cardsArray).forEach(letter => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.dataset.letter = letter;
    card.addEventListener('click', flipCard);
    board.appendChild(card);
  });
}

function flipCard() {
  if (flippedCards.length < 2 && !this.classList.contains('flipped')) {
    this.classList.add('flipped');
    this.textContent = this.dataset.letter;
    flippedCards.push(this);

    if (flippedCards.length === 2) {
      setTimeout(checkMatch, 500);
    }
  }
}

function checkMatch() {
  const [card1, card2] = flippedCards;
  if (card1.dataset.letter === card2.dataset.letter) {
    matchedCards.push(card1, card2);
  } else {
    card1.classList.remove('flipped');
    card2.classList.remove('flipped');
    card1.textContent = '';
    card2.textContent = '';
  }
  flippedCards = [];
  if (matchedCards.length === cardsArray.length) {
    alert('You matched all cards!');
  }
}

restartBtn.addEventListener('click', () => {
  matchedCards = [];
  flippedCards = [];
  createBoard();
});

createBoard();
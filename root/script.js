const menu = document.getElementById('menu');
const game = document.getElementById('game');
const board = document.getElementById('gameBoard');
const levelTitle = document.getElementById('levelTitle');
const newGameBtn = document.getElementById('newGameBtn');
const backToMenuBtn = document.getElementById('backToMenuBtn');

const fruits = [
  '🍎','🍌','🍇','🍉','🍓','🍒','🍑','🍍',
  '🥝','🍋','🍐','🍊','🥭','🍈','🥥','🍅',
  '🌽','🥕','🥦','🥬','🍆','🍔','🍕','🍩','🍪','🧁'
];

let flippedCards = [];
let lockBoard = false;
let currentLevel = 0;
const levels = [2, 4, 6]; // уровни

function startGame(size) {
  currentLevel = levels.indexOf(size);
  menu.classList.add('hidden');
  game.classList.remove('hidden');
  createBoard(size);
  levelTitle.textContent = `Уровень ${currentLevel + 1} (${size}×${size})`;
}

function createBoard(size) {
  board.innerHTML = '';
  board.dataset.size = size;
  board.style.gridTemplateColumns = `repeat(${size}, auto)`;

  const totalCards = size * size;
  let selectedFruits = fruits.slice(0, Math.floor(totalCards / 2));
  let allFruits = [...selectedFruits, ...selectedFruits];

  allFruits.sort(() => Math.random() - 0.5);

  allFruits.forEach(fruit => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.dataset.fruit = fruit;
    card.textContent = '❓';
    card.addEventListener('click', flipCard);
    board.appendChild(card);
  });

  // показать все карточки на 1.2 сек
  const allCards = document.querySelectorAll('.card');
  allCards.forEach(card => {
    card.textContent = card.dataset.fruit;
  });
  setTimeout(() => {
    allCards.forEach(card => (card.textContent = '❓'));
  }, 1200);
}

function flipCard() {
  if (lockBoard || this.textContent !== '❓') return;

  this.textContent = this.dataset.fruit;
  flippedCards.push(this);

  if (flippedCards.length === 2) {
    checkMatch();
  }
}

function checkMatch() {
  const [card1, card2] = flippedCards;

  if (card1.dataset.fruit === card2.dataset.fruit) {
    flippedCards = [];
    checkWin();
  } else {
    lockBoard = true;
    setTimeout(() => {
      card1.textContent = '❓';
      card2.textContent = '❓';
      flippedCards = [];
      lockBoard = false;
    }, 600);
  }
}

function checkWin() {
  const allFlipped = [...document.querySelectorAll('.card')]
    .every(card => card.textContent !== '❓');
  if (allFlipped) {
    setTimeout(() => {
      if (currentLevel < levels.length - 1) {
        alert(`🎉 Уровень ${currentLevel + 1} пройден!`);
        currentLevel++;
        createBoard(levels[currentLevel]);
        levelTitle.textContent = `Уровень ${currentLevel + 1} (${levels[currentLevel]}×${levels[currentLevel]})`;
      } else {
        alert('🏆 Поздравляю! Ты прошёл все уровни!');
        backToMenu();
      }
    }, 400);
  }
}

newGameBtn.addEventListener('click', () => {
  flippedCards = [];
  lockBoard = false;
  createBoard(levels[currentLevel]);
});

backToMenuBtn.addEventListener('click', backToMenu);

function backToMenu() {
  game.classList.add('hidden');
  menu.classList.remove('hidden');
}


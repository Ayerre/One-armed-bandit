const images = [
  'images/muscle.png',
  'images/zhito.png',
  'images/zelenskiy.png',
  'images/swords.png',
  'images/torch.png',
  'images/venok.png',
  'images/money.png'
];

const slots = Array.from(document.querySelectorAll('.slot'));
const spinButton = document.getElementById('spinButton');
const message = document.getElementById('message');
const playerNameDiv = document.getElementById('playerName');
const attemptsDiv = document.getElementById('attempts');

let userName = prompt("Введіть ваше ім'я:");
if (!userName) userName = "Гравець";

playerNameDiv.textContent = userName;

let maxAttempts = 3;
let currentAttempt = 0;

function getRandomImages() {
  let colImages = [];
  for (let i = 0; i < 3; i++) {
    let index;
    do {
      index = Math.floor(Math.random() * images.length);
    } while (colImages.includes(index));
    colImages.push(index);
  }
  return colImages.map(i => images[i]);
}

function animateSlot(slot, finalImg, delay) {
  let count = 0;
  const anim = setInterval(() => {
    const randomImg = images[Math.floor(Math.random() * images.length)];
    slot.innerHTML = `<img src="${randomImg}" alt="slot" style="transform: translateY(${Math.sin(count)*20}px)">`;
    count++;
    if (count > 10 + delay) {
      clearInterval(anim);
      slot.innerHTML = `<img src="${finalImg}" alt="slot">`;
    }
  }, 50);
}

const music = document.getElementById('bgMusic');
  document.getElementById('spinButton').addEventListener('click', () => {
    if (music.paused) music.play();
  });

function spin() {
  if (currentAttempt >= maxAttempts) {
    message.textContent = "Спроби закінчились! Натисніть 'Крутити', щоб почати нову гру.";
    resetGame();
    return;
  }

  currentAttempt++;
  attemptsDiv.textContent = `Спроби: ${currentAttempt} / ${maxAttempts}`;
  message.textContent = `${userName}, спроба №${currentAttempt}`;

  let finalImages = [[], [], []];

 
  for (let col = 0; col < 3; col++) {
    const colImgs = getRandomImages();
    for (let row = 0; row < 3; row++) {
      finalImages[row][col] = colImgs[row];
      animateSlot(slots[row * 3 + col], colImgs[row], row * 3);
    }
  }

  setTimeout(() => {
  
    let won = false;
    for (let row = 0; row < 3; row++) {
      if (finalImages[row][0] === finalImages[row][1] && finalImages[row][1] === finalImages[row][2]) {
        won = true;
        break;
      }
    }
    if (won) {
      message.textContent = `Вітаємо, ${userName}! Ви виграли! Натисніть 'Крутити', щоб почати нову гру.`;
      currentAttempt = maxAttempts;
    } else if (currentAttempt >= maxAttempts) {
      message.textContent = `Гру завершено, ${userName}. Ви програли. Натисніть 'Крутити', щоб почати нову гру.`;
    }
  }, 1500);
}

function resetGame() {
  currentAttempt = 0;
  attemptsDiv.textContent = `Спроби: ${currentAttempt} / ${maxAttempts}`;
  message.textContent = "";
}

spinButton.addEventListener('click', spin);

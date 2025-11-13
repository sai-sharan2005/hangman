const wordDisplay = document.querySelector(".word-display");
const guessesText = document.querySelector(".guesses-text b");
const hintText = document.querySelector(".hint-text b");
const keyboardDiv = document.querySelector(".keyboard");
const hangmanImage = document.querySelector(".hangman-box img");
const gameModal = document.querySelector(".game-modal");
const playAgainBtn = gameModal.querySelector("button");
const categoryScreen = document.querySelector(".category-screen");
const container = document.querySelector(".container");
const timerText = document.querySelector(".timer-text b");

let currentWord, correctLetters, wrongGuessCount, timer, selectedCategory;
const maxGuesses = 6;
const timeLimit = 30; // seconds

const resetGame = () => {
    correctLetters = [];
    wrongGuessCount = 0;
    hangmanImage.src = "images/hangman-0.svg";
    guessesText.innerText = `${wrongGuessCount} / ${maxGuesses}`;
    wordDisplay.innerHTML = currentWord.split("").map(() => `<li class="letter"></li>`).join("");
    keyboardDiv.querySelectorAll("button").forEach(btn => btn.disabled = false);
    gameModal.classList.remove("show");
    resetTimer();
};

const startTimer = () => {
    let timeLeft = timeLimit;
    timerText.innerText = `${timeLeft}s`;
    timer = setInterval(() => {
        timeLeft--;
        timerText.innerText = `${timeLeft}s`;
        if (timeLeft <= 0) {
            clearInterval(timer);
            gameOver(false);
        }
    }, 1000);
};

const resetTimer = () => {
    clearInterval(timer);
    startTimer();
};

const getRandomWord = () => {
    const categoryWords = wordList[selectedCategory];
    const { word, hint } = categoryWords[Math.floor(Math.random() * categoryWords.length)];
    currentWord = word;
    hintText.innerText = hint;
    resetGame();
};

const gameOver = (isVictory) => {
    clearInterval(timer);
    const modalText = isVictory ? `You found the word:` : `The correct word was:`;
    
    // Load the SVG instead of GIF
    gameModal.querySelector("img").src = `images/${isVictory ? 'victory' : 'lost'}.svg`;

    gameModal.querySelector("h4").innerText = isVictory ? 'Congrats!' : 'Game Over!';
    gameModal.querySelector("p").innerHTML = `${modalText} <b>${currentWord}</b>`;
    gameModal.classList.add("show");
};


const initGame = (button, clickedLetter) => {
    if (currentWord.includes(clickedLetter)) {
        [...currentWord].forEach((letter, index) => {
            if (letter === clickedLetter) {
                correctLetters.push(letter);
                const letterEl = wordDisplay.querySelectorAll("li")[index];
                letterEl.innerText = letter;
                letterEl.classList.add("guessed");
            }
        });
    } else {
        wrongGuessCount++;
        hangmanImage.src = `images/hangman-${wrongGuessCount}.svg`;
    }
    button.disabled = true;
    guessesText.innerText = `${wrongGuessCount} / ${maxGuesses}`;

    if (wrongGuessCount === maxGuesses) return gameOver(false);
    if (correctLetters.length === currentWord.length) return gameOver(true);
};

// Create keyboard
for (let i = 97; i <= 122; i++) {
    const button = document.createElement("button");
    button.innerText = String.fromCharCode(i);
    keyboardDiv.appendChild(button);
    button.addEventListener("click", e => initGame(e.target, String.fromCharCode(i)));
}

playAgainBtn.addEventListener("click", getRandomWord);

// Category selection
document.querySelectorAll(".category-buttons button").forEach(btn => {
    btn.addEventListener("click", () => {
        selectedCategory = btn.getAttribute("data-category");
        categoryScreen.style.display = "none";
        container.style.display = "flex";
        getRandomWord();
    });
});

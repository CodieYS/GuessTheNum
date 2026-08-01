// =====================================
// Guess The Number Game (FINAL VERSION)
// =====================================

// 🎧 SOUND FIX (correct paths + preload)
const correctSound = new Audio("sounds/mixkit-correct-answer-reward-952.wav");
const wrongSound = new Audio("sounds/mixkit-wrong-answer-fail-notification-946.wav");
const clickSound = new Audio("sounds/mixkit-camera-shutter-click-1133.wav");
const gameOverSound = new Audio("sounds/mixkit-sad-game-over-trombone-471.wav");

// =====================================

const MAX_ROUNDS = 3;
const MAX_ATTEMPTS = 5;

let currentRound = 1;
let attemptsLeft = MAX_ATTEMPTS;
let score = 0;
let secretNumber = generateNumber();

// =====================================
// DOM Elements
// =====================================

const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");

const round = document.getElementById("round");
const attempts = document.getElementById("attempts");
const scoreText = document.getElementById("score");

const hintMessage = document.getElementById("hintMessage");
const history = document.getElementById("history");
const progress = document.getElementById("progress");

const restartBtn = document.getElementById("restartBtn");
const nextBtn = document.getElementById("nextBtn");

const gameArea = document.getElementById("gameArea");
const resultCard = document.getElementById("resultCard");
const resultTitle = document.getElementById("resultTitle");
const resultMessage = document.getElementById("resultMessage");
const resultBtn = document.getElementById("resultBtn");
const resultIcon = document.getElementById("resultIcon");

// =====================================
// RESULT FUNCTION
// =====================================

function showResult(title, message, icon, color, button) {
    gameArea.classList.add("hide");
    resultCard.classList.add("show");

    resultTitle.innerHTML = title;
    resultMessage.innerHTML = message;
    resultBtn.innerHTML = button;

    resultIcon.className = icon;
    resultIcon.style.color = color;

    // 🎉 WIN GLOW EFFECT
    if (title.includes("Congratulations")) {
        resultCard.classList.add("win");
    } else {
        resultCard.classList.remove("win");
    }
}

// =====================================
// Generate Random Number
// =====================================

function generateNumber() {
    return Math.floor(Math.random() * 100) + 1;
}

// =====================================
// Update Dashboard
// =====================================

function updateDashboard() {
    round.textContent = `${currentRound} / ${MAX_ROUNDS}`;
    attempts.textContent = attemptsLeft;
    scoreText.textContent = score;
    progress.style.width = `${(attemptsLeft / MAX_ATTEMPTS) * 100}%`;
}

// =====================================
// Add Guess History
// =====================================

function addHistory(number) {
    const chip = document.createElement("div");
    chip.className = "guess";
    chip.textContent = number;
    history.appendChild(chip);
}

// =====================================
// Reset Round
// =====================================

function resetRound() {
    attemptsLeft = MAX_ATTEMPTS;
    secretNumber = generateNumber();

    history.innerHTML = "";
    guessInput.value = "";

    guessInput.disabled = false;
    guessBtn.disabled = false;

    hintMessage.innerHTML = "Start Guessing...";

    updateDashboard();

    gameArea.classList.remove("hide");
    resultCard.classList.remove("show");

    guessInput.focus();
}

// =====================================
// Restart Game
// =====================================

function restartGame() {
    currentRound = 1;
    score = 0;
    resetRound();
}

// =====================================
// Hint Logic
// =====================================

function showHint(guess) {
    const diff = Math.abs(secretNumber - guess);

    if (guess === secretNumber) return true;

    if (guess < secretNumber) {
        hintMessage.innerHTML =
            diff <= 3 ? "🔥 Very Close! Go higher"
            : diff <= 10 ? "😊 Close! Increase"
            : diff <= 20 ? "🙂 Getting warmer"
            : "📈 Too Low!";
    } else {
        hintMessage.innerHTML =
            diff <= 3 ? "🔥 Very Close! Go lower"
            : diff <= 10 ? "😊 Close! Decrease"
            : diff <= 20 ? "🙂 Getting warmer"
            : "📉 Too High!";
    }

    return false;
}

// =====================================
// MAIN GAME
// =====================================

function playGame() {
    const guess = Number(guessInput.value);

    if (isNaN(guess) || guess < 1 || guess > 100) {
        hintMessage.innerHTML = "⚠ Enter number 1-100";
        return;
    }

    addHistory(guess);
    attemptsLeft--;
    updateDashboard();

    const isCorrect = showHint(guess);

    // 🎯 CORRECT
    if (isCorrect) {
        correctSound.play();

        score += (attemptsLeft + 1) * 10;
        updateDashboard();

        guessBtn.disabled = true;
        guessInput.disabled = true;

        showResult(
            "🎉 Congratulations!",
            `You guessed the correct number.<br><br>Your Score : <b>${score}</b>`,
            "fa-solid fa-trophy",
            "#FFD700",
            currentRound == MAX_ROUNDS ? "Finish Game" : "Next Round"
        );
        return;
    }

    // ❌ WRONG GUESS
    wrongSound.play();

    // 💥 SHAKE EFFECT
    guessInput.classList.add("shake");
    setTimeout(() => guessInput.classList.remove("shake"), 300);

    // 😔 GAME OVER
    if (attemptsLeft === 0) {
        gameOverSound.play();

        guessBtn.disabled = true;
        guessInput.disabled = true;

        showResult(
            "😔 Game Over",
            `The correct number was <b>${secretNumber}</b>`,
            "fa-solid fa-face-frown",
            "#ef4444",
            currentRound == MAX_ROUNDS ? "Finish Game" : "Next Round"
        );
        return;
    }

    guessInput.value = "";
}

// =====================================
// NEXT ROUND
// =====================================

function nextRound() {
    if (currentRound < MAX_ROUNDS) {
        currentRound++;
        resetRound();
    } else {
        showResult(
            "🏆 Game Completed",
            `Final Score : <b>${score}</b><br><br>Click below to play again.`,
            "fa-solid fa-medal",
            "#FFD700",
            "Play Again"
        );

        resultBtn.onclick = restartGame;
    }
}

// =====================================
// EVENTS
// =====================================

guessBtn.addEventListener("click", () => {
    clickSound.play();
    playGame();
});

guessInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        clickSound.play();
        playGame();
    }
});

restartBtn.addEventListener("click", restartGame);
nextBtn.addEventListener("click", nextRound);

resultBtn.addEventListener("click", () => {
    if (currentRound == MAX_ROUNDS) {
        restartGame();
    } else {
        nextRound();
    }
});

// =====================================
// INITIAL
// =====================================

hintMessage.innerHTML = "🎯 Enter number between 1 and 100";
updateDashboard();
guessInput.focus();
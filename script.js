
// ==========================================
// WHACK OF MOLE - COMPLETE JAVASCRIPT
// ==========================================

// GAME SETTINGS
const TARGET = 5;
const TOTAL_LEVELS = 10;
const LEVEL_TIME = 30;

// GAME VARIABLES
let level = 1;
let totalScore = 0;
let levelScore = 0;
let timeLeft = LEVEL_TIME;
let moleSpeed = 1000;

let gameTimer = null;
let moleTimer = null;
let currentMole = -1;
let gameRunning = false;

// HTML ELEMENTS
const screens = document.querySelectorAll(".screen");
const gameBoard = document.getElementById("gameBoard");

const levelDisplay = document.getElementById("levelDisplay");
const timerDisplay = document.getElementById("timerDisplay");
const scoreDisplay = document.getElementById("scoreDisplay");
const levelScoreDisplay = document.getElementById("levelScoreDisplay");
const progressBar = document.getElementById("progressBar");

// MOLE COLOURS AND ACCESSORIES FOR EACH LEVEL
const levelStyles = [
    { color: "#a66a42", accessory: "" },
    { color: "#8d5938", accessory: "🧢" },
    { color: "#b97845", accessory: "🟠" },
    { color: "#9c70b5", accessory: "👑" },
    { color: "#9b6843", accessory: "🌿" },
    { color: "#9a6b48", accessory: "🕶️" },
    { color: "#b57c70", accessory: "🎀" },
    { color: "#c28a42", accessory: "👑" },
    { color: "#8d6345", accessory: "😎" },
    { color: "#8a70b8", accessory: "🌈" }
];

// ==========================================
// CREATE THE GAME BOARD
// ==========================================

function createBoard() {

    gameBoard.innerHTML = "";

    for (let i = 0; i < 9; i++) {

        const hole = document.createElement("button");

        hole.type = "button";
        hole.className = "hole";
        hole.setAttribute("aria-label", "Mole hole " + (i + 1));

        hole.innerHTML = `
            <div class="mole">
                <div class="mole-accessory"></div>
                <div class="mole-face">🐹</div>
            </div>
        `;

        hole.addEventListener("click", function () {
            hitMole(i);
        });

        gameBoard.appendChild(hole);
    }
}

// ==========================================
// SCREEN MANAGEMENT
// ==========================================

function showScreen(screenId) {

    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");
}

// ==========================================
// STOP GAME TIMERS
// ==========================================

function stopTimers() {

    clearInterval(gameTimer);
    clearInterval(moleTimer);

    gameTimer = null;
    moleTimer = null;

    gameRunning = false;
}

// ==========================================
// REMOVE ALL MOLES
// ==========================================

function clearMoles() {

    document.querySelectorAll(".hole").forEach(hole => {
        hole.classList.remove("active");
    });

    currentMole = -1;
}

// ==========================================
// UPDATE SCORE, LEVEL AND TIMER
// ==========================================

function updateDisplay() {

    levelDisplay.textContent =
        `${level} / ${TOTAL_LEVELS}`;

    timerDisplay.textContent = timeLeft;

    scoreDisplay.textContent = totalScore;

    levelScoreDisplay.textContent =
        `Level hits: ${levelScore} / ${TARGET}`;

    const progress =
        Math.min((levelScore / TARGET) * 100, 100);

    progressBar.style.width = progress + "%";
}

// ==========================================
// START A NEW GAME
// ==========================================

function startNewGame() {

    stopTimers();

    level = 1;
    totalScore = 0;
    levelScore = 0;

    startLevel();

    showScreen("gamePage");
}

// ==========================================
// START EACH LEVEL
// ==========================================

function startLevel() {

    stopTimers();

    levelScore = 0;
    timeLeft = LEVEL_TIME;

    clearMoles();

    updateDisplay();

    applyLevelStyle();

    gameRunning = true;

    showScreen("gamePage");

    // Show the first mole immediately.
    showRandomMole();

    // Normal mole movement according to difficulty.
    moleTimer = setInterval(showRandomMole, moleSpeed);

    // 30-second level timer.
    gameTimer = setInterval(function () {

        if (!gameRunning) return;

        timeLeft--;

        updateDisplay();

        if (timeLeft <= 0) {
            finishLevel();
        }

    }, 1000);
}

// ==========================================
// CHANGE MOLE COLOUR AND ACCESSORY
// ==========================================

function applyLevelStyle() {

    const style = levelStyles[level - 1];

    document.querySelectorAll(".mole").forEach(mole => {

        mole.style.setProperty(
            "--mole-color",
            style.color
        );

        mole.querySelector(".mole-accessory").textContent =
            style.accessory;

    });
}

// ==========================================
// SHOW A RANDOM MOLE
// ==========================================

function showRandomMole() {

    if (!gameRunning) return;

    clearMoles();

    let nextMole;

    do {
        nextMole = Math.floor(Math.random() * 9);
    } while (nextMole === currentMole);

    currentMole = nextMole;

    const holes = document.querySelectorAll(".hole");

    holes[currentMole].classList.add("active");
}

// ==========================================
// HIT MOLE - FAST RESPONSE
// ==========================================

function hitMole(index) {

    if (!gameRunning) return;

    // Only count a click on the currently visible mole.
    if (index !== currentMole) return;

    // Increase score.
    totalScore++;
    levelScore++;

    // Update the score immediately.
    updateDisplay();

    // Remove the hit mole.
    clearMoles();

    // Show another mole immediately.
    showRandomMole();
}

// ==========================================
// FINISH CURRENT LEVEL
// ==========================================

function finishLevel() {

    stopTimers();

    clearMoles();

    if (levelScore >= TARGET) {

        document.getElementById("levelCompleteMessage").textContent =
            `You completed Level ${level}!`;

        document.getElementById("levelCompleteScore").textContent =
            `Your score: ${totalScore}`;

        document.getElementById("nextLevelButton").textContent =
            level === TOTAL_LEVELS ? "FINISH" : "NEXT LEVEL";

        showScreen("levelCompletePage");

    } else {

        document.getElementById("gameOverScore").textContent =
            `Your total score: ${totalScore}`;

        showScreen("gameOverPage");
    }
}

// ==========================================
// NEXT LEVEL / FINISH GAME
// ==========================================

function advanceLevel() {

    if (level >= TOTAL_LEVELS) {

        stopTimers();

        document.getElementById("victoryScore").textContent =
            `Final score: ${totalScore}`;

        showScreen("victoryPage");

        return;
    }

    level++;

    startLevel();
}

// ==========================================
// START GAME BUTTON
// ==========================================

document.getElementById("startButton").addEventListener("click", function () {

    showScreen("difficultyPage");

});

// ==========================================
// DIFFICULTY SELECTION
// ==========================================

document.querySelectorAll(".difficulty-button").forEach(button => {

    button.addEventListener("click", function () {

        moleSpeed = Number(button.dataset.speed);

        startNewGame();

    });

});

// BACK BUTTON
document.getElementById("difficultyBack").addEventListener("click", function () {

    showScreen("startPage");

});

// ==========================================
// NEXT LEVEL BUTTON
// ==========================================

document.getElementById("nextLevelButton").addEventListener("click", function () {

    advanceLevel();

});

// ==========================================
// PLAY AGAIN BUTTONS
// ==========================================

document.getElementById("playAgainButton").addEventListener("click", function () {

    showScreen("difficultyPage");

});

document.getElementById("victoryPlayAgainButton").addEventListener("click", function () {

    showScreen("difficultyPage");

});

// ==========================================
// MAIN MENU BUTTONS
// ==========================================

document.getElementById("gameMenuButton").addEventListener("click", function () {

    stopTimers();
    clearMoles();

    showScreen("startPage");

});

document.getElementById("levelMenuButton").addEventListener("click", function () {

    stopTimers();

    showScreen("startPage");

});

document.getElementById("gameOverMenuButton").addEventListener("click", function () {

    stopTimers();

    showScreen("startPage");

});

document.getElementById("victoryMenuButton").addEventListener("click", function () {

    stopTimers();

    showScreen("startPage");

});

// ==========================================
// KEYBOARD RESTART SHORTCUT
// ==========================================

document.addEventListener("keydown", function (event) {

    if (event.key.toLowerCase() === "r") {

        const resultScreen = document.querySelector(
            "#gameOverPage.active, #victoryPage.active"
        );

        if (resultScreen) {

            stopTimers();

            showScreen("startPage");
        }
    }

});

// ==========================================
// INITIALIZE GAME
// ==========================================

createBoard();

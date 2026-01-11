const timeLimit = 60;
let timeCounter = timeLimit;
let timerIntervalId = '';

let wpm = 0;
let accuracy = 0;
let characters = 0;

const mainContainerEl = document.querySelector('.main-content');

//Most Element variables are commented because the elements are later replaced
//which makes the Element variables useless
// const timerEl = document.getElementById('time-value');

const difficultyEasyBtnEl = document.getElementById('difficulty-easy');
const difficultyMediumBtnEl = document.getElementById('difficulty-medium');
const difficultyHardBtnEl = document.getElementById('difficulty-hard');

// const startTestBtnEl = document.getElementById('start-test');
// const startTestContainerEl = document.querySelector('.start-test-overlay');

// const resetContainerEl = document.querySelector('.reset-container');
// const resetBtnEl = document.getElementById('reset-btn');

const typyingTestScreenElements = `
      <!-- Top Bar: Live Stats and Settings -->
      <div class="stats-bar">
        <!-- Live Statistics (WPM, Accuracy, Time) -->
        <div class="info-container">
          <div class="info-item" id="wpm">
            WPM: <span class="highlight-text" id="wpm-value">0</span>
          </div>
          <div class="info-item" id="accuracy">
            Accuracy: <span class="highlight-text" id="accuracy-value">0%</span>
          </div>
          <div class="info-item" id="time">
            Time: <span class="highlight-text" id="time-value">1:00</span>
          </div>
        </div>

        <!-- Settings Navigation (Difficulty & Mode) -->
        <nav class="controls-nav">
          <div class="control-group">
            <label class="control-label">Difficulty: </label>
            <button class="control-option" id="difficulty-easy">Easy</button>
            <button class="control-option" id="difficulty-medium">
              Medium
            </button>
            <button class="control-option" id="difficulty-hard">Hard</button>
          </div>
          <div class="control-group">
            <label class="control-label">Mode: </label>
            <button class="control-option" id="mode-timed">Timed(60s)</button>
            <button class="control-option" id="mode-passage">Passage</button>
          </div>
        </nav>
      </div>

      <!-- Typing Area Section -->
      <section class="typing-test-section">
        <!-- Start Screen Overlay -->
        <div class="start-test-overlay">
          <button id="start-test" class="start-btn">Start Typing Test</button>
          <p class="start-text">Or click the text and start typing</p>
        </div>

        <!-- Hidden Input & Visual Display -->
        <textarea
          id="typing-area"
          class="typing-input"
          spellcheck="false"
        ></textarea>
        <div id="typing-prototype" class="typing-display">
          The archaeological expedition unearthed artifacts that complicated
          prevailing theories about Bronze Age trade networks. Obsidian from
          Anatolia, lapis lazuli from Afghanistan, and amber from the Baltic—all
          discovered in a single Mycenaean tomb—suggested commercial connections
          far more extensive than previously hypothesized. "We've underestimated
          ancient peoples' navigational capabilities and their appetite for
          luxury goods," the lead researcher observed. "Globalization isn't as
          modern as we assume."
        </div>
      </section>

      <!-- Reset / Restart Controls -->
      <div class="reset-container">
        <button id="reset-btn" class="reset-btn">
          Restart Test <img src="./icons/reset-icon.svg" alt="Reset" />
        </button>
      </div>`;
const testCompletedScreenElements = `
      <div class="green-checkmark-icon">
        <img src="./icons/green-check.svg" alt="Green circular checkmark">
        <div class="green-checkmark-bg1"></div>
        <div class="green-checkmark-bg2"></div>
      </div>
      <div class="test-completed-text-container">
        <h1 class="test-completed-text">Test Complete!</h1>
        <p class="test-completed-subtext">Solid run. Keep pushing to beat your high score.</p>
      </div>
      <div class="test-stats-container">
        <div class="stats-container wpm-container">
          <label for="word per minute label">WPM:</label>
          <p class="word-per-minute-value">0</p>
        </div>
        <div class="stats-container accuracy-container">
          <label for="accurary per minute label">Accurary:</label>
          <p class="accurary-per-minute-value">0%</p>
        </div>
        <div class="stats-container characters-container">
          <label for="correct and wrong characters count label">Characters:</label>
          <p class="correct-and-wrong-value">0/0</p>
        </div>
      </div>
      <div class="try-again-container">
        <button id="try-again-btn">Try Again <img src="./icons/reset-icon.svg" alt="Try Again" /></button>
      </div>
      <img class="icon red-star-icon" src="./icons/red-star.svg" alt="red star icon">
      <img class="icon spark-icon" src="./icons/spark.svg" alt="spark icon">`;

renderTypingTestScreen();

//This function formats time in HH:MM:SS format
function formatTime() {
  if(timeCounter >= 0) {
    let hours = String(Math.floor((timeCounter/60)/60)).padStart(2, "0");
    let minutes = String(Math.floor((timeCounter/60) - (hours * 60))).padStart(2, "0");
    let seconds = String(Math.floor((timeCounter) - ((hours * 60) * 60) - (minutes * 60))).padStart(2, "0");

    if(hours !== '00') {
      return `${hours}:${minutes}:${seconds}`;
    } else {
      return `${minutes}:${seconds}`;
    }
  }
}

//This function adds eventListeners to start-typing-test button and reset-test button
function addEventListeners() {

  document.getElementById('start-test').addEventListener('click', () => {
    //Starts timer internally & updates visuals in 'time-value'
    clearInterval(timerIntervalId);
    timerIntervalId = setInterval(() => {
      timeCounter--;
      document.getElementById('time-value').textContent = formatTime();
      if(timeCounter <= 0) {
        clearInterval(timerIntervalId);
        setTimeout(renderTestCompletedScreen, 1000);
      }
    }, 1000);

    //Hides 'start-test-overlay' & unhides 'reset-container'
    if(document.querySelector('.start-test-overlay').style.display !== 'none') {
      document.querySelector('.start-test-overlay').style.display = 'none';
    }

    if(document.querySelector('.reset-container').style.display !== 'flex') {
      document.querySelector('.reset-container').style.display = 'flex';
    }
  });

  document.getElementById('reset-btn').addEventListener('click', () => {
    //Resets timer visually and internally
    clearInterval(timerIntervalId);
    timeCounter = timeLimit;
    document.getElementById('time-value').textContent = formatTime();

    //Unhides 'start-test-overlay' & hides 'reset-container'
    if(document.querySelector('.start-test-overlay').style.display === 'none') {
      document.querySelector('.start-test-overlay').style.display = 'flex';
    }

    if(document.querySelector('.reset-container').style.display === 'flex') {
      document.querySelector('.reset-container').style.display = 'none';
    }
  });
}

//This function adds eventListener to Try again button in Test Completed screen
function addEventListenersTestComplete() {
  document.getElementById('try-again-btn').addEventListener('click', (event) => {
    renderTypingTestScreen();
  });
}

//This function renders Typing Test Screen
function renderTypingTestScreen() {
  mainContainerEl.innerHTML = typyingTestScreenElements;
  timeCounter = timeLimit;
  document.getElementById('time-value').textContent = formatTime();
  addEventListeners();
}

//This function renders Test Completed Screen
function renderTestCompletedScreen() {
  mainContainerEl.innerHTML = testCompletedScreenElements;
  addEventListenersTestComplete();
}
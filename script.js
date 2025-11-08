const quotes = [
  "JavaScript makes the web alive.",
  "Coding is fun when you understand it.",
  "Practice makes a programmer perfect.",
  "Typing fast helps you think fast.",
  "Debugging is like being a detective."
];

const quoteEl = document.getElementById("quote");
const typedText = document.getElementById("typedText");
const timeEl = document.getElementById("time");
const accuracyEl = document.getElementById("accuracy");
const wpmEl = document.getElementById("wpm");
const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const instruction = document.getElementById("instruction");

let timer;
let startTime;
let currentQuote;
let testInProgress = false;

function resetTest() {
  if (testInProgress) return;
  clearInterval(timer);
  typedText.value = "";
  typedText.disabled = true;
  startBtn.disabled = false;
  restartBtn.disabled = false;
  timeEl.textContent = "0";
  accuracyEl.textContent = "0";
  wpmEl.textContent = "0";
  quoteEl.textContent = "Your sentence will appear here once the test starts!";
  instruction.textContent = "Click 'Start Test' to begin!";
  testInProgress = false;
}

startBtn.addEventListener("click", () => {
  if (testInProgress) return;
  let countdown = 3;
  instruction.textContent = `Starting in ${countdown}...`;
  const countdownInterval = setInterval(() => {
    countdown--;
    instruction.textContent = `Starting in ${countdown}...`;
    if (countdown === 0) {
      clearInterval(countdownInterval);
      startTypingTest();
    }
  }, 1000);
});

function startTypingTest() {
  testInProgress = true;
  startBtn.disabled = true;
  restartBtn.disabled = true;
  currentQuote = quotes[Math.floor(Math.random() * quotes.length)];
  quoteEl.textContent = currentQuote;
  typedText.disabled = false;
  typedText.value = "";
  typedText.focus();
  startTime = new Date();
  timer = setInterval(updateTime, 1000);
  instruction.textContent = "Typing test in progress...";
}

restartBtn.addEventListener("click", () => {
  if (testInProgress) return;
  resetTest();
});

typedText.addEventListener("input", () => {
  const typed = typedText.value;
  let formatted = "";
  for (let i = 0; i < currentQuote.length; i++) {
    if (typed[i] == null) {
      if (i === typed.length) {
        formatted += `<span class="current">${currentQuote[i]}</span>`;
      } else {
        formatted += currentQuote[i];
      }
    } else if (typed[i] === currentQuote[i]) {
      formatted += `<span class="correct">${currentQuote[i]}</span>`;
    } else {
      formatted += `<span class="incorrect">${currentQuote[i]}</span>`;
    }
  }
  quoteEl.innerHTML = formatted;

  if (typed === currentQuote) {
    clearInterval(timer);
    typedText.disabled = true;
    startBtn.disabled = false;
    restartBtn.disabled = false;
    testInProgress = false;
    calculateResults();
    instruction.textContent = "Test completed! Click Start or Restart to try again.";
  }
});

function updateTime() {
  const elapsed = Math.floor((new Date() - startTime) / 1000);
  timeEl.textContent = elapsed;
}

function calculateResults() {
  const elapsed = Math.floor((new Date() - startTime) / 1000);
  const words = currentQuote.split(" ").length;
  const wpm = Math.round((words / elapsed) * 60);
  const correctChars = typedText.value.split("").filter((ch, i) => ch === currentQuote[i]).length;
  const accuracy = Math.round((correctChars / currentQuote.length) * 100);
  accuracyEl.textContent = accuracy;
  wpmEl.textContent = isNaN(wpm) ? 0 : wpm;
  wpmEl.classList.add("updated");
  accuracyEl.classList.add("updated");
  setTimeout(() => {
    wpmEl.classList.remove("updated");
    accuracyEl.classList.remove("updated");
  }, 300);
}

resetTest();

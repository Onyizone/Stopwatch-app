// Get elements
const display = document.getElementById("display");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");

let timer = null;      // Stores the interval
let [hours, minutes, seconds] = [0, 0, 0];
let isRunning = false; // Prevents multiple timers

// Function to update stopwatch display
function updateDisplay() {
  let h = hours < 10 ? "0" + hours : hours;
  let m = minutes < 10 ? "0" + minutes : minutes;
  let s = seconds < 10 ? "0" + seconds : seconds;
  display.innerText = `${h}:${m}:${s}`;
}

// Start button
startBtn.addEventListener("click", () => {
  if (!isRunning) {
    isRunning = true;
    timer = setInterval(() => {
      seconds++;
      if (seconds === 60) {
        seconds = 0;
        minutes++;
        if (minutes === 60) {
          minutes = 0;
          hours++;
        }
      }
      updateDisplay();
    }, 1000);
  }
});

// Stop button
stopBtn.addEventListener("click", () => {
  clearInterval(timer);
  isRunning = false;
});

// Reset button
resetBtn.addEventListener("click", () => {
  clearInterval(timer);
  isRunning = false;
  [hours, minutes, seconds] = [0, 0, 0];
  updateDisplay();
});

// Initialize display
updateDisplay();

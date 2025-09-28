// Grab the elements we’ll interact with from the HTML
const display = document.getElementById("display");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const lapsContainer = document.getElementById("laps");
const themeToggle = document.getElementById("theme-toggle");

// Variables to manage time
let startTime = 0;        // When the stopwatch started
let elapsedTime = 0;      // Total time passed (in ms)
let timerInterval = null; // Stores the setInterval reference
let lapCount = 0;         // Keeps track of lap numbering

// Function to format the time into hours:minutes:seconds:milliseconds
function formatTime(ms) {
  let milliseconds = ms % 1000;
  let seconds = Math.floor(ms / 1000) % 60;
  let minutes = Math.floor(ms / (1000 * 60)) % 60;
  let hours = Math.floor(ms / (1000 * 60 * 60));

  // Pad numbers so they always look neat (e.g. 05 instead of 5)
  hours = String(hours).padStart(2, "0");
  minutes = String(minutes).padStart(2, "0");
  seconds = String(seconds).padStart(2, "0");
  milliseconds = String(milliseconds).padStart(3, "0");

  return `${hours}:${minutes}:${seconds}.${milliseconds}`;
}

// Function to update the stopwatch display in real-time
function updateTime() {
  const currentTime = Date.now();
  elapsedTime = currentTime - startTime;
  display.textContent = formatTime(elapsedTime);
}

// Start button logic
startBtn.addEventListener("click", () => {
  if (!timerInterval) { // Prevent multiple intervals running
    startTime = Date.now() - elapsedTime; // Resume if paused
    timerInterval = setInterval(updateTime, 10); // update every 10ms
  }
});

// Stop button logic
stopBtn.addEventListener("click", () => {
  if (timerInterval) {
    clearInterval(timerInterval); // stop updating
    timerInterval = null;
  }
});

// Reset button logic
resetBtn.addEventListener("click", () => {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  elapsedTime = 0;
  lapCount = 0; // reset lap numbering
  display.textContent = formatTime(0); // reset display
  lapsContainer.innerHTML = ""; // clear laps
});

// Lap button logic (records current time into a list with numbering)
lapBtn.addEventListener("click", () => {
  // Only record lap if stopwatch is running
  if (timerInterval) {
    lapCount++; // increase lap number
    const li = document.createElement("li");
    li.textContent = `Lap ${lapCount}: ${formatTime(elapsedTime)}`;
    lapsContainer.appendChild(li);
  }
});

// Theme toggle button (switch between dark and light)
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  // Change button text depending on the mode
  if (document.body.classList.contains("dark-mode")) {
    themeToggle.textContent = "☀️ Light Mode";
  } else {
    themeToggle.textContent = "🌙 Dark Mode";
  }
});

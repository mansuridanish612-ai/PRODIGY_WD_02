const display = document.getElementById('display');
const startPauseBtn = document.getElementById('startPause');
const resetBtn = document.getElementById('reset');

let startTime = 0;
let elapsedTime = 0;
let currentTime = 0;
let running = false;
let rafId = null;

function formatTime(time) {
    const hours = Math.floor(time / 3600000);
    const minutes = Math.floor((time % 3600000) / 60000);
    const seconds = Math.floor((time % 60000) / 1000);
    const milliseconds = Math.floor((time % 1000) / 10);
    
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
   
}

function updateDisplay() {
    currentTime = elapsedTime + (running ? Date.now() - startTime : 0);
    display.textContent = formatTime(currentTime);
    rafId = requestAnimationFrame(updateDisplay);
}

startPauseBtn.addEventListener('click', () => {
    if (!running) {
        startTime = Date.now() - elapsedTime;
        running = true;
        startPauseBtn.textContent = 'Pause';
        startPauseBtn.style.background = 'linear-gradient(45deg, #ff9800, #f57c00)';
        rafId = requestAnimationFrame(updateDisplay);
    } else {
        elapsedTime = currentTime;
        running = false;
        startPauseBtn.textContent = 'Start';
        startPauseBtn.style.background = 'linear-gradient(45deg, #4CAF50, #45a049)';
        cancelAnimationFrame(rafId);
    }
});

resetBtn.addEventListener('click', () => {
    running = false;
    elapsedTime = 0;
    currentTime = 0;
    display.textContent = '00:00:00';
    startPauseBtn.textContent = 'Start';
    startPauseBtn.style.background = 'linear-gradient(45deg, #4CAF50, #45a049)';
    cancelAnimationFrame(rafId);
});

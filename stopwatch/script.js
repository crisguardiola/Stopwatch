(function () {
  const display = document.getElementById('display');
  const startPauseBtn = document.getElementById('startPause');
  const resetBtn = document.getElementById('reset');
  const lapBtn = document.getElementById('lap');
  const lapsList = document.getElementById('lapsList');

  let running = false;
  let startTime = 0;
  let pausedDuration = 0;
  let laps = [];
  let intervalId = null;

  function getElapsedMs() {
    if (!running) return pausedDuration;
    return pausedDuration + (Date.now() - startTime);
  }

  function formatHMS(totalMs) {
    const totalSeconds = Math.floor(totalMs / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const pad = (n) => String(n).padStart(2, '0');
    return hours + ':' + pad(minutes) + ':' + pad(seconds);
  }

  function updateDisplay() {
    display.textContent = formatHMS(getElapsedMs());
  }

  function startInterval() {
    updateDisplay();
    intervalId = setInterval(updateDisplay, 100);
  }

  function stopInterval() {
    if (intervalId !== null) {
      clearInterval(intervalId);
      intervalId = null;
    }
  }

  function setRunning(isRunning) {
    running = isRunning;
    lapBtn.disabled = !isRunning;
    startPauseBtn.textContent = isRunning ? 'Pause' : 'Start';
    startPauseBtn.setAttribute('aria-label', isRunning ? 'Pause' : 'Start');
  }

  startPauseBtn.addEventListener('click', function () {
    if (running) {
      stopInterval();
      pausedDuration = getElapsedMs();
      setRunning(false);
    } else {
      startTime = Date.now();
      setRunning(true);
      startInterval();
    }
  });

  resetBtn.addEventListener('click', function () {
    stopInterval();
    pausedDuration = 0;
    laps = [];
    setRunning(false);
    updateDisplay();
    lapsList.innerHTML = '';
  });

  lapBtn.addEventListener('click', function () {
    if (!running) return;
    const elapsed = getElapsedMs();
    laps.push(elapsed);
    const li = document.createElement('li');
    li.textContent = 'Lap ' + laps.length + ': ' + formatHMS(elapsed);
    lapsList.appendChild(li);
  });
})();

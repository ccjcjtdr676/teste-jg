// Permissão para notificações
if ("Notification" in window) {
  Notification.requestPermission();
}

(() => {
  const timeEl = document.getElementById('time');
  const modeLabel = document.getElementById('modeLabel');

  const startBtn = document.getElementById('start');
  const pauseBtn = document.getElementById('pause');
  const resetBtn = document.getElementById('reset');

  const focusInput = document.getElementById('focusTime');
  const shortInput = document.getElementById('shortBreak');
  const longInput = document.getElementById('longBreak');

  const cyclesEl = document.getElementById('cycles');

  let timerId = null;
  let mode = "focus"; // focus | short | long
  let remaining = focusInput.value * 60;
  let completed = 0;

  function formatTime(sec) {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  function updateDisplay() {
    timeEl.textContent = formatTime(remaining);
  }

  function applyMode(newMode, autoStart = false) {
    mode = newMode;

    if (mode === "focus") {
      remaining = focusInput.value * 60;
      modeLabel.textContent = "Foco";
    } else if (mode === "short") {
      remaining = shortInput.value * 60;
      modeLabel.textContent = "Pausa Curta";
    } else {
      remaining = longInput.value * 60;
      modeLabel.textContent = "Pausa Longa";
    }

    updateDisplay();
    if (autoStart) start();
  }

  function tick() {
    if (remaining <= 0) {

      // Notificação
      if (Notification.permission === "granted") {
        new Notification(
          mode === "focus" ? "Tempo de Pausa!" : "Volte ao Foco!",
          {
            body: mode === "focus"
              ? "Você concluiu um ciclo! Agora, pausa."
              : "Pausa encerrada! Hora de focar novamente."
          }
        );
      }

      if (mode === "focus") {
        completed++;
        cyclesEl.textContent = `Pomodoros concluídos: ${completed}`;

        if (completed % 4 === 0) {
          applyMode("long", true);
        } else {
          applyMode("short", true);
        }
      } else {
        applyMode("focus", true);
      }

      return;
    }

    remaining--;
    updateDisplay();
  }

  function start() {
    if (timerId) return;
    timerId = setInterval(tick, 1000);
  }

  function pause() {
    clearInterval(timerId);
    timerId = null;
  }

  function reset() {
    pause();
    completed = 0;
    cyclesEl.textContent = `Pomodoros concluídos: 0`;
    applyMode("focus", false);
  }

  // Eventos dos botões
  startBtn.onclick = start;
  pauseBtn.onclick = pause;
  resetBtn.onclick = reset;

  // Atualizar o tempo ao digitar
  [focusInput, shortInput, longInput].forEach(input => {
    input.addEventListener("change", () => {
      if (mode === "focus") remaining = focusInput.value * 60;
      if (mode === "short") remaining = shortInput.value * 60;
      if (mode === "long") remaining = longInput.value * 60;
      updateDisplay();
    });
  });

  applyMode("focus", false);
})();


/* FILE: script.js */
// Lógica do Pomodoro (externa)
// Salve como "script.js" ao lado do index.html

(() => {
  const timeEl = document.getElementById('time');
  const modeLabel = document.getElementById('modeLabel');
  const startBtn = document.getElementById('start');
  const pauseBtn = document.getElementById('pause');
  const resetBtn = document.getElementById('reset');
  const workBtn = document.getElementById('workBtn');
  const shortBtn = document.getElementById('shortBtn');
  const longBtn = document.getElementById('longBtn');
  const workMinInput = document.getElementById('workMin');
  const shortMinInput = document.getElementById('shortMin');
  const longMinInput = document.getElementById('longMin');
  const cyclesEl = document.getElementById('cycles');

  let timerId = null;
  let remaining = 25 * 60; // em segundos
  let mode = 'work'; // 'work' | 'short' | 'long'
  let completed = 0;

  function toMMSS(sec){
    const m = Math.floor(sec/60).toString().padStart(2,'0');
    const s = (sec%60).toString().padStart(2,'0');
    return `${m}:${s}`;
  }

  function applySettings(){
    const w = parseInt(workMinInput.value,10) || 25;
    const s = parseInt(shortMinInput.value,10) || 5;
    const l = parseInt(longMinInput.value,10) || 15;
    if(mode==='work') remaining = w*60;
    if(mode==='short') remaining = s*60;
    if(mode==='long') remaining = l*60;
    timeEl.textContent = toMMSS(remaining);
  }

  function setMode(newMode, startImmediately=false){
    mode = newMode;
    modeLabel.textContent = (mode==='work')? 'Trabalho' : (mode==='short')? 'Pausa Curta' : 'Pausa Longa';
    applySettings();
    if(startImmediately){
      start();
    }
  }

  function tick(){
    if(remaining<=0){
      // terminou o período
      if(mode==='work'){
        completed++;
        cyclesEl.textContent = `Pomodoros concluídos: ${completed}`;
        // após 4 pomodoros, pausa longa
        if(completed % 4 === 0){
          setMode('long', true);
          return;
        } else {
          setMode('short', true);
          return;
        }
      } else {
        // terminou pausa -> voltar para trabalho
        setMode('work', true);
        return;
      }
    }

    remaining--;
    timeEl.textContent = toMMSS(remaining);
  }

  function start(){
    if(timerId) return; // já rodando
    timerId = setInterval(tick, 1000);
  }

  function pause(){
    if(!timerId) return;
    clearInterval(timerId);
    timerId = null;
  }

  function reset(){
    pause();
    completed = 0;
    cyclesEl.textContent = `Pomodoros concluídos: ${completed}`;
    setMode('work', false);
  }

  // Eventos
  startBtn.addEventListener('click', start);
  pauseBtn.addEventListener('click', pause);
  resetBtn.addEventListener('click', reset);
  workBtn.addEventListener('click', () => setMode('work', false));
  shortBtn.addEventListener('click', () => setMode('short', false));
  longBtn.addEventListener('click', () => setMode('long', false));

  // quando o usuário muda os minutos, atualiza o mostrador (mas não reinicia o contador se estiver rodando)
  [workMinInput, shortMinInput, longMinInput].forEach(inp => {
    inp.addEventListener('change', () => {
      const wasRunning = !!timerId;
      pause();
      applySettings();
      if(wasRunning) start();
    });
  });

  // inicialização
  setMode('work', false);
})();

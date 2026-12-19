// The homepage decoration is independent of navigation and page content.
(() => {
  const sky = document.querySelector('.particles');
  if (!sky) return;
  for (let n = 0; n < 62; n++) {
    const mote = document.createElement('i');
    const fly = n > 42;
    if (fly) mote.className = 'firefly';
    const x = fly ? 54 + Math.random()*45 : Math.random()*100;
    const y = fly ? 48 + Math.random()*43 : Math.random()*43;
    mote.style.cssText = `left:${x}%;top:${y}%;--size:${1 + Math.floor(Math.random() * (fly ? 3 : 2))}px;
      --rate:${2 + Math.random()*4}s;--delay:-${Math.random()*6}s`;
    sky.append(mote);
  }

  // A quiet, optional ambient loop. No audio loads or plays before a click.
  const button = document.getElementById('sound');
  const Context = window.AudioContext || window.webkitAudioContext;
  if (!button) return;
  if (!Context) { button.remove(); return; }
  let audio, timer, step = 0;
  const notes = [62,69,73,76,78,76,69,73,59,66,69,73,76,73,66,69,
                 55,62,69,71,74,71,69,62,57,64,69,73,76,71,69,64];
  function chime() {
    const t = audio.currentTime;
    const gain = audio.createGain();
    const tone = audio.createOscillator();
    tone.frequency.value = 440 * 2 ** ((notes[step] - 69) / 12);
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(.048, t + .25);
    gain.gain.exponentialRampToValueAtTime(.0001, t + 4.5);
    tone.connect(gain).connect(audio.destination);
    tone.start(t);
    tone.stop(t + 4.55);
    step = (step + 1) % notes.length;
  }
  function stop() {
    clearInterval(timer);
    audio?.close();
    audio = null;
    button.setAttribute('aria-pressed','false');
    button.lastElementChild.textContent = 'Sound off';
  }
  button.onclick = () => {
    if (audio) return stop();
    audio = new Context();
    audio.resume().catch(stop);
    chime();
    timer = setInterval(chime, 780);
    button.setAttribute('aria-pressed','true');
    button.lastElementChild.textContent = 'Sound on';
  };
  document.addEventListener('visibilitychange', () => { if (document.hidden && audio) stop(); });
})();

(function () {
  let ctx = null;
  let masterGain = null;
  let oscA = null, oscB = null, noiseNode = null;
  let isPlaying = false;
  let userExplicitlyMuted = false;  

  function start() {
   
    ctx = new (window.AudioContext || window.webkitAudioContext)();

    masterGain = ctx.createGain();
    masterGain.gain.value = 0.0;        // start silent, fade in
    masterGain.connect(ctx.destination);

    
    oscA = ctx.createOscillator();
    oscA.type = 'sine';
    oscA.frequency.value = 110;    
    oscA.detune.value = -3;              
    const gainA = ctx.createGain();
    gainA.gain.value = 0.45;
    oscA.connect(gainA).connect(masterGain);

    oscB = ctx.createOscillator();
    oscB.type = 'sine';
    oscB.frequency.value = 165;      
    oscB.detune.value = 4;              
    const gainB = ctx.createGain();
    gainB.gain.value = 0.25;
    oscB.connect(gainB).connect(masterGain);


    const bufSize = ctx.sampleRate * 2;          // 2 seconds
    const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.6;
    }
    noiseNode = ctx.createBufferSource();
    noiseNode.buffer = buf;
    noiseNode.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 400;        // very dark
    filter.Q.value = 0.7;

    const noiseGain = ctx.createGain();
    noiseGain.gain.value = 0.08;
    noiseNode.connect(filter).connect(noiseGain).connect(masterGain);

    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.08;          // one cycle every ~12 sec
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.015;
    lfo.connect(lfoGain).connect(masterGain.gain);

    /* Start everything. */
    oscA.start();
    oscB.start();
    noiseNode.start();
    lfo.start();

    /* Fade in over 1.5 seconds so it doesn't pop. */
    masterGain.gain.linearRampToValueAtTime(0.10, ctx.currentTime + 1.5);
    isPlaying = true;
  }

  function stop() {
    if (!ctx) return;
    /* Fade out then disconnect everything. */
    masterGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6);
    setTimeout(() => {
      try {
        oscA.stop(); oscB.stop(); noiseNode.stop();
        ctx.close();
      } catch (e) { /* already stopped */ }
      ctx = null; oscA = null; oscB = null; noiseNode = null;
      masterGain = null;
    }, 700);
    isPlaying = false;
  }

  function toggle() {
    if (isPlaying) {
      stop();
      userExplicitlyMuted = true;
    } else {
      start();
      userExplicitlyMuted = false;
    }
    syncIcon();
  }

  function syncIcon() {
    const btn = document.getElementById('audioToggle');
    if (!btn) return;
    btn.textContent = isPlaying ? '🔊' : '🔇';
    btn.setAttribute('aria-label', isPlaying ? 'Mute ambient audio' : 'Play ambient audio');
    btn.classList.toggle('audio-on', isPlaying);
  }

  function bind() {
    const btn = document.getElementById('audioToggle');
    if (!btn) return;
    btn.addEventListener('click', toggle);
    syncIcon();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bind);
  } else {
    bind();
  }
  /* One-shot spray sound for the Close Up.*/

  window.playSpray = function () {
    if (userExplicitlyMuted) return;

    if (!ctx) return;

    const sprayCtx = new (window.AudioContext || window.webkitAudioContext)();
    const now = sprayCtx.currentTime;
    const dur = 0.3;

    /* White noise */
    const bufSize = sprayCtx.sampleRate * dur;
    const buf = sprayCtx.createBuffer(1, bufSize, sprayCtx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = sprayCtx.createBufferSource();
    noise.buffer = buf;

 
    const filter = sprayCtx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(6000, now);
    filter.frequency.exponentialRampToValueAtTime(1500, now + dur);
    filter.Q.value = 1.2;

    const gain = sprayCtx.createGain();
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.06, now + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    noise.connect(filter).connect(gain).connect(sprayCtx.destination);
    noise.start(now);
    noise.stop(now + dur);

    setTimeout(() => { try { sprayCtx.close(); } catch(e) {} }, (dur + 0.05) * 1000);
  };
})();
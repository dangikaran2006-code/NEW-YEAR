/**
 * Original Instrumental Background Track for Neha Didi's 2027 Surprise
 * Mood: Cheerful, cute, playful, warm, emotional sibling bonding (no vocals/lyrics).
 *
 * 10-Bar Smooth Loop Structure (16 steps per bar = 160 steps, ~155ms/step):
 * - Bars 1–2 (steps 0–31):   Soft piano + magical bells intro
 * - Bars 3–4 (steps 32–63):  Gradually adds upbeat acoustic guitar strums
 * - Bars 5–8 (steps 64–127): Full joyful groove (piano + bells + acoustic guitar + light percussion)
 * - Bars 9–10 (steps 128–159): Sweet emotional piano ending that resolves smoothly to Bar 1
 */
(function () {
  const musicBtn = document.getElementById('music-toggle-btn');
  const musicStatus = document.getElementById('music-status-text');
  const lockMusicBtn = document.getElementById('lock-music-btn');
  const lockMusicText = document.getElementById('lock-music-text');
  const volSlider = document.getElementById('music-volume');
  const lockVolSlider = document.getElementById('lock-music-volume');
  const sfxBtn = document.getElementById('sfx-toggle-btn');

  let ctx = null;
  let masterGain = null;
  let noiseBuffer = null;
  let sfxEnabled = true;
  let musicPlaying = false;
  let musicTimer = null;
  let musicVolume = 0.65;
  let step = 0;

  // Warm G Major -> D -> Em -> C sibling-bonding progression
  const chords = [
    [196.0, 246.94, 293.66, 392.0], // G
    [146.83, 220.0, 293.66, 369.99], // D
    [164.81, 246.94, 329.63, 392.0], // Em
    [130.81, 196.0, 261.63, 329.63]  // C
  ];

  // Original playful & warm piano melody (16 steps per bar)
  const barA = [392.0, 0, 493.88, 0, 587.33, 0, 493.88, 440.0, 392.0, 0, 440.0, 493.88, 0, 587.33, 0, 0];
  const barB = [587.33, 0, 659.25, 0, 739.99, 0, 659.25, 587.33, 523.25, 0, 493.88, 440.0, 0, 392.0, 0, 0];
  const barEnding = [493.88, 0, 440.0, 0, 392.0, 0, 329.63, 0, 293.66, 0, 0, 0, 392.0, 0, 0, 0];

  // Magical bell sparkles
  const bellSparkles = {
    0: 1567.98, // G6
    6: 1174.66, // D6
    12: 1318.51 // E6
  };

  function ensureContext() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!ctx) {
      ctx = new AC();
      masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(musicVolume, ctx.currentTime);
      masterGain.connect(ctx.destination);

      const len = Math.floor(ctx.sampleRate * 0.2);
      noiseBuffer = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function playSoftPiano(freq, duration = 0.75, vol = 0.085) {
    const c = ensureContext();
    if (!c || !masterGain) return;
    const now = c.currentTime;
    const osc = c.createOscillator();
    const harmonic = c.createOscillator();
    const filter = c.createBiquadFilter();
    const gain = c.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    harmonic.type = 'sine';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2100, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0005, now + duration);

    const hGain = c.createGain();
    hGain.gain.setValueAtTime(vol * 0.25, now);
    hGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.45);

    osc.connect(filter);
    harmonic.connect(hGain);
    hGain.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + duration + 0.05);
    harmonic.stop(now + duration * 0.5);
  }

  function playMagicalBell(freq, vol = 0.028) {
    const c = ensureContext();
    if (!c || !masterGain) return;
    const now = c.currentTime;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0004, now + 1.15);
    osc.connect(g);
    g.connect(masterGain);
    osc.start(now);
    osc.stop(now + 1.2);
  }

  function playAcousticGuitar(notes, vol = 0.04) {
    const c = ensureContext();
    if (!c || !masterGain) return;
    const base = c.currentTime;
    notes.forEach((f, idx) => {
      const now = base + idx * 0.022;
      const osc = c.createOscillator();
      const filter = c.createBiquadFilter();
      const g = c.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1750, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(vol, now + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0004, now + 0.42);
      osc.connect(filter);
      filter.connect(g);
      g.connect(masterGain);
      osc.start(now);
      osc.stop(now + 0.45);
    });
  }

  function playLightKick() {
    const c = ensureContext();
    if (!c || !masterGain) return;
    const now = c.currentTime;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(115, now);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.09);
    g.gain.setValueAtTime(0.14, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    osc.connect(g);
    g.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.13);
  }

  function playLightShaker() {
    const c = ensureContext();
    if (!c || !masterGain || !noiseBuffer) return;
    const now = c.currentTime;
    const src = c.createBufferSource();
    src.buffer = noiseBuffer;
    const filter = c.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(5500, now);
    const g = c.createGain();
    g.gain.setValueAtTime(0.035, now);
    g.gain.exponentialRampToValueAtTime(0.0005, now + 0.045);
    src.connect(filter);
    filter.connect(g);
    g.connect(masterGain);
    src.start(now);
    src.stop(now + 0.05);
  }

  function tone(freq, dur, vol = 0.08, type = 'sine', delay = 0) {
    const c = ensureContext();
    if (!c || !masterGain) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(vol, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g);
    g.connect(masterGain);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  const SFX = {
    click() { if (sfxEnabled) tone(680, 0.08, 0.07, 'triangle'); },
    select() {
      if (!sfxEnabled) return;
      tone(523.25, 0.1, 0.08, 'triangle', 0);
      tone(783.99, 0.14, 0.08, 'triangle', 0.06);
    },
    correct() {
      if (!sfxEnabled) return;
      tone(587.33, 0.12, 0.09, 'sine', 0);
      tone(880.0, 0.22, 0.09, 'sine', 0.08);
    },
    wrong() {
      if (!sfxEnabled) return;
      tone(280, 0.15, 0.08, 'sawtooth', 0);
      tone(210, 0.2, 0.07, 'sawtooth', 0.1);
    },
    win() {
      if (!sfxEnabled) return;
      tone(523.25, 0.14, 0.09, 'triangle', 0);
      tone(659.25, 0.14, 0.09, 'triangle', 0.09);
      tone(783.99, 0.14, 0.09, 'triangle', 0.18);
      tone(1046.5, 0.32, 0.1, 'triangle', 0.27);
    },
    pop() {
      if (!sfxEnabled) return;
      tone(420, 0.07, 0.08, 'sine', 0);
      tone(920, 0.12, 0.08, 'sine', 0.04);
    },
    tick(urgency = 1) {
      if (!sfxEnabled) return;
      const freq = 520 + urgency * 45;
      tone(freq, 0.06, 0.09, 'square', 0);
      tone(freq * 1.5, 0.04, 0.05, 'triangle', 0.03);
    },
    fanfare() {
      if (!sfxEnabled) return;
      tone(523.25, 0.25, 0.1, 'triangle', 0);
      tone(659.25, 0.25, 0.1, 'triangle', 0.12);
      tone(783.99, 0.25, 0.1, 'triangle', 0.24);
      tone(1046.5, 0.65, 0.12, 'triangle', 0.36);
      tone(261.63, 0.85, 0.08, 'sine', 0.36);
    }
  };

  function tickMusic() {
    if (!musicPlaying) return;
    const loopPos = step % 160; // 10 bars x 16 steps
    const barIdx = Math.floor(loopPos / 16); // 0..9
    const barStep = loopPos % 16;
    const chord = chords[barIdx % chords.length];

    // 1. Soft Piano (active throughout; sweet emotional ending on Bars 9–10)
    if (barIdx >= 8) {
      const endNote = barEnding[barStep];
      if (endNote > 0) playSoftPiano(endNote, 1.15, 0.075);
      if (barStep === 0) playSoftPiano(chord[0], 1.4, 0.045);
    } else {
      const mel = barIdx % 2 === 0 ? barA[barStep] : barB[barStep];
      if (mel > 0) playSoftPiano(mel, 0.7, 0.08);
      if (barStep === 0) playSoftPiano(chord[0], 1.0, 0.04);
    }

    // 2. Magical Bells (Intro Bars 1–2, Full Section Bars 5–8, and final resolve)
    if ((barIdx < 2 || (barIdx >= 4 && barIdx < 8)) && bellSparkles[barStep]) {
      playMagicalBell(bellSparkles[barStep], 0.026);
    }
    if (barIdx === 9 && barStep === 12) {
      playMagicalBell(1567.98, 0.022);
    }

    // 3. Upbeat Acoustic Guitar (Gradually enters in Bars 3–4, full in Bars 5–8)
    if (barIdx >= 2 && barIdx < 8) {
      const isBuildUp = barIdx < 4;
      if (barStep === 0 || barStep === 6 || barStep === 10 || (!isBuildUp && barStep === 14)) {
        playAcousticGuitar(chord, isBuildUp ? 0.028 : 0.042);
      }
    }

    // 4. Light Percussion (Joyful Full Section Bars 5–8)
    if (barIdx >= 4 && barIdx < 8) {
      if (barStep === 0 || barStep === 8) playLightKick();
      if (barStep % 2 === 1) playLightShaker();
    }

    step += 1;
  }

  function updateMusicUI() {
    if (musicBtn) {
      musicBtn.classList.toggle('is-playing', musicPlaying);
      musicBtn.setAttribute('aria-pressed', String(musicPlaying));
    }
    if (musicStatus) musicStatus.textContent = musicPlaying ? 'Pause Music' : 'Play Music';
    if (lockMusicBtn) {
      lockMusicBtn.classList.toggle('is-playing', musicPlaying);
      lockMusicBtn.setAttribute('aria-pressed', String(musicPlaying));
    }
    if (lockMusicText) lockMusicText.textContent = musicPlaying ? 'Pause Music' : 'Play Music';
  }

  function toggleMusic() {
    ensureContext();
    if (musicPlaying) {
      musicPlaying = false;
      clearInterval(musicTimer);
      musicTimer = null;
    } else {
      musicPlaying = true;
      tickMusic();
      musicTimer = window.setInterval(tickMusic, 155);
    }
    updateMusicUI();
  }

  function setVolume(val) {
    musicVolume = Math.max(0, Math.min(1, Number(val)));
    if (masterGain && ctx) {
      masterGain.gain.setTargetAtTime(musicVolume, ctx.currentTime, 0.03);
    }
    if (volSlider) volSlider.value = String(musicVolume);
    if (lockVolSlider) lockVolSlider.value = String(musicVolume);
  }

  if (musicBtn) musicBtn.addEventListener('click', toggleMusic);
  if (lockMusicBtn) lockMusicBtn.addEventListener('click', toggleMusic);
  if (volSlider) volSlider.addEventListener('input', (e) => setVolume(e.target.value));
  if (lockVolSlider) lockVolSlider.addEventListener('input', (e) => setVolume(e.target.value));

  if (sfxBtn) {
    sfxBtn.addEventListener('click', () => {
      sfxEnabled = !sfxEnabled;
      sfxBtn.classList.toggle('active', sfxEnabled);
      sfxBtn.setAttribute('aria-pressed', String(sfxEnabled));
      sfxBtn.textContent = sfxEnabled ? '🔊 SFX' : '🔇 Muted';
      if (sfxEnabled) SFX.click();
    });
  }

  window.GameAudio = {
    SFX,
    isMusicPlaying: () => musicPlaying,
    setMode() {}
  };
})();

// ============================================================
//  Cute sound effects + calm background music, all generated
//  in code with Web Audio (no audio files, nothing copyrighted).
// ============================================================
const Sound = (() => {
  let ctx = null, sfxG, musG, nbuf;
  const vol = { music: .5, sfx: .7 };

  function init() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    sfxG = ctx.createGain(); sfxG.gain.value = vol.sfx; sfxG.connect(ctx.destination);
    musG = ctx.createGain(); musG.gain.value = vol.music * .55;
    // soft echo "room" for the music
    const delay = ctx.createDelay(1), fb = ctx.createGain(), lp = ctx.createBiquadFilter(), wet = ctx.createGain();
    delay.delayTime.value = .33; fb.gain.value = .3; lp.type = 'lowpass'; lp.frequency.value = 1800; wet.gain.value = .5;
    musG.connect(ctx.destination); musG.connect(delay); delay.connect(lp); lp.connect(fb); fb.connect(delay); lp.connect(wet); wet.connect(ctx.destination);
    nbuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = nbuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const now = () => ctx.currentTime + .005;

  function tone(f, t0, dur, o = {}) {
    if (!ctx) return;
    const osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = o.type || 'sine';
    osc.frequency.setValueAtTime(f, t0);
    if (o.glide) osc.frequency.exponentialRampToValueAtTime(o.glide, t0 + dur * (o.glideAt || 1));
    g.gain.setValueAtTime(.0001, t0);
    g.gain.exponentialRampToValueAtTime(o.g || .2, t0 + (o.attack || .006));
    g.gain.exponentialRampToValueAtTime(.0001, t0 + dur);
    osc.connect(g); g.connect(o.dest || sfxG);
    osc.start(t0); osc.stop(t0 + dur + .05);
  }
  function noise(t0, dur, o = {}) {
    if (!ctx) return;
    const s = ctx.createBufferSource(); s.buffer = nbuf;
    const fl = ctx.createBiquadFilter(); fl.type = o.type || 'bandpass'; fl.Q.value = o.q || 1;
    fl.frequency.setValueAtTime(o.f || 1200, t0);
    if (o.glide) fl.frequency.exponentialRampToValueAtTime(o.glide, t0 + dur);
    const g = ctx.createGain(); g.gain.setValueAtTime(o.g || .15, t0); g.gain.exponentialRampToValueAtTime(.0001, t0 + dur);
    s.connect(fl); fl.connect(g); g.connect(sfxG); s.start(t0); s.stop(t0 + dur + .02);
  }

  const fx = {
    pop() { const t = now(); tone(520, t, .12, { glide: 980, g: .22 }); },
    bloop() { const t = now(); tone(360, t, .16, { glide: 700, g: .2 }); },
    tab() { const t = now(); tone(880, t, .08, { glide: 1200, g: .12 }); },
    chime() { const t = now(); [1046, 1318, 1568].forEach((f, i) => tone(f, t + i * .07, .55, { g: .12, type: 'triangle' })); },
    sparkle() { const t = now(); [1568, 2093, 2637, 3136].forEach((f, i) => tone(f, t + i * .05, .4, { g: .06 })); },
    kaching() { const t = now(); tone(1318, t, .1, { type: 'square', g: .05 }); tone(1760, t + .08, .45, { type: 'square', g: .05 }); [2093, 2637].forEach((f, i) => tone(f, t + .15 + i * .05, .35, { g: .05 })); },
    swish() { noise(now(), .25, { f: 700, glide: 3200, g: .12 }); },
    paper() { const t = now(); noise(t, .12, { f: 3500, g: .08, type: 'highpass' }); noise(t + .1, .14, { f: 2500, g: .07, type: 'highpass' }); },
    rip() { noise(now(), .32, { f: 1800, glide: 400, g: .22, q: .7 }); },
    ding() { const t = now(); tone(1318, t, .7, { type: 'triangle', g: .2 }); tone(1046, t + .34, 1, { type: 'triangle', g: .2 }); },
    meow(p = 1) { const t = now(); tone(560 * p, t, .14, { type: 'triangle', glide: 880 * p, g: .14 }); tone(880 * p, t + .13, .3, { type: 'triangle', glide: 480 * p, g: .14 }); },
    mrrow() { const t = now(); tone(420, t, .2, { type: 'triangle', glide: 700, g: .15 }); tone(700, t + .18, .45, { type: 'triangle', glide: 360, g: .15 }); },
    squeak() { const t = now(); tone(1400, t, .1, { glide: 2100, g: .1 }); },
    boof() { const t = now(); tone(190, t, .22, { glide: 110, g: .4 }); noise(t, .1, { f: 500, g: .12 }); },
    purr() { const t = now(); for (let i = 0; i < 8; i++) noise(t + i * .07, .06, { f: 140, type: 'lowpass', g: .3 }); },
    sigh() { noise(now(), .7, { f: 700, glide: 300, g: .1 }); },
    splash() { const t = now(); noise(t, .5, { f: 1400, glide: 300, g: .25, q: .5 }); tone(700, t, .2, { glide: 300, g: .05 }); },
    crash() { const t = now(); noise(t, .45, { f: 2600, glide: 500, g: .3 }); tone(240, t, .3, { type: 'square', g: .04, glide: 90 }); },
    whoosh() { noise(now(), .18, { f: 900, glide: 1600, g: .1, q: .6 }); },
    fanfare() { const t = now(); [784, 988, 1175, 1568].forEach((f, i) => tone(f, t + i * .09, .4, { type: 'triangle', g: .12 })); },
    error() { const t = now(); tone(400, t, .12, { glide: 300, g: .12 }); tone(300, t + .12, .16, { glide: 220, g: .12 }); },
  };

  // ---------- music ----------
  const m2f = m => 440 * Math.pow(2, (m - 69) / 12);
  const TRACKS = {
    petal: { name: 'Petal Breeze', bpm: 72, chords: [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 64]] },
    garden: { name: 'Garden Morning', bpm: 84, chords: [[53, 57, 60, 64], [50, 53, 57, 60], [46, 50, 53, 57], [48, 52, 55, 57]] },
    moon: { name: 'Moonlit Nap', bpm: 58, chords: [[57, 60, 64, 67], [53, 57, 60, 64], [48, 52, 55, 59], [52, 55, 59, 62]] },
    cafe: { name: 'Milk Tea Café', bpm: 78, chords: [[62, 65, 69, 72], [55, 59, 62, 65], [60, 64, 67, 71], [57, 60, 64, 67]] },
  };
  let cur = 'petal', want = 'petal', playing = false, nextT = 0, step = 0, timer = null, seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  function playStep(st, t) {
    const tr = TRACKS[cur], bar = Math.floor(st / 8) % 4, ch = tr.chords[bar], beat = st % 8;
    const spb = 60 / tr.bpm;
    if (beat === 0) {
      ch.forEach(n => tone(m2f(n), t, spb * 4.6, { type: 'triangle', g: .022, attack: .7, dest: musG }));
      tone(m2f(ch[0] - 12), t, spb * 3.5, { g: .06, attack: .05, dest: musG });
    }
    if (beat === 4) tone(m2f(ch[0] - 12 + 7), t, spb * 2, { g: .035, attack: .05, dest: musG });
    if (beat === 0 || beat === 3 || beat === 6 || rnd() < .38) {
      const n = ch[Math.floor(rnd() * ch.length)] + (rnd() < .6 ? 12 : 24);
      tone(m2f(n), t, 1.4, { g: .05, attack: .004, dest: musG });
      tone(m2f(n) * 2, t, .6, { g: .012, attack: .004, dest: musG });
    }
  }
  function sched() {
    if (!ctx || !playing) return;
    while (nextT < ctx.currentTime + .6) {
      if (step % 32 === 0 && want !== cur) cur = want;
      playStep(step, nextT);
      nextT += 60 / TRACKS[cur].bpm / 2; step++;
    }
  }
  function startMusic() {
    if (!ctx || playing) return;
    playing = true; nextT = ctx.currentTime + .1; step = 0; cur = want;
    timer = setInterval(sched, 180);
  }
  function stopMusic() { playing = false; clearInterval(timer); }

  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    if (document.hidden) ctx.suspend(); else ctx.resume();
  });

  return {
    init, fx: new Proxy(fx, { get: (o, k) => (...a) => { try { if (ctx && vol.sfx > 0) o[k](...a); } catch (e) { } } }),
    startMusic, stopMusic, TRACKS,
    setTrack(t) { if (TRACKS[t]) want = t; },
    get track() { return want; },
    setVol(kind, v) { vol[kind] = v; if (!ctx) return; if (kind === 'sfx') sfxG.gain.value = v; else musG.gain.value = v * .55; },
  };
})();

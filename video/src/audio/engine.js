// Original music and sound effects, synthesised offline with WebAudio. No samples, no licensed audio.
// renderTrack(meta) -> { pcm: base64 of 16-bit stereo, sampleRate }
const SR = 44100;

function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
const CHORDS = { maj7: [0, 4, 7, 11], maj: [0, 4, 7, 12], min7: [0, 3, 7, 10], min9: [0, 3, 7, 14], dom: [0, 4, 7, 10], add9: [0, 4, 7, 14], sus: [0, 5, 7, 10] };

export async function renderTrack(meta) {
  const dur = meta.total, len = Math.ceil((dur + 0.6) * SR);
  const ctx = new OfflineAudioContext(2, len, SR);
  const R = rng(meta.music.seed ?? 1);
  const { style = "west", bpm = 108, root = 0, prog, swing = 0 } = meta.music;
  const beat = 60 / bpm, s16 = beat / 4, bar = beat * 4;
  const afro = style === "afro";

  // ---- buses: music, sfx, reverb, master ----
  const master = ctx.createGain(); master.gain.value = 0.9;
  const clip = ctx.createWaveShaper(); const curve = new Float32Array(2048); for (let i = 0; i < 2048; i++) { const x = (i / 1024) - 1; curve[i] = Math.tanh(x * 1.4) / Math.tanh(1.4); } clip.curve = curve;
  const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 3; comp.attack.value = 0.01; comp.release.value = 0.18;
  master.connect(comp); comp.connect(clip); clip.connect(ctx.destination);
  const musicBus = ctx.createGain(); musicBus.gain.value = 0.62; musicBus.connect(master);
  const sfxBus = ctx.createGain(); sfxBus.gain.value = 0.7; sfxBus.connect(master);
  const padBus = ctx.createGain(); padBus.connect(musicBus);       // ducked by the kick
  const bassBus = ctx.createGain(); bassBus.connect(musicBus);
  // reverb with a synthetic impulse
  const impLen = Math.floor(SR * 1.9), imp = ctx.createBuffer(2, impLen, SR);
  for (let c = 0; c < 2; c++) { const d = imp.getChannelData(c); for (let i = 0; i < impLen; i++) d[i] = (R() * 2 - 1) * Math.pow(1 - i / impLen, 2.6); }
  const verb = ctx.createConvolver(); verb.buffer = imp; const verbSend = ctx.createGain(); verbSend.gain.value = 0.2;
  const verbLP = ctx.createBiquadFilter(); verbLP.type = "lowpass"; verbLP.frequency.value = 5200;
  verbSend.connect(verbLP); verbLP.connect(verb); verb.connect(master);
  // noise buffer
  const nb = ctx.createBuffer(1, SR * 2, SR); { const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = R() * 2 - 1; }
  const noise = (t, d) => { const s = ctx.createBufferSource(); s.buffer = nb; s.start(t, R() * 0.5, d); return s; };

  const env = (g, t, a, peak, d, hold = 0) => { g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); if (hold) g.gain.setValueAtTime(peak, t + a + hold); g.gain.exponentialRampToValueAtTime(0.0001, t + a + hold + d); };
  const osc = (type, f, t, d, dest, peak, a = 0.005, glideTo, pan = 0) => {
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t);
    if (glideTo) o.frequency.exponentialRampToValueAtTime(glideTo, t + Math.min(d, 0.18));
    env(g, t, a, peak, d); let out = g;
    if (pan) { const p = ctx.createStereoPanner(); p.pan.value = pan; g.connect(p); out = p; }
    o.connect(g); out.connect(dest); o.start(t); o.stop(t + d + a + 0.05); return g;
  };

  // ---- drum voices ----
  const kick = (t, v = 1) => { osc("sine", 135, t, 0.32, musicBus, 0.95 * v, 0.002, 44); const c = ctx.createGain(); const n = noise(t, 0.02), hp = ctx.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 1800; env(c, t, 0.001, 0.12 * v, 0.02); n.connect(hp); hp.connect(c); c.connect(musicBus); };
  const clap = (t, v = 1) => { for (let i = 0; i < 3; i++) { const g = ctx.createGain(), bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 1500; bp.Q.value = 0.9; const n = noise(t + i * 0.011, 0.14); env(g, t + i * 0.011, 0.001, 0.32 * v, i === 2 ? 0.12 : 0.02); n.connect(bp); bp.connect(g); g.connect(musicBus); g.connect(verbSend); } };
  const hat = (t, v = 1, open = false) => { const g = ctx.createGain(), hp = ctx.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 7200; const n = noise(t, open ? 0.2 : 0.06); env(g, t, 0.001, 0.13 * v, open ? 0.16 : 0.04); n.connect(hp); hp.connect(g); g.connect(musicBus); };
  const shaker = (t, v = 1) => { const g = ctx.createGain(), bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 6500; bp.Q.value = 1.4; const n = noise(t, 0.08); env(g, t, 0.006, 0.12 * v, 0.05); n.connect(bp); bp.connect(g); g.connect(musicBus); };
  const rim = (t, v = 1) => { osc("triangle", 880, t, 0.07, musicBus, 0.16 * v, 0.001, 600); const g = ctx.createGain(), bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 3200; const n = noise(t, 0.04); env(g, t, 0.001, 0.1 * v, 0.03); n.connect(bp); bp.connect(g); g.connect(musicBus); };
  const logDrum = (t, midi, v = 1, d = 0.34) => { const f = mtof(midi); osc("sine", f * 1.9, t, d, bassBus, 0.8 * v, 0.003, f); osc("sine", f * 2, t, d * 0.6, bassBus, 0.18 * v, 0.003, f * 1.05); };

  // ---- tonal voices ----
  const pad = (t, d, midis) => midis.forEach((m, i) => [-7, 6].forEach((det, j) => {
    const o = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter(), p = ctx.createStereoPanner();
    o.type = "sawtooth"; o.frequency.value = mtof(m); o.detune.value = det; lp.type = "lowpass"; lp.frequency.setValueAtTime(500, t); lp.frequency.linearRampToValueAtTime(1500, t + d * 0.6); lp.Q.value = 0.4;
    p.pan.value = (i % 2 ? 1 : -1) * (0.2 + 0.12 * j);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.05, t + 0.35); g.gain.setValueAtTime(0.05, t + d - 0.3); g.gain.linearRampToValueAtTime(0.0001, t + d + 0.25);
    o.connect(lp); lp.connect(g); g.connect(p); p.connect(padBus); p.connect(verbSend); o.start(t); o.stop(t + d + 0.3);
  }));
  const bassNote = (t, d, midi, v = 1) => { osc("sine", mtof(midi), t, d, bassBus, 0.62 * v, 0.01); osc("triangle", mtof(midi), t, d * 0.8, bassBus, 0.12 * v, 0.01); };
  const pluck = (t, midi, v = 1, pan = 0) => { const o = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter(), p = ctx.createStereoPanner(); o.type = "triangle"; o.frequency.value = mtof(midi); lp.type = "lowpass"; lp.frequency.setValueAtTime(3400, t); lp.frequency.exponentialRampToValueAtTime(700, t + 0.25); p.pan.value = pan;
    env(g, t, 0.004, 0.16 * v, 0.3); o.connect(lp); lp.connect(g); g.connect(p); p.connect(musicBus); p.connect(verbSend); o.start(t); o.stop(t + 0.4); };
  const kalimba = (t, midi, v = 1, pan = 0) => { osc("sine", mtof(midi), t, 0.45, musicBus, 0.17 * v, 0.002, undefined, pan); osc("sine", mtof(midi) * 3.99, t, 0.14, musicBus, 0.05 * v, 0.001, undefined, pan); const g = ctx.createGain(); g.gain.value = 0.35; };

  // ---- the arrangement ----
  const base = 48 + root;
  const chordAt = (b) => prog[b % prog.length];
  const nBars = Math.ceil(dur / bar) + 1;
  const kicks = [];
  const lastScene = meta.bounds[meta.bounds.length - 1];
  for (let b = 0; b < nBars; b++) {
    const c = chordAt(b), tones = CHORDS[c.q], t0 = b * bar, rootMidi = base + c.d;
    if (t0 > dur + 0.1) break;
    // pad on the chord, bass on the root
    pad(t0, bar, tones.slice(0, 4).map((x) => rootMidi + 12 + x));
    const high = t0 >= lastScene - bar * 0.5; // the call to action plays a little fuller
    for (let s = 0; s < 16; s++) {
      const t = t0 + s * s16 + ((s % 2) ? swing * s16 : 0), v = 0.8 + 0.2 * R();
      if (afro) {
        if (s % 4 === 0) { kick(t, 0.85); kicks.push(t); }
        if (s === 8 || s === 4 + 12 * 0) rim(t, 0.9);
        shaker(t, (s % 2 ? 0.75 : 1) * v); if (s % 4 === 2) hat(t, 0.5, true);
        if ([0, 3, 6, 10, 13].includes(s)) logDrum(t, (s === 13 ? rootMidi + 7 - 12 : rootMidi - 12) + (s === 6 ? 12 : 0), 0.85 + 0.15 * (s === 0));
        if ([2, 5, 7, 9, 11, 14].includes(s)) kalimba(t, rootMidi + 24 + tones[(s * 3 + b) % tones.length] % 12 + (s % 3 === 0 ? 12 : 0), 0.9, (s % 2 ? 0.3 : -0.3));
      } else {
        if (s === 0 || s === 8 || (s === 10 && b % 2)) { kick(t, 0.9); kicks.push(t); }
        if (s === 4 || s === 12) clap(t, 0.85);
        if (s % 2 === 0) hat(t, (s % 4 === 2 ? 1 : 0.7) * v); if (s === 14) hat(t, 0.8, true);
        if (s === 0 || s === 6 || s === 10) bassNote(t, s16 * (s === 0 ? 5 : 3.2), rootMidi - 12, 1);
        if (s % 2 === 0) pluck(t, rootMidi + 24 + tones[((s / 2) + b) % tones.length] % 12 + (((s / 2) % 4) === 3 ? 12 : 0), 0.85 + (high ? 0.15 : 0), (s % 4 ? 0.28 : -0.28));
      }
    }
    if (afro) bassNote(t0, bar * 0.95, rootMidi - 24, 0.55);
  }
  // sidechain: the pads and bass breathe with the kick
  padBus.gain.setValueAtTime(1, 0); bassBus.gain.setValueAtTime(1, 0);
  kicks.forEach((t) => { [padBus, bassBus].forEach((g, i) => { g.gain.setTargetAtTime(i ? 0.5 : 0.35, t, 0.008); g.gain.setTargetAtTime(1, t + 0.06, 0.09); }); });

  // ---- sound effects from the cue list ----
  const sfx = {
    whoosh(t) { const g = ctx.createGain(), bp = ctx.createBiquadFilter(), n = noise(t - 0.12, 0.7); bp.type = "bandpass"; bp.Q.value = 1.1; bp.frequency.setValueAtTime(300, t - 0.12); bp.frequency.exponentialRampToValueAtTime(5200, t + 0.32);
      g.gain.setValueAtTime(0.0001, t - 0.12); g.gain.linearRampToValueAtTime(0.5, t + 0.12); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5); n.connect(bp); bp.connect(g); g.connect(sfxBus); g.connect(verbSend); },
    impact(t) { osc("sine", 90, t, 0.95, sfxBus, 0.9, 0.002, 38); const g = ctx.createGain(), lp = ctx.createBiquadFilter(), n = noise(t, 0.4); lp.type = "lowpass"; lp.frequency.value = 1400; env(g, t, 0.002, 0.4, 0.3); n.connect(lp); lp.connect(g); g.connect(sfxBus); g.connect(verbSend); },
    tick(t) { osc("sine", 2300, t, 0.025, sfxBus, 0.12, 0.001); },
    pop(t) { osc("sine", 540, t, 0.1, sfxBus, 0.22, 0.003, 820); },
    chime(t) { osc("sine", 988, t, 0.55, sfxBus, 0.15, 0.003); osc("sine", 1480, t + 0.07, 0.6, sfxBus, 0.11, 0.003); osc("triangle", 1976, t + 0.07, 0.3, sfxBus, 0.04, 0.003); const s = ctx.createGain(); },
    stamp(t) { osc("sine", 150, t, 0.3, sfxBus, 1.0, 0.001, 48); const g = ctx.createGain(), bp = ctx.createBiquadFilter(), n = noise(t, 0.12); bp.type = "bandpass"; bp.frequency.value = 900; env(g, t, 0.001, 0.5, 0.09); n.connect(bp); bp.connect(g); g.connect(sfxBus); g.connect(verbSend); },
    ding(t) { osc("sine", 1318, t, 0.9, sfxBus, 0.16, 0.002); osc("sine", 1976, t, 0.7, sfxBus, 0.08, 0.002); },
    riser(t) { const g = ctx.createGain(), hp = ctx.createBiquadFilter(), n = noise(t, 1.5); hp.type = "highpass"; hp.frequency.setValueAtTime(400, t); hp.frequency.exponentialRampToValueAtTime(7000, t + 1.35);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.32, t + 1.35); g.gain.linearRampToValueAtTime(0.0001, t + 1.5); n.connect(hp); hp.connect(g); g.connect(sfxBus); g.connect(verbSend); },
  };
  for (const c of meta.cues) { const f = sfx[c.k]; if (f && c.t < dur) f(c.t); }
  // the last scene arrives with a riser into an impact
  if (meta.bounds.length > 1 && lastScene > 1.6) { sfx.riser(lastScene - 1.35); }

  // fades
  master.gain.setValueAtTime(0.0001, 0); master.gain.linearRampToValueAtTime(0.9, 0.03);
  master.gain.setValueAtTime(0.9, Math.max(0.1, dur - 0.9)); master.gain.linearRampToValueAtTime(0.0001, dur);

  const buf = await ctx.startRendering();
  const L = buf.getChannelData(0), Rr = buf.getChannelData(1), n = Math.ceil(dur * SR);
  const pcm = new Int16Array(n * 2);
  for (let i = 0; i < n; i++) { pcm[2 * i] = Math.max(-1, Math.min(1, L[i])) * 32767; pcm[2 * i + 1] = Math.max(-1, Math.min(1, Rr[i])) * 32767; }
  let bin = ""; const u8 = new Uint8Array(pcm.buffer), chunk = 0x8000;
  for (let i = 0; i < u8.length; i += chunk) bin += String.fromCharCode.apply(null, u8.subarray(i, i + chunk));
  return { pcm: btoa(bin), sampleRate: SR, samples: n };
}

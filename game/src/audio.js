// Tiny WebAudio synth: every sound is generated, no audio files.
// Browsers require a user gesture before audio starts, so the context is
// created lazily on the first interaction.

let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); }
    catch { return null; }
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export function setMuted(m) { muted = m; }
export function isMuted() { return muted; }

function tone(freq, dur, { type = 'sine', gain = 0.12, slide = 0, delay = 0 } = {}) {
  const ac = ensure(); if (!ac || muted) return;
  const t = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t); osc.stop(t + dur + 0.02);
}

function noise(dur, { gain = 0.08, delay = 0, freq = 1200 } = {}) {
  const ac = ensure(); if (!ac || muted) return;
  const t = ac.currentTime + delay;
  const len = Math.floor(ac.sampleRate * dur);
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ac.createBufferSource(); src.buffer = buf;
  const filter = ac.createBiquadFilter(); filter.type = 'bandpass'; filter.frequency.value = freq;
  const g = ac.createGain(); g.gain.value = gain;
  src.connect(filter).connect(g).connect(ac.destination);
  src.start(t);
}

export const sfx = {
  click:  () => tone(660, 0.06, { type: 'triangle', gain: 0.05 }),
  draw:   () => noise(0.12, { gain: 0.04, freq: 2400 }),
  play:   () => { tone(392, 0.1, { type: 'triangle' }); tone(587, 0.14, { type: 'triangle', delay: 0.05 }); },
  hit:    () => { noise(0.16, { gain: 0.14, freq: 700 }); tone(140, 0.16, { type: 'square', gain: 0.06, slide: -70 }); },
  hurt:   () => tone(196, 0.22, { type: 'sawtooth', gain: 0.07, slide: -90 }),
  block:  () => tone(880, 0.12, { type: 'triangle', gain: 0.08 }),
  burn:   () => noise(0.35, { gain: 0.07, freq: 900 }),
  coin:   () => { tone(988, 0.09, { type: 'square', gain: 0.05 }); tone(1319, 0.16, { type: 'square', gain: 0.05, delay: 0.07 }); },
  heal:   () => { tone(523, 0.18, { type: 'sine' }); tone(784, 0.24, { type: 'sine', delay: 0.1 }); },
  power:  () => { tone(330, 0.3, { type: 'triangle' }); tone(495, 0.3, { type: 'triangle', delay: 0.08 }); tone(660, 0.4, { type: 'triangle', delay: 0.16 }); },
  death:  () => tone(220, 0.7, { type: 'sawtooth', gain: 0.08, slide: -160 }),
  win:    () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.35, { type: 'triangle', delay: i * 0.13 })),
  bell:   () => { tone(392, 1.4, { gain: 0.1 }); tone(588, 1.1, { gain: 0.05 }); tone(1175, 0.7, { gain: 0.03 }); },
};

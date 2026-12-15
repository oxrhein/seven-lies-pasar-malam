// Tiny WebAudio synth: no audio files, everything is oscillators.
let ctx = null;
let muted = false;

export function setMuted(m) { muted = m; }
export function isMuted() { return muted; }

function ac() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur = 0.16, type = 'sine', gain = 0.16, delay = 0) {
  if (muted) return;
  try {
    const a = ac();
    const o = a.createOscillator();
    const g = a.createGain();
    o.type = type;
    o.frequency.value = freq;
    const t = a.currentTime + delay;
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(a.destination);
    o.start(t);
    o.stop(t + dur + 0.02);
  } catch (e) { /* audio is a garnish, never a blocker */ }
}

export const sfx = {
  find(streak) {
    const base = 523 * Math.pow(2, Math.min(streak, 7) / 12);
    tone(base, 0.18, 'sine', 0.2);
    tone(base * 1.5, 0.24, 'sine', 0.16, 0.07);
  },
  wrong() { tone(140, 0.28, 'sawtooth', 0.12); tone(98, 0.34, 'sawtooth', 0.1, 0.05); },
  hint() { [880, 1174, 1568].forEach((f, i) => tone(f, 0.2, 'triangle', 0.1, i * 0.08)); },
  tick() { tone(1046, 0.06, 'square', 0.05); },
  clear() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.3, 'triangle', 0.16, i * 0.11)); },
  over() { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.4, 'triangle', 0.15, i * 0.17)); },
  click() { tone(660, 0.06, 'triangle', 0.07); },
};

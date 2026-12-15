// All sound is synthesized with WebAudio: chimes for a find, a low buzz for
// a miss, a ping for a hint, a small fanfare for a cleared picture, and a
// quiet warm pad underneath. No audio files, nothing fetched.

let audioContext = null;
let masterGain = null;
let muted = false;
let padStarted = false;

/** Create the context on first user gesture (browser autoplay rules). */
export function unlockAudio() {
  if (audioContext) {
    if (audioContext.state === 'suspended') audioContext.resume();
    return;
  }
  const Ctor = window.AudioContext || window.webkitAudioContext;
  if (!Ctor) return;
  audioContext = new Ctor();
  masterGain = audioContext.createGain();
  masterGain.gain.value = muted ? 0 : 0.9;
  masterGain.connect(audioContext.destination);
  startAmbientPad();
}

export function toggleMute() {
  muted = !muted;
  if (masterGain) masterGain.gain.value = muted ? 0 : 0.9;
  return muted;
}

export function isMuted() {
  return muted;
}

function tone({ frequency, at = 0, duration = 0.25, type = 'sine', volume = 0.2, slideTo = null }) {
  if (!audioContext || muted) return;
  const start = audioContext.currentTime + at;
  const osc = audioContext.createOscillator();
  const gain = audioContext.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, start);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, start + duration);
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(volume, start + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0008, start + duration);
  osc.connect(gain).connect(masterGain);
  osc.start(start);
  osc.stop(start + duration + 0.05);
}

/** Rising three-note chime; the streak lifts the whole figure. */
export function playFindChime(streak) {
  const lift = Math.min(streak, 6) * 40;
  tone({ frequency: 880 + lift, duration: 0.22, type: 'sine', volume: 0.22 });
  tone({ frequency: 1174 + lift, at: 0.07, duration: 0.26, type: 'sine', volume: 0.2 });
  tone({ frequency: 1568 + lift, at: 0.14, duration: 0.38, type: 'triangle', volume: 0.18 });
}

export function playWrongBuzz() {
  tone({ frequency: 196, duration: 0.28, type: 'sawtooth', volume: 0.1, slideTo: 130 });
  tone({ frequency: 98, duration: 0.28, type: 'square', volume: 0.06, slideTo: 72 });
}

export function playHintPing() {
  tone({ frequency: 1318, duration: 0.5, type: 'sine', volume: 0.16 });
  tone({ frequency: 1975, at: 0.05, duration: 0.55, type: 'sine', volume: 0.08 });
}

export function playTick() {
  tone({ frequency: 1046, duration: 0.07, type: 'square', volume: 0.05 });
}

export function playLevelFanfare() {
  const notes = [523, 659, 784, 1046, 784, 1046];
  notes.forEach((frequency, i) => {
    tone({ frequency, at: i * 0.13, duration: 0.42, type: 'triangle', volume: 0.2 });
    tone({ frequency: frequency / 2, at: i * 0.13, duration: 0.42, type: 'sine', volume: 0.1 });
  });
}

export function playTimeOut() {
  tone({ frequency: 392, duration: 0.4, type: 'triangle', volume: 0.18 });
  tone({ frequency: 330, at: 0.22, duration: 0.4, type: 'triangle', volume: 0.18 });
  tone({ frequency: 262, at: 0.44, duration: 0.7, type: 'triangle', volume: 0.2 });
}

/** Two detuned sines through a slow filter: a barely-there evening pad. */
function startAmbientPad() {
  if (!audioContext || padStarted) return;
  padStarted = true;
  const filter = audioContext.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 420;
  const padGain = audioContext.createGain();
  padGain.gain.value = 0.028;
  filter.connect(padGain).connect(masterGain);
  for (const frequency of [130.81, 196.0, 261.63]) {
    const osc = audioContext.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = frequency;
    osc.connect(filter);
    osc.start();
  }
  const lfo = audioContext.createOscillator();
  lfo.frequency.value = 0.07;
  const lfoGain = audioContext.createGain();
  lfoGain.gain.value = 130;
  lfo.connect(lfoGain).connect(filter.frequency);
  lfo.start();
}

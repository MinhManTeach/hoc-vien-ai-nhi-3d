let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq: number, duration: number, type: OscillatorType = 'sine', delay = 0, gainPeak = 0.14) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playPop() {
  playTone(520, 0.08, 'triangle', 0, 0.1);
}

export function playCorrect() {
  playTone(587.33, 0.12, 'triangle', 0, 0.14);
  playTone(880, 0.2, 'triangle', 0.09, 0.15);
}

export function playWrong() {
  playTone(260, 0.16, 'sine', 0, 0.11);
  playTone(210, 0.18, 'sine', 0.11, 0.1);
}

export function playFanfare() {
  playTone(523.25, 0.14, 'triangle', 0, 0.15);
  playTone(659.25, 0.14, 'triangle', 0.1, 0.15);
  playTone(783.99, 0.16, 'triangle', 0.2, 0.15);
  playTone(1046.5, 0.34, 'triangle', 0.3, 0.18);
}

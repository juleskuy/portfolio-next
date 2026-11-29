'use client';

let sharedAudioCtx: AudioContext | null = null;

export function unlockBiosAudio(): void {
  if (typeof window === 'undefined') return;
  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return;
  try {
    if (!sharedAudioCtx) {
      sharedAudioCtx = new Ctor();
    }
    if (sharedAudioCtx.state === 'suspended') {
      void sharedAudioCtx.resume().catch(() => undefined);
    }
  } catch {
    // Ignore audio errors in restricted sandboxes
  }
}

export function schedulePostBeep(ctx: AudioContext): void {
  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(800, now);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.06, now + 0.012);
    gain.gain.setValueAtTime(0.06, now + 0.17);
    gain.gain.linearRampToValueAtTime(0, now + 0.2);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.22);
  } catch {
    // Ignore transient oscillator errors
  }
}

export function playBiosPostBeep(): void {
  const ctx = sharedAudioCtx;
  if (!ctx) return;
  if (ctx.state === 'running') {
    schedulePostBeep(ctx);
    return;
  }
  if (ctx.state === 'suspended') {
    void ctx
      .resume()
      .then(() => {
        if (ctx.state === 'running') schedulePostBeep(ctx);
      })
      .catch(() => undefined);
  }
}

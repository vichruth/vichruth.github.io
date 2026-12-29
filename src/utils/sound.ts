let audioCtx: AudioContext | null = null;

/** Plays a soft layered brass temple bell ("Mani") when enabled. */
export function playManiResonance(enabled: boolean): void {
  if (!enabled || typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!audioCtx) audioCtx = new AudioCtx();
    if (audioCtx.state === "suspended") void audioCtx.resume();

    const now = audioCtx.currentTime;
    const harmonics = [
      { freq: 528, gain: 0.032, decay: 1.8 },
      { freq: 1056, gain: 0.014, decay: 1.3 },
      { freq: 1584, gain: 0.007, decay: 0.9 },
    ];

    for (const { freq, gain, decay } of harmonics) {
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(gain, now + 0.018);
      g.gain.exponentialRampToValueAtTime(0.0001, now + decay);
      osc.connect(g);
      g.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + decay + 0.05);
    }
  } catch {
    // Browser autoplay or audio policy blocked playback; safe to ignore.
  }
}

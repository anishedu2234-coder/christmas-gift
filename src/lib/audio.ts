/**
 * Festive Music Box Controller
 * Uses Web Audio API chimes by default.
 * To replace with an MP3 later, set AUDIO_FILE_URL = '/assets/your-music.mp3'.
 */
const AUDIO_FILE_URL: string | null = null;

const MELODY_NOTES: [number, number][] = [
  [392.0, 0.42], [523.25, 0.42], [523.25, 0.22], [587.33, 0.22], [523.25, 0.22], [493.88, 0.22],
  [440.0, 0.42], [440.0, 0.42], [440.0, 0.42],
  [587.33, 0.42], [587.33, 0.22], [659.25, 0.22], [587.33, 0.22], [523.25, 0.22],
  [493.88, 0.42], [392.0, 0.42], [392.0, 0.42],
  [659.25, 0.42], [659.25, 0.22], [698.46, 0.22], [659.25, 0.22], [587.33, 0.22],
  [523.25, 0.42], [440.0, 0.42], [392.0, 0.22], [392.0, 0.22],
  [440.0, 0.42], [587.33, 0.42], [493.88, 0.42], [523.25, 0.85]
];

export class FestiveAudioEngine {
  private isPlaying = false;
  private audioCtx: AudioContext | null = null;
  private stepTimer: number | null = null;
  private noteIdx = 0;
  private mp3Audio: HTMLAudioElement | null = null;

  private playBellNote(freq: number, dur: number) {
    if (!this.audioCtx || !this.isPlaying) return;
    const now = this.audioCtx.currentTime;

    const osc = this.audioCtx.createOscillator();
    const harmonic = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();
    const harmonicGain = this.audioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = "triangle";
    harmonic.frequency.setValueAtTime(freq * 2, now);
    harmonicGain.gain.setValueAtTime(0.08, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.085, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + dur * 1.35);

    osc.connect(gain);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(gain);
    gain.connect(this.audioCtx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + dur * 1.4);
    harmonic.stop(now + dur * 1.4);
  }

  private scheduleNextNote = () => {
    if (!this.isPlaying) return;
    const [freq, dur] = MELODY_NOTES[this.noteIdx % MELODY_NOTES.length];
    this.playBellNote(freq, dur);
    this.noteIdx = (this.noteIdx + 1) % MELODY_NOTES.length;
    const pause = this.noteIdx === 0 ? 1100 : dur * 1000;
    this.stepTimer = window.setTimeout(this.scheduleNextNote, pause);
  };

  start() {
    if (this.isPlaying) return;
    this.isPlaying = true;

    if (AUDIO_FILE_URL) {
      if (!this.mp3Audio) {
        this.mp3Audio = new Audio(AUDIO_FILE_URL);
        this.mp3Audio.loop = true;
        this.mp3Audio.volume = 0.45;
      }
      this.mp3Audio.play().catch(() => {});
      return;
    }

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    if (!this.audioCtx) this.audioCtx = new AudioCtx();
    if (this.audioCtx.state === "suspended") this.audioCtx.resume();
    this.noteIdx = 0;
    this.scheduleNextNote();
  }

  stop() {
    this.isPlaying = false;
    if (this.stepTimer !== null) {
      clearTimeout(this.stepTimer);
      this.stepTimer = null;
    }
    if (this.mp3Audio) this.mp3Audio.pause();
  }
}

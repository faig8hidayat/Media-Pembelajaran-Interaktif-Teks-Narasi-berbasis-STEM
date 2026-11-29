export class SoundEngine {
  public enabled = true;
  private ctx: AudioContext | null = null;
  public isSpeaking = false;

  private initContext(): void {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
  }

  public playTone(
    freq: number,
    type: OscillatorType = 'sine',
    duration = 0.2,
    volume = 0.11,
    delay = 0
  ): void {
    if (!this.enabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + delay);
      gain.gain.setValueAtTime(volume, this.ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + delay + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(this.ctx.currentTime + delay);
      osc.stop(this.ctx.currentTime + delay + duration);
    } catch {
      // Ignore Web Audio autoplay blocks cleanly
    }
  }

  public playClick(): void {
    this.playTone(1318.51, 'sine', 0.07, 0.08, 0);
    this.playTone(1760.0, 'triangle', 0.11, 0.07, 0.03);
  }

  public playClueFound(): void {
    this.playTone(1046.5, 'sine', 0.11, 0.11, 0);
    this.playTone(1318.51, 'sine', 0.11, 0.11, 0.06);
    this.playTone(1567.98, 'sine', 0.13, 0.11, 0.12);
    this.playTone(2093.0, 'triangle', 0.25, 0.12, 0.18);
  }

  public playSuccess(): void {
    this.playTone(880.0, 'triangle', 0.14, 0.13, 0);
    this.playTone(1108.73, 'triangle', 0.14, 0.13, 0.08);
    this.playTone(1318.51, 'triangle', 0.14, 0.13, 0.16);
    this.playTone(1760.0, 'sine', 0.38, 0.16, 0.24);
  }

  public playError(): void {
    this.playTone(320, 'sawtooth', 0.14, 0.1, 0);
    this.playTone(240, 'sawtooth', 0.22, 0.1, 0.1);
  }

  public speakIndonesian(text: string, onEndCallback?: () => void): void {
    this.stopSpeech();
    if (!this.enabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      onEndCallback?.();
      return;
    }
    try {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'id-ID';
      utterance.rate = 0.98;
      utterance.pitch = 1.02;

      const voices = window.speechSynthesis.getVoices();
      const idVoice = voices.find((v) => v.lang && v.lang.toLowerCase().includes('id'));
      if (idVoice) utterance.voice = idVoice;

      this.isSpeaking = true;
      utterance.onend = () => {
        this.isSpeaking = false;
        onEndCallback?.();
      };
      utterance.onerror = () => {
        this.isSpeaking = false;
        onEndCallback?.();
      };
      window.speechSynthesis.speak(utterance);
    } catch {
      this.isSpeaking = false;
    }
  }

  public stopSpeech(): void {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.isSpeaking = false;
  }

  public toggle(): boolean {
    this.enabled = !this.enabled;
    if (!this.enabled) {
      this.stopSpeech();
    } else {
      this.playClick();
    }
    return this.enabled;
  }
}

export const soundEngine = new SoundEngine();

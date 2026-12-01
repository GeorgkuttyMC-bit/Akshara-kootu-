// Browser Multi-Language Speech Synthesis (ml-IN, en-IN, hi-IN) & gentle Web Audio API sound effects

export type SpeechLang = 'ml-IN' | 'en-IN' | 'hi-IN';

let cachedVoices: SpeechSynthesisVoice[] = [];

function refreshVoices(): SpeechSynthesisVoice[] {
  try {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !window.speechSynthesis) {
      return [];
    }
    cachedVoices = window.speechSynthesis.getVoices();
    return cachedVoices;
  } catch {
    return [];
  }
}

try {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window && window.speechSynthesis) {
    refreshVoices();
    window.speechSynthesis.onvoiceschanged = () => {
      refreshVoices();
    };
  }
} catch {
  // Ignore speechSynthesis access errors in restricted environments
}

function findBestVoice(lang: SpeechLang): SpeechSynthesisVoice | undefined {
  const voices = cachedVoices.length > 0 ? cachedVoices : refreshVoices();
  const exact = voices.find((v) => v.lang && v.lang.toLowerCase() === lang.toLowerCase());
  if (exact) return exact;
  const prefix = lang.split('-')[0].toLowerCase();
  return voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix));
}

export function hasVoiceForLang(lang: SpeechLang): boolean {
  return Boolean(findBestVoice(lang));
}

export function getVoiceNameForLang(lang: SpeechLang): string | null {
  const voice = findBestVoice(lang);
  return voice ? `${voice.name} (${voice.lang})` : null;
}

export function hasMalayalamVoice(): boolean {
  return hasVoiceForLang('ml-IN');
}

export function getMalayalamVoiceName(): string | null {
  return getVoiceNameForLang('ml-IN');
}

export function stopSpeaking(): void {
  try {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
  } catch {
    // ignore
  }
}

export function speakText(
  text: string,
  lang: SpeechLang = 'ml-IN',
  rate = 0.82,
  onStart?: () => void,
  onEnd?: () => void
): void {
  try {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      onEnd?.();
      return;
    }

    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang;
    utter.rate = rate;
    utter.pitch = 1.05;

    const voice = findBestVoice(lang);
    if (voice) {
      utter.voice = voice;
    }

    utter.onstart = () => onStart?.();
    utter.onend = () => onEnd?.();
    utter.onerror = () => onEnd?.();

    window.speechSynthesis.speak(utter);
  } catch {
    onEnd?.();
  }
}

export function speakMalayalam(
  text: string,
  rate = 0.82,
  onStart?: () => void,
  onEnd?: () => void
): void {
  speakText(text, 'ml-IN', rate, onStart, onEnd);
}

// Gentle Web Audio API chimes (kid-friendly wooden marimba feel)
let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq: number, startTime: number, duration: number, volume = 0.14): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, startTime);

  gain.gain.setValueAtTime(0.001, startTime);
  gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
}

export function playTapChime(pitchStep = 0): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const scale = [523.25, 587.33, 659.25, 698.46, 783.99, 880.0, 987.77, 1046.5];
  const freq = scale[Math.abs(pitchStep) % scale.length];
  playTone(freq, ctx.currentTime, 0.12, 0.1);
}

export function playSuccessMelody(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  playTone(523.25, now, 0.15, 0.13); // C5
  playTone(659.25, now + 0.11, 0.16, 0.13); // E5
  playTone(783.99, now + 0.22, 0.28, 0.15); // G5
}

export function playTryAgainTone(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  playTone(349.23, now, 0.14, 0.1); // F4
  playTone(311.13, now + 0.12, 0.18, 0.09); // Eb4 gentle soft step down
}

// Gentle monsoon rain ambient synthesizer for rain rhymes
let rainNode: AudioBufferSourceNode | null = null;
let rainGain: GainNode | null = null;

export function toggleRainAmbience(play: boolean): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  if (!play) {
    if (rainGain && ctx) {
      rainGain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.25);
    }
    setTimeout(() => {
      try {
        rainNode?.stop();
      } catch {
        // ignore if already stopped
      }
      rainNode = null;
      rainGain = null;
    }, 280);
    return;
  }

  if (rainNode) return;

  const bufferSize = ctx.sampleRate * 3;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let lastOut = 0.0;
  for (let i = 0; i < bufferSize; i++) {
    const white = Math.random() * 2 - 1;
    data[i] = (lastOut + 0.03 * white) / 1.03;
    lastOut = data[i];
    data[i] *= 2.2;
  }

  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = 1100;
  filter.Q.value = 0.6;

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, ctx.currentTime);
  gain.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 0.5);

  source.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  source.start();

  rainNode = source;
  rainGain = gain;
}

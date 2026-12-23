import { AccentType } from '../types/curriculum';

let cachedVoices: SpeechSynthesisVoice[] = [];
let activePlaybackToken = 0;

function loadVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return [];
  }
  const list = window.speechSynthesis.getVoices();
  if (list.length > 0) {
    cachedVoices = list;
  }
  return cachedVoices;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  loadVoices();
  window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
}

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function pickVoice(accent: AccentType): SpeechSynthesisVoice | null {
  const voices = loadVoices();
  if (voices.length === 0) return null;

  const targetLang = accent.toLowerCase();
  const langPrefix = targetLang.slice(0, 2);

  const exact = voices.filter((v) => v.lang.toLowerCase().replace('_', '-') === targetLang);
  const preferredNames =
    accent === 'en-US'
      ? ['Samantha', 'Google US English', 'Aria', 'Jenny', 'Ava', 'Aaron', 'Alex', 'Nicky', 'Zira']
      : ['Daniel', 'Google UK English Female', 'Google UK English Male', 'Serena', 'Oliver', 'Kate', 'Libby'];

  for (const name of preferredNames) {
    const found = exact.find((v) => v.name.toLowerCase().includes(name.toLowerCase()));
    if (found) return found;
  }

  if (exact.length > 0) return exact[0];

  const fallback = voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix));
  return fallback || null;
}

export function stopSpeaking(): void {
  activePlaybackToken++;
  if (isSpeechSupported()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore cancel errors in restricted sandboxes
    }
  }
}

export interface SpeakOptions {
  accent?: AccentType;
  rate?: number;
  pitch?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
}

export function speakText(text: string, options: SpeakOptions = {}): Promise<void> {
  return new Promise((resolve) => {
    if (!isSpeechSupported() || !text.trim()) {
      options.onError?.();
      resolve();
      return;
    }

    stopSpeaking();
    const myToken = activePlaybackToken;

    const utterance = new SpeechSynthesisUtterance(text);
    const accent = options.accent ?? 'en-US';
    utterance.lang = accent;
    utterance.rate = Math.min(1.4, Math.max(0.5, options.rate ?? 0.95));
    utterance.pitch = options.pitch ?? 1;

    const voice = pickVoice(accent);
    if (voice) {
      utterance.voice = voice;
    }

    let settled = false;
    const finish = (errored = false) => {
      if (settled) return;
      settled = true;
      if (myToken === activePlaybackToken) {
        if (errored) options.onError?.();
        else options.onEnd?.();
      }
      resolve();
    };

    utterance.onstart = () => {
      if (myToken === activePlaybackToken) {
        options.onStart?.();
      }
    };
    utterance.onend = () => finish(false);
    utterance.onerror = () => finish(true);

    // Safety fallback timeout in case browser suppresses onend
    const safetyMs = Math.max(2500, text.length * 140);
    window.setTimeout(() => finish(false), safetyMs);

    try {
      window.speechSynthesis.speak(utterance);
    } catch {
      finish(true);
    }
  });
}

export async function speakSequence(
  items: string[],
  options: SpeakOptions & { gapMs?: number; onItemIndex?: (idx: number) => void } = {}
): Promise<void> {
  stopSpeaking();
  const myToken = activePlaybackToken;
  const gapMs = options.gapMs ?? 520;

  for (let i = 0; i < items.length; i++) {
    if (myToken !== activePlaybackToken) return;
    options.onItemIndex?.(i);

    await new Promise<void>((resolve) => {
      const utterance = new SpeechSynthesisUtterance(items[i]);
      const accent = options.accent ?? 'en-US';
      utterance.lang = accent;
      utterance.rate = Math.min(1.4, Math.max(0.5, options.rate ?? 0.9));
      const voice = pickVoice(accent);
      if (voice) utterance.voice = voice;

      let done = false;
      const fin = () => {
        if (done) return;
        done = true;
        resolve();
      };
      utterance.onend = fin;
      utterance.onerror = fin;
      window.setTimeout(fin, Math.max(2200, items[i].length * 140));
      try {
        window.speechSynthesis.speak(utterance);
      } catch {
        fin();
      }
    });

    if (myToken !== activePlaybackToken) return;
    if (i < items.length - 1) {
      await new Promise((r) => window.setTimeout(r, gapMs));
    }
  }

  if (myToken === activePlaybackToken) {
    options.onItemIndex?.(-1);
    options.onEnd?.();
  }
}

export function getVoiceLabel(accent: AccentType): string {
  const voice = pickVoice(accent);
  if (voice) {
    return voice.name.replace('Google ', '').replace('Microsoft ', '').split(' (')[0];
  }
  return accent === 'en-US' ? '미국 영어 (기본)' : '영국 영어 (기본)';
}

import React, { useEffect, useRef, useState } from 'react';
import { Mic, Play, Square, RotateCcw, CheckCircle2, AlertCircle } from 'lucide-react';
import { AccentType } from '../types/curriculum';
import { speakText } from '../utils/audio';

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: SpeechRecognitionResultEvent) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
}

interface SpeechRecognitionResultEvent {
  results: {
    [index: number]: {
      [index: number]: { transcript: string };
    };
  };
}

interface AudioRecorderBarProps {
  targetText: string;
  accent: AccentType;
  rate: number;
}

function normalizeWords(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z\s']/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function calculateSimilarity(target: string, spoken: string): number {
  const a = normalizeWords(target);
  const b = normalizeWords(spoken);
  if (!a || !b) return 0;
  if (a === b) return 100;
  if (b.includes(a) || a.includes(b)) {
    const ratio = Math.min(a.length, b.length) / Math.max(a.length, b.length);
    return Math.round(65 + ratio * 35);
  }
  const aWords = a.split(' ');
  const bWords = new Set(b.split(' '));
  let matched = 0;
  for (const w of aWords) {
    if (bWords.has(w)) matched++;
  }
  return Math.round((matched / aWords.length) * 100);
}

export const AudioRecorderBar: React.FC<AudioRecorderBarProps> = ({
  targetText,
  accent,
  rate,
}) => {
  const [isRecording, setIsRecording] = useState(false);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [isPlayingBack, setIsPlayingBack] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [level, setLevel] = useState(0);
  const [transcript, setTranscript] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const rafRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const prevTargetRef = useRef(targetText);

  useEffect(() => {
    if (prevTargetRef.current !== targetText) {
      prevTargetRef.current = targetText;
      stopRecording();
      if (recordedUrl) {
        URL.revokeObjectURL(recordedUrl);
        setRecordedUrl(null);
      }
      setTranscript(null);
      setErrorMsg(null);
    }
  });

  useEffect(() => {
    return () => {
      stopRecording();
      if (recordedUrl) URL.revokeObjectURL(recordedUrl);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stopRecording = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // ignore
      }
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
      recognitionRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setIsRecording(false);
    setLevel(0);
  };

  const startRecording = async () => {
    setErrorMsg(null);
    setTranscript(null);
    if (!navigator.mediaDevices?.getUserMedia) {
      setErrorMsg('이 브라우저에서는 마이크 녹음을 지원하지 않습니다.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      // Audio level meter via Web Audio API
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        audioCtxRef.current = ctx;
        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 64;
        source.connect(analyser);
        const data = new Uint8Array(analyser.frequencyBinCount);
        const tick = () => {
          analyser.getByteFrequencyData(data);
          let sum = 0;
          for (let i = 0; i < data.length; i++) sum += data[i];
          const avg = sum / data.length;
          setLevel(Math.min(1, avg / 110));
          rafRef.current = requestAnimationFrame(tick);
        };
        tick();
      }

      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      chunksRef.current = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' });
        if (recordedUrl) URL.revokeObjectURL(recordedUrl);
        const url = URL.createObjectURL(blob);
        setRecordedUrl(url);
      };
      recorder.start();
      setIsRecording(true);

      // Optional browser speech recognition comparison
      const win = window as unknown as {
        SpeechRecognition?: new () => SpeechRecognitionInstance;
        webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
      };
      const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
      if (SpeechRec) {
        try {
          const rec = new SpeechRec();
          rec.lang = accent;
          rec.interimResults = false;
          rec.maxAlternatives = 1;
          rec.onresult = (event) => {
            const heard = event.results?.[0]?.[0]?.transcript;
            if (heard) setTranscript(heard);
          };
          rec.onerror = () => {};
          rec.start();
          recognitionRef.current = rec;
        } catch {
          // speech recognition optional
        }
      }
    } catch {
      setErrorMsg('마이크 접근 권한이 필요합니다. 브라우저 설정을 확인해 주세요.');
      setIsRecording(false);
    }
  };

  const handlePlayMyVoice = () => {
    if (!recordedUrl) return;
    if (audioElRef.current) {
      audioElRef.current.pause();
      audioElRef.current.currentTime = 0;
    }
    const audio = new Audio(recordedUrl);
    audioElRef.current = audio;
    setIsPlayingBack(true);
    audio.onended = () => setIsPlayingBack(false);
    audio.onerror = () => setIsPlayingBack(false);
    audio.play().catch(() => setIsPlayingBack(false));
  };

  const handleClear = () => {
    if (recordedUrl) {
      URL.revokeObjectURL(recordedUrl);
      setRecordedUrl(null);
    }
    setTranscript(null);
    setErrorMsg(null);
  };

  const similarity = transcript ? calculateSimilarity(targetText, transcript) : null;
  const barHeights = [0.45, 0.75, 1, 0.85, 0.6, 0.9, 0.5];

  return (
    <div className="rounded-xl border border-[#E2E6EC] bg-[#F8FAFC] p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-[#111827]">따라 말하고 비교하기</p>
          <p className="mt-0.5 text-xs text-[#6B7280]">
            직접 녹음해 원어민 발음과 나란히 들어보세요. (음성은 기기 안에서만 처리됩니다)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!isRecording ? (
            <button
              type="button"
              onClick={startRecording}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#111827] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1F2937]"
            >
              <Mic className="h-3.5 w-3.5" />
              <span>{recordedUrl ? '다시 녹음' : '녹음 시작'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={stopRecording}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#B91C1C] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#991B1B]"
            >
              <Square className="h-3 w-3 fill-current" />
              <span>녹음 멈춤</span>
            </button>
          )}

          {recordedUrl && !isRecording && (
            <>
              <button
                type="button"
                onClick={handlePlayMyVoice}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#D1D5DB] bg-white px-3.5 py-2 text-xs font-semibold text-[#111827] transition-colors hover:border-[#0B57D0] hover:text-[#0B57D0]"
              >
                <Play className="h-3.5 w-3.5" />
                <span>{isPlayingBack ? '재생 중' : '내 발음 듣기'}</span>
              </button>
              <button
                type="button"
                onClick={() => speakText(targetText, { accent, rate })}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#D1D5DB] bg-white px-3.5 py-2 text-xs font-semibold text-[#0B57D0] transition-colors hover:bg-[#EFF5FF]"
              >
                <Play className="h-3.5 w-3.5" />
                <span>원어민 비교</span>
              </button>
              <button
                type="button"
                onClick={handleClear}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#E2E6EC] bg-white text-[#6B7280] transition-colors hover:text-[#111827]"
                aria-label="녹음 초기화"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Live recording amplitude meter */}
      {isRecording && (
        <div className="mt-3 flex items-center gap-3 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3 py-2.5">
          <div className="flex h-6 items-center gap-1" aria-hidden="true">
            {barHeights.map((mult, idx) => (
              <span
                key={idx}
                className="w-1 rounded-full bg-[#B91C1C] transition-transform duration-75"
                style={{
                  height: '20px',
                  transform: `scaleY(${Math.max(0.2, Math.min(1, level * mult * 1.4))})`,
                }}
              />
            ))}
          </div>
          <span className="text-xs font-medium text-[#991B1B]">
            마이크 입력 중 — &ldquo;{targetText}&rdquo; 를 소리 내어 읽어 보세요.
          </span>
        </div>
      )}

      {transcript && similarity !== null && !isRecording && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#E2E6EC] bg-white px-3 py-2">
          <div className="flex items-center gap-2 text-xs">
            <CheckCircle2
              className={`h-4 w-4 shrink-0 ${
                similarity >= 75 ? 'text-[#047857]' : 'text-[#B45309]'
              }`}
            />
            <span className="text-[#4B5563]">인식된 발음:</span>
            <span className="font-semibold text-[#111827]">&ldquo;{transcript}&rdquo;</span>
          </div>
          <span
            className={`text-xs font-semibold tabular-nums ${
              similarity >= 75 ? 'text-[#047857]' : 'text-[#B45309]'
            }`}
          >
            {similarity >= 85
              ? `매우 정확함 · ${similarity}%`
              : similarity >= 60
                ? `비슷해요 · ${similarity}%`
                : `다시 도전 · ${similarity}%`}
          </span>
        </div>
      )}

      {errorMsg && (
        <div className="mt-3 flex items-center gap-2 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-xs text-[#991B1B]">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  Volume2,
  XCircle,
} from 'lucide-react';
import { getStageMeta, STAGES } from '../data/curriculum';
import { AccentType, QuizQuestion, StageId, UserProgress } from '../types/curriculum';
import { speakText, stopSpeaking } from '../utils/audio';
import { generateQuiz } from '../utils/quizGenerator';

interface QuizViewProps {
  initialScope: 'all' | StageId;
  progress: UserProgress;
  onRecordAnswer: (correct: boolean, itemId: string) => void;
  onJumpToItem: (stageId: StageId, itemId: string) => void;
}

export const QuizView: React.FC<QuizViewProps> = ({
  initialScope,
  progress,
  onRecordAnswer,
  onJumpToItem,
}) => {
  const [scope, setScope] = useState<'all' | StageId>(initialScope);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [sessionResults, setSessionResults] = useState<
    Array<{ question: QuizQuestion; chosenId: string; correct: boolean }>
  >([]);
  const [started, setStarted] = useState(false);

  const accent: AccentType = progress.audioPrefs.accent;
  const rate = progress.audioPrefs.rate;

  useEffect(() => {
    setScope(initialScope);
    setStarted(false);
    setSessionResults([]);
    setSelectedId(null);
    setIndex(0);
    stopSpeaking();
  }, [initialScope]);

  const startQuiz = (targetScope: 'all' | StageId = scope) => {
    const generated = generateQuiz(targetScope, targetScope === 'all' ? 12 : 8);
    setScope(targetScope);
    setQuestions(generated);
    setIndex(0);
    setSelectedId(null);
    setSessionResults([]);
    setStarted(true);
    const first = generated[0];
    if (first?.audioText) {
      window.setTimeout(() => {
        speakText(first.audioText!, { accent, rate: first.hideAudioText ? 0.88 : rate });
      }, 220);
    }
  };

  const current = questions[index];
  const isFinished = started && index >= questions.length && questions.length > 0;

  const handleChoose = (optionId: string) => {
    if (!current || selectedId !== null) return;
    setSelectedId(optionId);
    const correct = optionId === current.correctOptionId;
    setSessionResults((prev) => [...prev, { question: current, chosenId: optionId, correct }]);
    onRecordAnswer(correct, current.itemId);
  };

  const handleNext = () => {
    const nextIdx = index + 1;
    setIndex(nextIdx);
    setSelectedId(null);
    const nextQ = questions[nextIdx];
    if (nextQ?.audioText) {
      window.setTimeout(() => {
        speakText(nextQ.audioText!, { accent, rate: nextQ.hideAudioText ? 0.88 : rate });
      }, 180);
    }
  };

  const correctCount = sessionResults.filter((r) => r.correct).length;
  const wrongList = sessionResults.filter((r) => !r.correct);

  return (
    <div className="mx-auto max-w-[920px] px-4 py-8 sm:px-6 sm:py-10">
      <div className="border-b border-[#E2E6EC] pb-5">
        <h1 className="font-display text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
          듣기 · 개념 퀴즈
        </h1>
        <p className="mt-1.5 text-sm text-[#4B5563]">
          최소 대립쌍 블라인드 청취, 강세 판별, 연음·T 변신·동화 규칙, 축약형과 구동사를 무작위 문제로 점검합니다.
        </p>
      </div>

      {/* Scope Picker Screen */}
      {!started && (
        <div className="mt-6 rounded-2xl border border-[#E2E6EC] bg-white p-6 sm:p-8">
          <p className="text-sm font-bold text-[#111827]">출제 범위 선택</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setScope('all')}
              className={`cursor-pointer whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                scope === 'all'
                  ? 'bg-[#0B57D0] text-white'
                  : 'border border-[#E2E6EC] bg-[#F8FAFC] text-[#374151] hover:border-[#0B57D0]'
              }`}
            >
              전체 단계 (12문제)
            </button>
            {STAGES.map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setScope(st.id)}
                className={`cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  scope === st.id
                    ? 'bg-[#0B57D0] text-white'
                    : 'border border-[#E2E6EC] bg-[#F8FAFC] text-[#374151] hover:border-[#0B57D0]'
                }`}
              >
                {st.shortLabel} · {st.title}
              </button>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#F1F5F9] pt-5">
            <div className="text-xs text-[#6B7280] tabular-nums">
              누적 풀이 {progress.quizStats.totalAnswered}문제 · 정답률{' '}
              {progress.quizStats.totalAnswered > 0
                ? `${Math.round(
                    (progress.quizStats.totalCorrect / progress.quizStats.totalAnswered) * 100
                  )}%`
                : '—'}{' '}
              · 최고 연속 {progress.quizStats.bestStreak}정답
            </div>
            <button
              type="button"
              onClick={() => startQuiz(scope)}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#0B57D0] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0842A0]"
            >
              <span>퀴즈 시작하기</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Active Question Card */}
      {started && !isFinished && current && (
        <div className="mt-6 rounded-2xl border border-[#E2E6EC] bg-white p-6 sm:p-8">
          <div className="flex items-center justify-between gap-3 text-xs text-[#6B7280] tabular-nums">
            <span>
              {getStageMeta(current.stageId).shortLabel} · {current.typeLabel}
            </span>
            <span className="font-semibold text-[#111827]">
              {index + 1} / {questions.length}
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#EEF2F6]">
            <div
              className="h-full rounded-full bg-[#0B57D0] transition-all duration-300"
              style={{ width: `${((index + 1) / questions.length) * 100}%` }}
            />
          </div>

          <h2 className="font-display mt-6 text-xl font-bold leading-snug text-[#111827] sm:text-2xl">
            {current.prompt}
          </h2>
          {current.subPrompt && (
            <p className="ipa-text mt-1.5 text-sm text-[#4B5563]">{current.subPrompt}</p>
          )}

          {current.audioText && (
            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  speakText(current.audioText!, {
                    accent,
                    rate: current.hideAudioText ? 0.88 : rate,
                  })
                }
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg bg-[#0B57D0] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0842A0]"
              >
                <Volume2 className="h-4 w-4" />
                <span>{current.hideAudioText ? '문제 음성 듣기' : '음성 듣기'}</span>
              </button>
              <button
                type="button"
                onClick={() => speakText(current.audioText!, { accent, rate: 0.65 })}
                className="inline-flex min-h-[42px] cursor-pointer items-center rounded-lg border border-[#D1D5DB] bg-white px-4 py-2 text-xs font-semibold text-[#111827] hover:border-[#0B57D0]"
              >
                느리게 다시 듣기
              </button>
            </div>
          )}

          {/* Options */}
          <div className={`mt-6 grid gap-3 ${current.options.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2'}`}>
            {current.options.map((opt) => {
              const isChosen = selectedId === opt.id;
              const isCorrect = opt.id === current.correctOptionId;
              let cardClass =
                'border-[#E2E6EC] bg-[#F8FAFC] text-[#111827] hover:border-[#0B57D0] hover:bg-[#EFF5FF]';
              if (selectedId !== null) {
                if (isCorrect) {
                  cardClass = 'border-[#047857] bg-[#ECFDF5] text-[#065F46]';
                } else if (isChosen) {
                  cardClass = 'border-[#B91C1C] bg-[#FEF2F2] text-[#991B1B]';
                } else {
                  cardClass = 'border-[#E2E6EC] bg-white text-[#9CA3AF]';
                }
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={selectedId !== null}
                  onClick={() => handleChoose(opt.id)}
                  className={`flex min-h-[64px] cursor-pointer flex-col items-start justify-center rounded-xl border px-4 py-3 text-left transition-colors disabled:cursor-default ${cardClass}`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="text-base font-bold">{opt.label}</span>
                    {selectedId !== null && isCorrect && (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#047857]" />
                    )}
                    {selectedId !== null && isChosen && !isCorrect && (
                      <XCircle className="h-5 w-5 shrink-0 text-[#B91C1C]" />
                    )}
                  </div>
                  {opt.sub && <span className="ipa-text mt-0.5 text-xs opacity-80">{opt.sub}</span>}
                </button>
              );
            })}
          </div>

          {/* Feedback & Explanation */}
          {selectedId !== null && (
            <div className="mt-6 rounded-xl border border-[#E2E6EC] bg-[#F8FAFC] p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p
                    className={`text-sm font-bold ${
                      selectedId === current.correctOptionId
                        ? 'text-[#047857]'
                        : 'text-[#B91C1C]'
                    }`}
                  >
                    {selectedId === current.correctOptionId ? '정답입니다.' : '오답입니다.'}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#374151]">
                    {current.explanation}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#111827] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1F2937]"
                >
                  <span>{index + 1 === questions.length ? '결과 보기' : '다음 문제'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Results Summary */}
      {isFinished && (
        <div className="mt-6 rounded-2xl border border-[#E2E6EC] bg-white p-6 sm:p-8">
          <p className="text-xs font-semibold text-[#0B57D0]">퀴즈 완료</p>
          <h2 className="font-display mt-1 text-3xl font-extrabold text-[#111827] tabular-nums">
            {correctCount} / {questions.length} 정답 ({Math.round((correctCount / questions.length) * 100)}%)
          </h2>
          <p className="mt-2 text-sm text-[#4B5563]">
            {correctCount === questions.length
              ? '모든 문제를 정확하게 맞혔습니다. 다음 단계로 넘어가 보세요.'
              : '틀린 항목을 아래에서 눌러 해당 단계에서 직접 소리 내어 복습해 보세요.'}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => startQuiz(scope)}
              className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg bg-[#0B57D0] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0842A0]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>새 문제로 다시 풀기</span>
            </button>
            <button
              type="button"
              onClick={() => setStarted(false)}
              className="inline-flex min-h-[42px] cursor-pointer items-center rounded-lg border border-[#D1D5DB] bg-white px-4 py-2 text-xs font-semibold text-[#111827] hover:border-[#0B57D0]"
            >
              범위 다시 선택
            </button>
          </div>

          {wrongList.length > 0 && (
            <div className="mt-8 border-t border-[#E2E6EC] pt-6">
              <h3 className="text-sm font-bold text-[#111827]">다시 확인하면 좋은 문제 ({wrongList.length})</h3>
              <div className="mt-3 divide-y divide-[#F1F5F9]">
                {wrongList.map((entry) => (
                  <div
                    key={entry.question.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-[#6B7280]">
                        {getStageMeta(entry.question.stageId).shortLabel} · {entry.question.typeLabel}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-[#111827]">
                        {entry.question.prompt}
                      </p>
                      <p className="mt-1 text-xs text-[#4B5563]">{entry.question.explanation}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onJumpToItem(entry.question.stageId, entry.question.itemId)}
                      className="inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-[#E2E6EC] px-3 py-1.5 text-xs font-semibold text-[#0B57D0] hover:bg-[#EFF5FF]"
                    >
                      <span>학습 화면 이동</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

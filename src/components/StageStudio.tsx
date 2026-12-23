import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Headphones,
  Play,
  Volume2,
} from 'lucide-react';
import { getStageGroups, getStageMeta, STAGES } from '../data/curriculum';
import { AccentType, StageId, StudyItem, UserProgress } from '../types/curriculum';
import { getVoiceLabel, speakSequence, speakText, stopSpeaking } from '../utils/audio';
import { AudioRecorderBar } from './AudioRecorderBar';
import { ArticulationSvg, PhrasalVectorSvg, ThVoicingDiagram } from './PhoneticVisuals';

interface StageStudioProps {
  stageId: StageId;
  activeItemId: string | null;
  progress: UserProgress;
  onSelectStage: (stageId: StageId) => void;
  onSelectItem: (itemId: string) => void;
  onToggleMastered: (itemId: string) => void;
  onToggleBookmark: (itemId: string) => void;
  onUpdateAudioPrefs: (prefs: { accent?: AccentType; rate?: number }) => void;
  onOpenQuiz: (scope: StageId) => void;
}

const SPEED_OPTIONS = [
  { label: '0.65x', value: 0.65, hint: '아주 느리게' },
  { label: '0.85x', value: 0.85, hint: '또렷하게' },
  { label: '1.0x', value: 0.98, hint: '보통' },
  { label: '1.15x', value: 1.15, hint: '원어민 속도' },
];

export const StageStudio: React.FC<StageStudioProps> = ({
  stageId,
  activeItemId,
  progress,
  onSelectStage,
  onSelectItem,
  onToggleMastered,
  onToggleBookmark,
  onUpdateAudioPrefs,
  onOpenQuiz,
}) => {
  const stageMeta = getStageMeta(stageId);
  const groups = useMemo(() => getStageGroups(stageId), [stageId]);
  const allStageItems = useMemo(() => groups.flatMap((g) => g.items), [groups]);

  const currentItem: StudyItem =
    allStageItems.find((i) => i.id === activeItemId) ?? allStageItems[0];
  const currentIndex = allStageItems.findIndex((i) => i.id === currentItem.id);

  const [filterMode, setFilterMode] = useState<'all' | 'todo'>('all');
  const [playingKey, setPlayingKey] = useState<string | null>(null);
  const [showNaturalMode, setShowNaturalMode] = useState(true);
  const [blindMode, setBlindMode] = useState(false);
  const [blindGuess, setBlindGuess] = useState<'left' | 'right' | null>(null);
  const [blindTarget, setBlindTarget] = useState<'left' | 'right'>('left');
  const [stressTab, setStressTab] = useState<'noun' | 'verb'>('noun');
  const [showSilentMask, setShowSilentMask] = useState(true);
  const [voiceName, setVoiceName] = useState('');

  const { accent, rate } = progress.audioPrefs;

  useEffect(() => {
    setVoiceName(getVoiceLabel(accent));
    const timer = window.setTimeout(() => setVoiceName(getVoiceLabel(accent)), 400);
    return () => window.clearTimeout(timer);
  }, [accent]);

  useEffect(() => {
    setBlindMode(false);
    setBlindGuess(null);
    setStressTab('noun');
    setShowNaturalMode(true);
    setShowSilentMask(true);
    stopSpeaking();
    setPlayingKey(null);
  }, [currentItem.id]);

  const isMastered = progress.masteredIds.includes(currentItem.id);
  const isBookmarked = progress.bookmarkedIds.includes(currentItem.id);
  const masteredInStage = allStageItems.filter((i) => progress.masteredIds.includes(i.id)).length;

  const playOne = async (text: string, key = 'main', customRate?: number) => {
    setPlayingKey(key);
    await speakText(text, {
      accent,
      rate: customRate ?? rate,
      onEnd: () => setPlayingKey(null),
      onError: () => setPlayingKey(null),
    });
  };

  const playPairSequence = async (left: string, right: string) => {
    setPlayingKey('pair');
    await speakSequence([left, right], {
      accent,
      rate,
      gapMs: 560,
      onItemIndex: (idx) => {
        if (idx === 0) setPlayingKey('left');
        else if (idx === 1) setPlayingKey('right');
      },
      onEnd: () => setPlayingKey(null),
    });
  };

  const startBlindTest = (left: string, right: string) => {
    const pick: 'left' | 'right' = Math.random() < 0.5 ? 'left' : 'right';
    setBlindTarget(pick);
    setBlindGuess(null);
    setBlindMode(true);
    playOne(pick === 'left' ? left : right, 'blind');
  };

  const goPrev = () => {
    if (currentIndex > 0) onSelectItem(allStageItems[currentIndex - 1].id);
  };
  const goNext = () => {
    if (currentIndex < allStageItems.length - 1) onSelectItem(allStageItems[currentIndex + 1].id);
  };

  const primaryRecordTarget =
    currentItem.kind === 'contraction'
      ? currentItem.sentenceFormal
      : currentItem.kind === 'stress-pair'
        ? stressTab === 'noun'
          ? currentItem.nounSentence
          : currentItem.verbSentence
        : currentItem.kind === 'phrasal-verb'
          ? currentItem.examples[0].en
          : currentItem.kind === 'alphabet'
            ? currentItem.sounds[0].words[0].word
            : currentItem.kind === 'sound-principle'
              ? currentItem.entries[0].word
              : currentItem.speakText;

  const renderMainStageBody = () => {
    switch (currentItem.kind) {
      /* ---------------- FOUNDATION: ALPHABET A-Z ---------------- */
      case 'alphabet': {
        return (
          <div>
            {/* Quick A-Z Letter Jump Bar */}
            <div className="mb-5 flex flex-wrap gap-1" role="group" aria-label="알파벳 빠른 선택">
              {allStageItems.map((it) => {
                if (it.kind !== 'alphabet') return null;
                const active = it.id === currentItem.id;
                const done = progress.masteredIds.includes(it.id);
                return (
                  <button
                    key={it.id}
                    type="button"
                    onClick={() => onSelectItem(it.id)}
                    className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-xs font-bold transition-colors ${
                      active
                        ? 'bg-[#0B57D0] text-white'
                        : done
                          ? 'border border-[#047857]/40 bg-[#ECFDF5] text-[#065F46]'
                          : it.isStarred
                            ? 'border border-[#CBD5E1] bg-[#FFFBEB] text-[#92400E] hover:border-[#0B57D0]'
                            : 'border border-[#E2E6EC] bg-[#F8FAFC] text-[#374151] hover:border-[#0B57D0] hover:text-[#0B57D0]'
                    }`}
                    title={it.isStarred ? `${it.letter} (핵심 교정)` : it.letter}
                  >
                    {it.letter}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="font-display flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] text-5xl font-extrabold text-[#0B57D0]">
                  {currentItem.letter}
                </div>
                <div>
                  <p className="text-xs font-medium text-[#6B7280]">
                    알파벳 대표 발음{currentItem.isStarred ? ' · 핵심 교정 글자' : ''}
                  </p>
                  <h2 className="font-display mt-1 text-2xl font-bold text-[#111827]">
                    {currentItem.letter} {currentItem.sounds.map((s) => s.ipa).join(' · ')}
                  </h2>
                  <p className="mt-0.5 text-sm text-[#4B5563]">{currentItem.meaningKo}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  playPairSequence(
                    currentItem.sounds[0].words.map((w) => w.word).join(', '),
                    currentItem.sounds[1]
                      ? currentItem.sounds[1].words.map((w) => w.word).join(', ')
                      : currentItem.letter
                  )
                }
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#0B57D0] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0842A0]"
              >
                <Volume2 className="h-4 w-4" />
                <span>대표 단어 전체 듣기</span>
              </button>
            </div>

            <div className="mt-6 space-y-4">
              {currentItem.sounds.map((sound, sIdx) => (
                <div
                  key={sIdx}
                  className="rounded-xl border border-[#E2E6EC] bg-[#F8FAFC] p-4 sm:p-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-sm font-bold text-[#111827]">{sound.label}</span>
                      <span className="ipa-text text-lg font-semibold text-[#0B57D0]">
                        {sound.ipa}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-[#4B5563]">{sound.tip}</p>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {sound.words.map((w, wIdx) => {
                      const key = `a-${sIdx}-${wIdx}`;
                      const isPlaying = playingKey === key;
                      return (
                        <button
                          key={w.word}
                          type="button"
                          onClick={() => playOne(w.word, key)}
                          className={`flex cursor-pointer flex-col items-start rounded-lg border px-3.5 py-3 text-left transition-colors ${
                            isPlaying
                              ? 'border-[#0B57D0] bg-[#EFF5FF]'
                              : 'border-[#E2E6EC] bg-white hover:border-[#0B57D0]'
                          }`}
                        >
                          <div className="flex w-full items-center justify-between gap-1">
                            <span className="font-display text-base font-bold text-[#111827]">
                              {w.word}
                            </span>
                            <Volume2
                              className={`h-3.5 w-3.5 shrink-0 ${
                                isPlaying ? 'text-[#0B57D0]' : 'text-[#9CA3AF]'
                              }`}
                            />
                          </div>
                          <span className="ipa-text mt-0.5 text-xs text-[#6B7280]">{w.ipa}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      }

      /* ---------------- FOUNDATION: SOUND PRINCIPLES ---------------- */
      case 'sound-principle': {
        const catLabel =
          currentItem.category === 'voicing'
            ? '무성음 vs 유성음'
            : currentItem.category === 'lips'
              ? '입술 모양'
              : currentItem.category === 'tongue'
                ? '혀의 위치'
                : currentItem.category === 'airflow'
                  ? '공기 분출'
                  : '복합음';
        const isPair = currentItem.entries.length === 2;

        return (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-[#6B7280]">
                  {catLabel}
                  {currentItem.isStarred ? ' · 핵심 집중 교정' : ''}
                </p>
                <h2 className="font-display mt-1 text-3xl font-extrabold text-[#111827]">
                  {currentItem.headline}
                </h2>
                <p className="mt-1 text-sm text-[#4B5563]">{currentItem.ruleSummary}</p>
              </div>

              {isPair && (
                <button
                  type="button"
                  onClick={() =>
                    playPairSequence(currentItem.entries[0].word, currentItem.entries[1].word)
                  }
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#0B57D0] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0842A0]"
                >
                  <Volume2 className="h-4 w-4" />
                  <span>두 소리 연속 비교</span>
                </button>
              )}
            </div>

            <div className={`mt-5 grid gap-4 ${isPair ? 'sm:grid-cols-2' : 'grid-cols-1'}`}>
              {currentItem.entries.map((entry, idx) => {
                const side: 'left' | 'right' = idx === 0 ? 'left' : 'right';
                const isVoiced = entry.voiced === true;
                const isVoiceless = entry.voiced === false;
                const playKey = idx === 0 ? 'left' : 'right';
                const isPlaying = playingKey === playKey;

                return (
                  <div
                    key={entry.word}
                    className={`flex flex-col justify-between rounded-xl border p-5 transition-colors ${
                      isPlaying
                        ? 'border-[#0B57D0] bg-[#EFF5FF]/60'
                        : 'border-[#E2E6EC] bg-white'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-xs font-bold ${
                            isVoiced
                              ? 'text-[#B45309]'
                              : isVoiceless
                                ? 'text-[#0B57D0]'
                                : 'text-[#0F766E]'
                          }`}
                        >
                          {entry.soundLabel}
                        </span>
                        <span className="text-[11px] font-medium text-[#6B7280]">
                          {isVoiced ? '성대 울림 있음' : isVoiceless ? '성대 울림 없음' : '복합 조음'}
                        </span>
                      </div>

                      <div className="mt-3 flex items-baseline gap-3">
                        <span className="font-display text-3xl font-extrabold text-[#111827]">
                          {entry.word}
                        </span>
                        <span className="ipa-text text-lg font-medium text-[#0B57D0]">
                          {entry.ipa}
                        </span>
                      </div>

                      <p className="mt-2.5 text-[13px] leading-relaxed text-[#374151]">
                        {entry.hint}
                      </p>

                      {currentItem.articulationKey && (
                        <div className="mt-4">
                          <ArticulationSvg type={currentItem.articulationKey} side={side} />
                        </div>
                      )}
                    </div>

                    <div className="mt-4 flex gap-2">
                      <button
                        type="button"
                        onClick={() => playOne(entry.word, playKey)}
                        className="inline-flex min-h-[40px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#F3F4F6] px-3 text-xs font-semibold text-[#111827] hover:bg-[#0B57D0] hover:text-white"
                      >
                        <Play className="h-3.5 w-3.5" />
                        <span>듣기</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => playOne(entry.word, playKey, 0.65)}
                        className="inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-lg border border-[#E2E6EC] px-3 text-xs font-medium text-[#4B5563] hover:border-[#0B57D0]"
                      >
                        느리게
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      }

      /* ---------------- STAGE 0: IPA ---------------- */
      case 'ipa': {
        const catLabel =
          currentItem.category === 'stress'
            ? '강세 · 음절'
            : currentItem.category === 'length'
              ? '소리 길이'
              : '부차 기호';
        return (
          <div>
            <p className="text-xs font-medium text-[#6B7280]">
              {catLabel} · {currentItem.symbolName}
            </p>
            <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-5">
                <div className="ipa-text flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] text-5xl font-bold text-[#0B57D0]">
                  {currentItem.symbol === '̩' ||
                  currentItem.symbol === '̥' ||
                  currentItem.symbol === '̬' ||
                  currentItem.symbol === '̃'
                    ? `◌${currentItem.symbol}`
                    : currentItem.symbol}
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#111827] sm:text-3xl">
                    {currentItem.symbolName}
                  </h2>
                  <p className="mt-1.5 text-sm font-medium text-[#0B57D0]">
                    {currentItem.meaningKo}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => playOne(currentItem.exampleWord, 'main')}
                className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors ${
                  playingKey === 'main'
                    ? 'bg-[#0842A0] text-white'
                    : 'bg-[#0B57D0] text-white hover:bg-[#0842A0]'
                }`}
              >
                <Volume2 className="h-4 w-4" />
                <span>{playingKey === 'main' ? '재생 중' : '예시 듣기'}</span>
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#E2E6EC] bg-[#F8FAFC] p-5">
              <div>
                <p className="text-xs font-medium text-[#6B7280]">대표 예시 단어</p>
                <div className="mt-1.5 flex flex-wrap items-baseline gap-3">
                  <span className="font-display text-3xl font-bold text-[#111827]">
                    {currentItem.exampleWord}
                  </span>
                  <span className="ipa-text text-xl font-medium text-[#0B57D0]">
                    {currentItem.exampleIpa}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => playOne(currentItem.exampleWord, 'slow', 0.65)}
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#D1D5DB] bg-white px-3.5 py-2 text-xs font-semibold text-[#111827] hover:border-[#0B57D0] hover:text-[#0B57D0]"
                >
                  <Play className="h-3.5 w-3.5" />
                  <span>0.65x 느리게</span>
                </button>
              </div>
            </div>

            <div className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#374151]">
              <p>{currentItem.description}</p>
              <p className="rounded-lg bg-[#EFF5FF] px-4 py-3 text-[13px] font-medium text-[#1E3A8A]">
                핵심 팁: {currentItem.tip}
              </p>
            </div>
          </div>
        );
      }

      /* ---------------- STAGE 1: MINIMAL PAIR ---------------- */
      case 'minimal-pair': {
        return (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-medium text-[#6B7280]">
                {currentItem.leftSoundTag} vs {currentItem.rightSoundTag}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => playPairSequence(currentItem.leftWord, currentItem.rightWord)}
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#0B57D0] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0842A0]"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  <span>연속 비교 듣기</span>
                </button>
                <button
                  type="button"
                  onClick={() => startBlindTest(currentItem.leftWord, currentItem.rightWord)}
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-semibold text-[#111827] transition-colors hover:border-[#0B57D0] hover:text-[#0B57D0]"
                >
                  <Headphones className="h-3.5 w-3.5" />
                  <span>블라인드 판별</span>
                </button>
              </div>
            </div>

            {blindMode && (
              <div className="mt-4 rounded-xl border border-[#BFDBFE] bg-[#EFF5FF] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[#1E3A8A]">
                    {blindGuess === null
                      ? '방금 들린 단어를 선택하세요.'
                      : blindGuess === blindTarget
                        ? `정답! 들린 단어는 "${blindTarget === 'left' ? currentItem.leftWord : currentItem.rightWord}" 입니다.`
                        : `아쉬워요. 실제 소리는 "${blindTarget === 'left' ? currentItem.leftWord : currentItem.rightWord}" 입니다.`}
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        playOne(
                          blindTarget === 'left' ? currentItem.leftWord : currentItem.rightWord,
                          'blind'
                        )
                      }
                      className="cursor-pointer rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-[#0B57D0] hover:bg-[#DBEAFE]"
                    >
                      다시 듣기
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBlindMode(false);
                        setBlindGuess(null);
                      }}
                      className="cursor-pointer rounded-md px-2 py-1 text-xs font-medium text-[#4B5563] hover:text-[#111827]"
                    >
                      닫기
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {(['left', 'right'] as const).map((side) => {
                const isLeft = side === 'left';
                const word = isLeft ? currentItem.leftWord : currentItem.rightWord;
                const meaning = isLeft ? currentItem.leftMeaning : currentItem.rightMeaning;
                const soundTag = isLeft ? currentItem.leftSoundTag : currentItem.rightSoundTag;
                const ipa = isLeft ? currentItem.leftIpa : currentItem.rightIpa;
                const isPlayingThis = playingKey === side;
                const isCorrectPick = blindMode && blindGuess === side && side === blindTarget;
                const isWrongPick = blindMode && blindGuess === side && side !== blindTarget;

                return (
                  <div
                    key={side}
                    className={`flex flex-col justify-between rounded-xl border p-5 transition-colors ${
                      isCorrectPick
                        ? 'border-[#047857] bg-[#ECFDF5]'
                        : isWrongPick
                          ? 'border-[#B91C1C] bg-[#FEF2F2]'
                          : isPlayingThis
                            ? 'border-[#0B57D0] bg-[#EFF5FF]/60'
                            : 'border-[#E2E6EC] bg-white'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-xs font-bold ${
                            isLeft ? 'text-[#0B57D0]' : 'text-[#0F766E]'
                          }`}
                        >
                          {soundTag}
                        </span>
                        <span className="ipa-text text-xs text-[#6B7280]">{ipa}</span>
                      </div>

                      <div className="mt-3 flex items-baseline justify-between gap-2">
                        <h3 className="font-display text-3xl font-extrabold text-[#111827]">
                          {word}
                        </h3>
                        <span className="text-sm font-medium text-[#4B5563]">{meaning}</span>
                      </div>

                      <div className="mt-4">
                        <ArticulationSvg type={currentItem.articulationKey} side={side} />
                      </div>
                    </div>

                    <div className="mt-4 flex gap-2">
                      {blindMode && blindGuess === null ? (
                        <button
                          type="button"
                          onClick={() => setBlindGuess(side)}
                          className="inline-flex min-h-[40px] flex-1 cursor-pointer items-center justify-center rounded-lg bg-[#111827] px-3 text-xs font-semibold text-white hover:bg-[#1F2937]"
                        >
                          이 단어 선택
                        </button>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => playOne(word, side)}
                            className="inline-flex min-h-[40px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#F3F4F6] px-3 text-xs font-semibold text-[#111827] transition-colors hover:bg-[#0B57D0] hover:text-white"
                          >
                            <Play className="h-3.5 w-3.5" />
                            <span>듣기</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => playOne(word, side, 0.65)}
                            className="inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-lg border border-[#E2E6EC] px-3 text-xs font-medium text-[#4B5563] hover:border-[#0B57D0] hover:text-[#0B57D0]"
                          >
                            느리게
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="mt-5 rounded-lg bg-[#F8FAFC] px-4 py-3 text-[13px] leading-relaxed text-[#374151]">
              <strong className="font-semibold text-[#111827]">교정 포인트: </strong>
              {currentItem.contrastTip}
            </p>
          </div>
        );
      }

      /* ---------------- STAGE 2: STRESS PAIR ---------------- */
      case 'stress-pair': {
        const isNoun = stressTab === 'noun';
        const syllables = isNoun ? currentItem.nounSyllables : currentItem.verbSyllables;
        const stressIdx = isNoun ? currentItem.nounStressIndex : currentItem.verbStressIndex;
        const ipa = isNoun ? currentItem.nounIpa : currentItem.verbIpa;
        const meaning = isNoun ? currentItem.nounMeaning : currentItem.verbMeaning;
        const sentence = isNoun ? currentItem.nounSentence : currentItem.verbSentence;

        return (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-[#6B7280]">
                  명전동후 법칙 · {currentItem.basePronKo}
                </p>
                <h2 className="font-display mt-1 text-3xl font-extrabold text-[#111827]">
                  {currentItem.baseWord}
                </h2>
              </div>

              <div className="flex items-center gap-1 rounded-lg bg-[#F1F5F9] p-1">
                <button
                  type="button"
                  onClick={() => setStressTab('noun')}
                  className={`cursor-pointer whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    isNoun ? 'bg-white text-[#0B57D0] shadow-sm' : 'text-[#4B5563] hover:text-[#111827]'
                  }`}
                >
                  명사 (앞 강세)
                </button>
                <button
                  type="button"
                  onClick={() => setStressTab('verb')}
                  className={`cursor-pointer whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    !isNoun ? 'bg-white text-[#0B57D0] shadow-sm' : 'text-[#4B5563] hover:text-[#111827]'
                  }`}
                >
                  동사 (뒤 강세)
                </button>
              </div>
            </div>

            {/* Interactive Syllable Stress Blocks */}
            <div className="mt-6 rounded-xl border border-[#E2E6EC] bg-[#F8FAFC] p-6">
              <div className="flex items-end justify-center gap-4">
                {syllables.map((syl, idx) => {
                  const stressed = idx === stressIdx;
                  return (
                    <div key={idx} className="flex flex-col items-center">
                      <span
                        className={`mb-2 text-xs font-semibold ${
                          stressed ? 'text-[#0B57D0]' : 'text-[#9CA3AF]'
                        }`}
                      >
                        {stressed ? '강세 ↑' : '약하게'}
                      </span>
                      <div
                        className={`flex items-center justify-center rounded-xl border px-7 font-display font-extrabold transition-all duration-200 ${
                          stressed
                            ? 'h-24 border-[#0B57D0] bg-[#0B57D0] text-3xl text-white'
                            : 'h-14 border-[#D1D5DB] bg-white text-xl text-[#6B7280]'
                        }`}
                      >
                        {syl}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 text-center">
                <p className="ipa-text text-base font-medium text-[#0B57D0]">{ipa}</p>
                <p className="mt-1 text-sm font-semibold text-[#111827]">{meaning}</p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E2E6EC] bg-white p-4">
              <div>
                <p className="text-xs font-medium text-[#6B7280]">문장 속 강세 듣기</p>
                <p className="mt-1 text-base font-semibold text-[#111827]">{sentence}</p>
              </div>
              <button
                type="button"
                onClick={() => playOne(sentence, 'sentence')}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#0B57D0] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0842A0]"
              >
                <Volume2 className="h-3.5 w-3.5" />
                <span>예문 듣기</span>
              </button>
            </div>
          </div>
        );
      }

      /* ---------------- STAGE 2: VOWEL LENGTH ---------------- */
      case 'vowel-length': {
        return (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-medium text-[#6B7280]">
                {currentItem.pairType === 'i-pair'
                  ? '장모음 /iː/ vs 단모음 /ɪ/'
                  : '장모음 /uː/ vs 단모음 /ʊ/'}
              </p>
              <button
                type="button"
                onClick={() => playPairSequence(currentItem.longWord, currentItem.shortWord)}
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#0B57D0] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0842A0]"
              >
                <Volume2 className="h-3.5 w-3.5" />
                <span>길이 연속 비교</span>
              </button>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[#E2E6EC] bg-white p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#0B57D0]">장모음 (길게 · 긴장)</span>
                  <span className="ipa-text text-xs text-[#6B7280]">{currentItem.longIpa}</span>
                </div>
                <p className="font-display mt-3 text-4xl font-extrabold text-[#111827]">
                  {currentItem.longWord}
                </p>
                <p className="mt-1 text-sm font-medium text-[#4B5563]">{currentItem.longMeaning}</p>

                {/* Duration bar */}
                <div className="mt-5">
                  <p className="text-[11px] font-medium text-[#6B7280]">모음 유지 길이</p>
                  <div className="mt-1.5 h-3 w-full rounded-full bg-[#EEF2F6]">
                    <div className="h-full w-[92%] rounded-full bg-[#0B57D0]" />
                  </div>
                </div>
                <p className="mt-3 text-xs text-[#4B5563]">{currentItem.longHint}</p>

                <button
                  type="button"
                  onClick={() => playOne(currentItem.longWord, 'left')}
                  className="mt-4 inline-flex min-h-[40px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#F3F4F6] text-xs font-semibold text-[#111827] hover:bg-[#0B57D0] hover:text-white"
                >
                  <Play className="h-3.5 w-3.5" />
                  <span>길게 듣기</span>
                </button>
              </div>

              <div className="rounded-xl border border-[#E2E6EC] bg-white p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#0F766E]">단모음 (짧게 · 이완)</span>
                  <span className="ipa-text text-xs text-[#6B7280]">{currentItem.shortIpa}</span>
                </div>
                <p className="font-display mt-3 text-4xl font-extrabold text-[#111827]">
                  {currentItem.shortWord}
                </p>
                <p className="mt-1 text-sm font-medium text-[#4B5563]">{currentItem.shortMeaning}</p>

                {/* Duration bar */}
                <div className="mt-5">
                  <p className="text-[11px] font-medium text-[#6B7280]">모음 유지 길이</p>
                  <div className="mt-1.5 h-3 w-full rounded-full bg-[#EEF2F6]">
                    <div className="h-full w-[40%] rounded-full bg-[#0F766E]" />
                  </div>
                </div>
                <p className="mt-3 text-xs text-[#4B5563]">{currentItem.shortHint}</p>

                <button
                  type="button"
                  onClick={() => playOne(currentItem.shortWord, 'right')}
                  className="mt-4 inline-flex min-h-[40px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#F3F4F6] text-xs font-semibold text-[#111827] hover:bg-[#0F766E] hover:text-white"
                >
                  <Play className="h-3.5 w-3.5" />
                  <span>짧게 듣기</span>
                </button>
              </div>
            </div>
          </div>
        );
      }

      /* ---------------- STAGE 2: TH WORD ---------------- */
      case 'th-word': {
        return (
          <div>
            <p className="text-xs font-medium text-[#6B7280]">
              TH 발음 분류 · {currentItem.voiced ? '유성음 (ð)' : '무성음 (θ)'}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-4xl font-extrabold text-[#111827]">
                  {currentItem.word}
                </h2>
                <div className="mt-1.5 flex items-center gap-3">
                  <span className="ipa-text text-lg font-medium text-[#0B57D0]">
                    {currentItem.ipa}
                  </span>
                  <span className="text-sm text-[#4B5563]">{currentItem.meaning}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => playOne(currentItem.word, 'main')}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg bg-[#0B57D0] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0842A0]"
                >
                  <Volume2 className="h-4 w-4" />
                  <span>발음 듣기</span>
                </button>
                <button
                  type="button"
                  onClick={() => playOne(currentItem.word, 'slow', 0.65)}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#D1D5DB] bg-white px-3.5 py-2 text-xs font-semibold text-[#111827] hover:border-[#0B57D0]"
                >
                  <span>느리게</span>
                </button>
              </div>
            </div>

            <div className="mt-6">
              <ThVoicingDiagram voiced={currentItem.voiced} />
            </div>
            <p className="mt-4 rounded-lg bg-[#F8FAFC] px-4 py-3 text-[13px] text-[#374151]">
              <strong className="font-semibold text-[#111827]">연습 팁: </strong>
              {currentItem.hint}
            </p>
          </div>
        );
      }

      /* ---------------- STAGE 2: SILENT LETTER ---------------- */
      case 'silent-letter': {
        return (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-medium text-[#6B7280]">
                {currentItem.silentChar} 묵음 · {currentItem.pattern}
              </p>
              <button
                type="button"
                onClick={() => setShowSilentMask((v) => !v)}
                className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#D1D5DB] bg-white px-3 py-1.5 text-xs font-medium text-[#374151] hover:border-[#0B57D0]"
              >
                {showSilentMask ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                <span>{showSilentMask ? '묵음 표시 숨기기' : '묵음 표시 보기'}</span>
              </button>
            </div>

            <div className="mt-5 flex flex-col items-center rounded-xl border border-[#E2E6EC] bg-[#F8FAFC] px-6 py-8">
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {currentItem.word.split('').map((ch, idx) => {
                  const isSilent = currentItem.silentIndices.includes(idx);
                  return (
                    <div key={idx} className="flex flex-col items-center">
                      <span
                        className={`font-display flex h-16 w-12 items-center justify-center rounded-xl border text-3xl font-extrabold transition-all sm:h-20 sm:w-14 sm:text-4xl ${
                          isSilent && showSilentMask
                            ? 'border-dashed border-[#9CA3AF] bg-[#F3F4F6] text-[#9CA3AF] line-through'
                            : 'border-[#CBD5E1] bg-white text-[#111827]'
                        }`}
                      >
                        {ch}
                      </span>
                      <span className="mt-1.5 h-4 text-[11px] font-semibold text-[#B45309]">
                        {isSilent && showSilentMask ? '묵음' : ''}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 text-center">
                <p className="text-lg font-bold text-[#0B57D0]">
                  실제 발음: [{currentItem.pronKo}]
                </p>
                <p className="ipa-text mt-0.5 text-sm text-[#6B7280]">
                  {currentItem.ipa} · {currentItem.meaning}
                </p>
              </div>

              <div className="mt-5 flex gap-2">
                <button
                  type="button"
                  onClick={() => playOne(currentItem.word, 'main')}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg bg-[#0B57D0] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0842A0]"
                >
                  <Volume2 className="h-4 w-4" />
                  <span>발음 듣기</span>
                </button>
                <button
                  type="button"
                  onClick={() => playOne(currentItem.word, 'slow', 0.65)}
                  className="inline-flex min-h-[42px] cursor-pointer items-center rounded-lg border border-[#D1D5DB] bg-white px-4 py-2 text-xs font-semibold text-[#111827] hover:border-[#0B57D0]"
                >
                  0.65x 느리게
                </button>
              </div>
            </div>

            {currentItem.note && (
              <p className="mt-4 rounded-lg bg-[#FFFBEB] px-4 py-3 text-[13px] font-medium text-[#92400E]">
                참고: {currentItem.note}
              </p>
            )}
          </div>
        );
      }

      /* ---------------- STAGE 3: LINKING ---------------- */
      case 'linking': {
        const typeLabel =
          currentItem.linkingType === 'c-v'
            ? '자음 + 모음 연음'
            : currentItem.linkingType === 'c-c'
              ? '자음 + 자음 통합'
              : '모음 + 모음 글라이드 (W/Y)';

        return (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-medium text-[#6B7280]">
                {typeLabel} · {currentItem.meaningKo}
              </p>
              <div className="flex items-center gap-1 rounded-lg bg-[#F1F5F9] p-1">
                <button
                  type="button"
                  onClick={() => setShowNaturalMode(false)}
                  className={`cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    !showNaturalMode ? 'bg-white text-[#111827] shadow-sm' : 'text-[#4B5563]'
                  }`}
                >
                  또박또박
                </button>
                <button
                  type="button"
                  onClick={() => setShowNaturalMode(true)}
                  className={`cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    showNaturalMode ? 'bg-white text-[#0B57D0] shadow-sm' : 'text-[#4B5563]'
                  }`}
                >
                  자연스럽게 연음
                </button>
              </div>
            </div>

            {/* Interactive Linking Bridge Diagram */}
            <div className="mt-5 rounded-xl border border-[#E2E6EC] bg-[#F8FAFC] px-6 py-8 text-center">
              <div className="flex flex-wrap items-center justify-center gap-y-4">
                {currentItem.segments.map((seg, idx) => (
                  <React.Fragment key={idx}>
                    <span
                      className={`font-display text-3xl font-extrabold tracking-tight sm:text-5xl ${
                        seg.mutedEnd && showNaturalMode
                          ? 'text-[#9CA3AF] line-through decoration-2'
                          : 'text-[#111827]'
                      }`}
                    >
                      {seg.text}
                    </span>
                    {seg.bridgeAfter && showNaturalMode && (
                      <span className="mx-1.5 inline-flex flex-col items-center">
                        <span className="text-[11px] font-bold text-[#0B57D0]">
                          {seg.bridgeAfter}
                        </span>
                        <svg width="34" height="14" viewBox="0 0 34 14" aria-hidden="true">
                          <path
                            d="M 2 2 Q 17 14 32 2"
                            fill="none"
                            stroke="#0B57D0"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                    )}
                    {seg.bridgeAfter && !showNaturalMode && (
                      <span className="mx-2 text-2xl text-[#CBD5E1]" aria-hidden="true">
                        /
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-base">
                <span className={showNaturalMode ? 'text-[#9CA3AF] line-through' : 'font-bold text-[#111827]'}>
                  {currentItem.literalKo}
                </span>
                <ArrowRight className="h-4 w-4 text-[#9CA3AF]" />
                <span className={showNaturalMode ? 'text-2xl font-extrabold text-[#0B57D0]' : 'font-medium text-[#6B7280]'}>
                  {currentItem.linkedKo}
                </span>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => playOne(currentItem.phrase, 'main', showNaturalMode ? rate : 0.65)}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg bg-[#0B57D0] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0842A0]"
                >
                  <Volume2 className="h-4 w-4" />
                  <span>{showNaturalMode ? '자연스럽게 듣기' : '천천히 끊어 듣기'}</span>
                </button>
              </div>
            </div>

            <p className="mt-4 rounded-lg bg-[#EFF5FF] px-4 py-3 text-[13px] font-medium text-[#1E3A8A]">
              핵심 팁: {currentItem.tip}
            </p>
          </div>
        );
      }

      /* ---------------- STAGE 4: T TRANSFORM ---------------- */
      case 't-transform': {
        const badgeMap = {
          flap: 'Flap T · 부드럽게 굴림 (ɾ)',
          glottal: 'Glottal T · 성문 폐쇄 (ʔ)',
          'nt-drop': 'N + T 현상 · T 생략',
          'silent-st-ft': '고정 묵음 T · st / ft',
        };
        return (
          <div>
            <p className="text-xs font-semibold text-[#0B57D0]">{badgeMap[currentItem.transformType]}</p>

            <div className="mt-5 rounded-xl border border-[#E2E6EC] bg-[#F8FAFC] p-6 sm:p-8">
              <div className="flex flex-col items-center gap-5 sm:flex-row sm:justify-between">
                <div>
                  <h2 className="font-display text-4xl font-extrabold text-[#111827] sm:text-5xl">
                    {currentItem.word}
                  </h2>
                  <p className="ipa-text mt-2 text-lg font-medium text-[#0B57D0]">
                    {currentItem.ipa}
                  </p>
                  <p className="mt-1 text-sm text-[#4B5563]">{currentItem.meaning}</p>
                </div>

                <div className="flex items-center gap-4 rounded-xl border border-[#E2E6EC] bg-white px-5 py-4">
                  <div className="text-center">
                    <p className="text-[11px] font-medium text-[#6B7280]">철자대로</p>
                    <p className="mt-1 text-lg font-semibold text-[#9CA3AF] line-through">
                      {currentItem.literalKo}
                    </p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-[#0B57D0]" />
                  <div className="text-center">
                    <p className="text-[11px] font-semibold text-[#0B57D0]">원어민 소리</p>
                    <p className="mt-1 text-2xl font-extrabold text-[#111827]">
                      {currentItem.transformedKo}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => playOne(currentItem.word, 'main')}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg bg-[#0B57D0] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0842A0]"
                >
                  <Volume2 className="h-4 w-4" />
                  <span>원어민 속도 듣기</span>
                </button>
                <button
                  type="button"
                  onClick={() => playOne(currentItem.word, 'slow', 0.65)}
                  className="inline-flex min-h-[42px] cursor-pointer items-center rounded-lg border border-[#D1D5DB] bg-white px-4 py-2 text-xs font-semibold text-[#111827] hover:border-[#0B57D0]"
                >
                  0.65x 느리게
                </button>
              </div>
            </div>

            <p className="mt-4 rounded-lg bg-[#EFF5FF] px-4 py-3 text-[13px] font-medium text-[#1E3A8A]">
              발음 요령: {currentItem.tip}
            </p>
          </div>
        );
      }

      /* ---------------- STAGE 5: ASSIMILATION ---------------- */
      case 'assimilation': {
        return (
          <div>
            <p className="text-xs font-medium text-[#6B7280]">
              {currentItem.withinWord ? '한 단어 안 자음 충돌 융합' : '단어와 단어 사이 동화 현상'}
            </p>

            {/* Formula Visual Equation */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 rounded-xl border border-[#E2E6EC] bg-[#F8FAFC] px-4 py-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#CBD5E1] bg-white font-display text-2xl font-extrabold text-[#111827]">
                {currentItem.leftSound}
              </div>
              <span className="text-xl font-bold text-[#6B7280]">+</span>
              <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#CBD5E1] bg-white font-display text-2xl font-extrabold text-[#111827]">
                {currentItem.rightSound}
              </div>
              <ArrowRight className="mx-1 h-5 w-5 text-[#0B57D0]" />
              <div className="flex h-14 min-w-[76px] items-center justify-center rounded-xl bg-[#0B57D0] px-4 font-display text-2xl font-extrabold text-white">
                {currentItem.resultSound}
              </div>
              <span className="ml-1 text-sm font-semibold text-[#0B57D0]">
                ({currentItem.resultKo} 소리)
              </span>
            </div>

            <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-xl border border-[#E2E6EC] bg-white p-5 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-3xl font-extrabold text-[#111827]">
                  {currentItem.expression}
                </h2>
                <p className="mt-1.5 text-sm text-[#4B5563]">
                  {currentItem.meaning} ·{' '}
                  <span className="text-[#9CA3AF] line-through">{currentItem.literalKo}</span>{' '}
                  → <strong className="font-bold text-[#0B57D0]">{currentItem.fusedKo}</strong>
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => playOne(currentItem.expression, 'main')}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg bg-[#0B57D0] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0842A0]"
                >
                  <Volume2 className="h-4 w-4" />
                  <span>발음 듣기</span>
                </button>
                <button
                  type="button"
                  onClick={() => playOne(currentItem.expression, 'slow', 0.65)}
                  className="inline-flex min-h-[42px] cursor-pointer items-center rounded-lg border border-[#D1D5DB] bg-white px-3.5 py-2 text-xs font-semibold text-[#111827]"
                >
                  느리게
                </button>
              </div>
            </div>

            <p className="mt-4 rounded-lg bg-[#EFF5FF] px-4 py-3 text-[13px] font-medium text-[#1E3A8A]">
              핵심 팁: {currentItem.tip}
            </p>
          </div>
        );
      }

      /* ---------------- STAGE 6: SCHWA & DROPPING ---------------- */
      case 'reduction': {
        const typeTitle =
          currentItem.reductionType === 'word-schwa'
            ? '단어 속 모음 약화 (Schwa ə)'
            : currentItem.reductionType === 'function-word'
              ? '기능어 약화'
              : currentItem.reductionType === 'h-drop'
                ? 'H 소리 증발'
                : 'Th 소리 증발';
        return (
          <div>
            <p className="text-xs font-semibold text-[#0B57D0]">{typeTitle}</p>

            {/* Energy / Stress Rhythm Strip */}
            <div className="mt-5 rounded-xl border border-[#E2E6EC] bg-[#F8FAFC] px-5 py-8">
              <div className="flex flex-wrap items-end justify-center gap-2.5">
                {currentItem.tokens.map((tok, idx) => {
                  const isHigh = tok.stress === 'high';
                  const isSchwa = tok.stress === 'schwa';
                  const isDrop = tok.stress === 'drop';
                  return (
                    <div key={idx} className="flex flex-col items-center">
                      <div
                        className={`flex items-center justify-center rounded-xl border px-4 font-display font-bold transition-colors ${
                          isHigh
                            ? 'h-16 border-[#0B57D0] bg-[#0B57D0] text-2xl text-white'
                            : isSchwa
                              ? 'h-10 border-[#CBD5E1] bg-white text-base text-[#6B7280]'
                              : isDrop
                                ? 'h-10 border-dashed border-[#B45309] bg-[#FFFBEB] text-base text-[#B45309] line-through'
                                : 'h-12 border-[#D1D5DB] bg-white text-lg text-[#374151]'
                        }`}
                      >
                        {tok.text}
                      </div>
                      <span className="mt-1.5 text-[11px] font-medium text-[#6B7280]">
                        {isHigh ? '강세' : isSchwa ? '약화 ə' : isDrop ? '생략' : ''}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 text-center">
                <p className="text-sm text-[#4B5563]">
                  <span className="text-[#9CA3AF] line-through">
                    {currentItem.sentenceLiteralKo ?? currentItem.literalKo}
                  </span>{' '}
                  →{' '}
                  <strong className="text-xl font-extrabold text-[#0B57D0]">
                    {currentItem.sentenceReducedKo ?? currentItem.reducedKo}
                  </strong>
                </p>
                <p className="mt-1 text-xs text-[#6B7280]">{currentItem.meaning}</p>
              </div>

              <div className="mt-5 flex justify-center gap-2">
                <button
                  type="button"
                  onClick={() => playOne(currentItem.speakText, 'main')}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg bg-[#0B57D0] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0842A0]"
                >
                  <Volume2 className="h-4 w-4" />
                  <span>발음 듣기</span>
                </button>
                <button
                  type="button"
                  onClick={() => playOne(currentItem.speakText, 'slow', 0.65)}
                  className="inline-flex min-h-[42px] cursor-pointer items-center rounded-lg border border-[#D1D5DB] bg-white px-4 py-2 text-xs font-semibold text-[#111827]"
                >
                  느리게
                </button>
              </div>
            </div>

            <p className="mt-4 rounded-lg bg-[#EFF5FF] px-4 py-3 text-[13px] font-medium text-[#1E3A8A]">
              핵심 팁: {currentItem.tip}
            </p>
          </div>
        );
      }

      /* ---------------- STAGE 7: CONTRACTIONS ---------------- */
      case 'contraction': {
        return (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-medium text-[#6B7280]">
                {currentItem.tier === 'core'
                  ? '핵심 구어 축약'
                  : currentItem.tier === 'advanced'
                    ? '심화 축약 표현'
                    : '대명사 · 수량 축약'}
              </p>
              <div className="flex items-center gap-1 rounded-lg bg-[#F1F5F9] p-1">
                <button
                  type="button"
                  onClick={() => setShowNaturalMode(false)}
                  className={`cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold ${
                    !showNaturalMode ? 'bg-white text-[#111827] shadow-sm' : 'text-[#4B5563]'
                  }`}
                >
                  정자체 풀어서
                </button>
                <button
                  type="button"
                  onClick={() => setShowNaturalMode(true)}
                  className={`cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold ${
                    showNaturalMode ? 'bg-white text-[#0B57D0] shadow-sm' : 'text-[#4B5563]'
                  }`}
                >
                  원어민 축약형
                </button>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-[#E2E6EC] bg-[#F8FAFC] p-6">
              <div className="flex flex-wrap items-center justify-center gap-4 text-center sm:gap-6">
                <div>
                  <p className="text-[11px] font-medium text-[#6B7280]">풀어 쓴 표현</p>
                  <p className="font-display mt-1 text-2xl font-bold text-[#374151]">
                    {currentItem.formal}
                  </p>
                  <p className="mt-0.5 text-xs text-[#6B7280]">{currentItem.formalKo}</p>
                </div>
                <ArrowRight className="h-5 w-5 text-[#0B57D0]" />
                <div>
                  <p className="text-[11px] font-semibold text-[#0B57D0]">구어체 축약</p>
                  <p className="font-display mt-1 text-3xl font-extrabold text-[#0B57D0]">
                    {currentItem.contracted}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#111827]">
                    [{currentItem.contractedKo}]
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-[#E2E6EC] bg-white p-5">
                <p className="text-xs font-medium text-[#6B7280]">
                  {showNaturalMode ? '원어민 실전 회화 문장' : '원래 문장 구조'}
                </p>
                <p className="font-display mt-1.5 text-2xl font-bold text-[#111827]">
                  {showNaturalMode ? currentItem.sentenceSpoken : currentItem.sentenceFormal}
                </p>
                <p className="mt-1.5 text-sm text-[#4B5563]">{currentItem.sentenceMeaning}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      playOne(
                        currentItem.sentenceFormal,
                        'sentence',
                        showNaturalMode ? Math.max(rate, 1.0) : 0.72
                      )
                    }
                    className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg bg-[#0B57D0] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0842A0]"
                  >
                    <Volume2 className="h-4 w-4" />
                    <span>{showNaturalMode ? '자연스러운 속도로 듣기' : '천천히 문장 듣기'}</span>
                  </button>
                </div>
              </div>
            </div>

            <p className="mt-4 rounded-lg bg-[#EFF5FF] px-4 py-3 text-[13px] font-medium text-[#1E3A8A]">
              핵심 팁: {currentItem.tip}
            </p>
          </div>
        );
      }

      /* ---------------- STAGE 8: PHRASAL VERB ---------------- */
      case 'phrasal-verb': {
        return (
          <div>
            <p className="text-xs font-medium text-[#6B7280]">
              핵심 구동사 · {currentItem.groupTitle}
            </p>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-4xl font-extrabold text-[#111827]">
                  {currentItem.phrase}
                </h2>
                <p className="mt-1 text-base font-semibold text-[#0B57D0]">{currentItem.meaning}</p>
              </div>
              <button
                type="button"
                onClick={() => playOne(currentItem.phrase, 'main')}
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg bg-[#0B57D0] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0842A0]"
              >
                <Volume2 className="h-4 w-4" />
                <span>구동사 듣기</span>
              </button>
            </div>

            <div className="mt-5">
              <PhrasalVectorSvg item={currentItem} />
            </div>

            <div className="mt-5 space-y-2.5">
              <p className="text-xs font-semibold text-[#4B5563]">실전 예문 ({currentItem.examples.length}개)</p>
              {currentItem.examples.map((ex, idx) => (
                <div
                  key={idx}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E2E6EC] bg-white px-4 py-3.5"
                >
                  <div>
                    <p className="text-[15px] font-semibold text-[#111827]">{ex.en}</p>
                    <p className="mt-0.5 text-xs text-[#6B7280]">{ex.ko}</p>
                  </div>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => playOne(ex.en, `ex-${idx}`)}
                      className={`inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                        playingKey === `ex-${idx}`
                          ? 'bg-[#0B57D0] text-white'
                          : 'bg-[#F3F4F6] text-[#111827] hover:bg-[#0B57D0] hover:text-white'
                      }`}
                    >
                      <Play className="h-3 w-3" />
                      <span>듣기</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => playOne(ex.en, `ex-s-${idx}`, 0.68)}
                      className="inline-flex min-h-[36px] cursor-pointer items-center rounded-lg border border-[#E2E6EC] px-2.5 py-1.5 text-xs font-medium text-[#4B5563] hover:border-[#0B57D0]"
                    >
                      느리게
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      }
    }
  };

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6 sm:py-8">
      {/* Stage Rail Strip */}
      <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-2" role="tablist" aria-label="학습 단계 선택">
        {STAGES.map((st) => {
          const active = st.id === stageId;
          return (
            <button
              key={st.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectStage(st.id)}
              className={`shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                active
                  ? 'bg-[#0B57D0] text-white'
                  : 'border border-[#E2E6EC] bg-white text-[#4B5563] hover:border-[#0B57D0]/50 hover:text-[#111827]'
              }`}
            >
              {st.shortLabel} · {st.title}
            </button>
          );
        })}
      </div>

      {/* Stage Header & Audio Toolbar */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E6EC] pb-4">
        <div>
          <p className="text-xs font-medium text-[#6B7280]">
            {stageMeta.shortLabel} · 진도 {masteredInStage} / {allStageItems.length} 완료
          </p>
          <h1 className="font-display mt-0.5 text-2xl font-bold text-[#111827]">
            {stageMeta.title}
          </h1>
        </div>

        {/* Audio Preferences (US/UK + Speed) */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-lg border border-[#E2E6EC] bg-white p-1" role="group" aria-label="억양 선택">
            {(['en-US', 'en-GB'] as const).map((acc) => (
              <button
                key={acc}
                type="button"
                onClick={() => onUpdateAudioPrefs({ accent: acc })}
                className={`cursor-pointer whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                  accent === acc ? 'bg-[#111827] text-white' : 'text-[#4B5563] hover:text-[#111827]'
                }`}
              >
                {acc === 'en-US' ? '미국 (US)' : '영국 (UK)'}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 rounded-lg border border-[#E2E6EC] bg-white p-1" role="group" aria-label="재생 속도">
            {SPEED_OPTIONS.map((opt) => (
              <button
                key={opt.label}
                type="button"
                title={opt.hint}
                onClick={() => onUpdateAudioPrefs({ rate: opt.value })}
                className={`cursor-pointer whitespace-nowrap rounded-md px-2 py-1 text-xs font-medium tabular-nums transition-colors ${
                  Math.abs(rate - opt.value) < 0.04
                    ? 'bg-[#EFF5FF] font-semibold text-[#0B57D0]'
                    : 'text-[#4B5563] hover:text-[#111827]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Two-Zone Studio Grid */}
      <div className="mt-6 grid items-start gap-6 lg:grid-cols-12">
        {/* Left Interactive Stage (~68%) */}
        <div className="space-y-4 lg:col-span-8">
          <div className="rounded-2xl border border-[#E2E6EC] bg-white p-5 sm:p-7">
            {renderMainStageBody()}

            {/* Action Footer inside Stage Card */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#F1F5F9] pt-5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onToggleMastered(currentItem.id)}
                  className={`inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                    isMastered
                      ? 'bg-[#047857] text-white hover:bg-[#065F46]'
                      : 'border border-[#D1D5DB] bg-white text-[#111827] hover:border-[#047857] hover:text-[#047857]'
                  }`}
                >
                  <Check className="h-4 w-4" />
                  <span>{isMastered ? '학습 완료됨' : '완료 표시하기'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleBookmark(currentItem.id)}
                  className={`inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                    isBookmarked
                      ? 'border border-[#B45309]/40 bg-[#FFFBEB] text-[#B45309]'
                      : 'border border-[#E2E6EC] bg-white text-[#4B5563] hover:border-[#B45309] hover:text-[#B45309]'
                  }`}
                >
                  <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
                  <span>{isBookmarked ? '보관됨' : '보관함 저장'}</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={currentIndex === 0}
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#E2E6EC] bg-white text-[#374151] transition-colors hover:border-[#0B57D0] hover:text-[#0B57D0] disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="이전 항목"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <span className="px-1 text-xs font-medium text-[#6B7280] tabular-nums">
                  {currentIndex + 1} / {allStageItems.length}
                </span>
                <button
                  type="button"
                  onClick={goNext}
                  disabled={currentIndex === allStageItems.length - 1}
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#E2E6EC] bg-white text-[#374151] transition-colors hover:border-[#0B57D0] hover:text-[#0B57D0] disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="다음 항목"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Shadowing Recorder Bar */}
          <AudioRecorderBar targetText={primaryRecordTarget} accent={accent} rate={rate} />

          {/* Quiet voice info & Stage quiz prompt */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-1 text-xs text-[#6B7280]">
            <span>현재 음성: {voiceName || (accent === 'en-US' ? '미국 영어' : '영국 영어')}</span>
            <button
              type="button"
              onClick={() => onOpenQuiz(stageId)}
              className="inline-flex cursor-pointer items-center gap-1 font-semibold text-[#0B57D0] hover:underline"
            >
              <Headphones className="h-3.5 w-3.5" />
              <span>이 단계 퀴즈로 점검하기</span>
            </button>
          </div>
        </div>

        {/* Right Rule & Item Deck (~32%) */}
        <aside className="rounded-2xl border border-[#E2E6EC] bg-white lg:col-span-4">
          <div className="flex items-center justify-between border-b border-[#E2E6EC] p-4">
            <h2 className="text-sm font-bold text-[#111827]">단계 항목 목록</h2>
            <div className="flex items-center gap-1 rounded-md bg-[#F1F5F9] p-0.5">
              <button
                type="button"
                onClick={() => setFilterMode('all')}
                className={`cursor-pointer rounded px-2 py-1 text-[11px] font-semibold ${
                  filterMode === 'all' ? 'bg-white text-[#111827]' : 'text-[#6B7280]'
                }`}
              >
                전체
              </button>
              <button
                type="button"
                onClick={() => setFilterMode('todo')}
                className={`cursor-pointer rounded px-2 py-1 text-[11px] font-semibold ${
                  filterMode === 'todo' ? 'bg-white text-[#111827]' : 'text-[#6B7280]'
                }`}
              >
                미완료
              </button>
            </div>
          </div>

          <div className="max-h-[620px] overflow-y-auto p-3">
            {groups.map((grp) => {
              const filteredItems =
                filterMode === 'todo'
                  ? grp.items.filter((i) => !progress.masteredIds.includes(i.id))
                  : grp.items;
              if (filteredItems.length === 0) return null;

              return (
                <div key={grp.id} className="mb-4 last:mb-0">
                  <div className="px-2 pb-1.5 pt-1">
                    <p className="text-xs font-bold text-[#374151]">{grp.title}</p>
                    {grp.rule && (
                      <p className="mt-0.5 text-[11px] leading-snug text-[#6B7280]">
                        {grp.rule}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1">
                    {filteredItems.map((item) => {
                      const active = item.id === currentItem.id;
                      const done = progress.masteredIds.includes(item.id);
                      const saved = progress.bookmarkedIds.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => onSelectItem(item.id)}
                          className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-left transition-colors ${
                            active
                              ? 'bg-[#EFF5FF] text-[#0B57D0]'
                              : 'text-[#111827] hover:bg-[#F3F4F6]'
                          }`}
                        >
                          <div className="min-w-0">
                            <p className={`truncate text-sm font-semibold ${active ? 'text-[#0B57D0]' : 'text-[#111827]'}`}>
                              {item.displayText}
                            </p>
                            <p className="truncate text-[11px] text-[#6B7280]">
                              {item.meaningKo}
                            </p>
                          </div>
                          <div className="flex shrink-0 items-center gap-1.5">
                            {saved && <Bookmark className="h-3 w-3 fill-[#B45309] text-[#B45309]" />}
                            {done && <CheckCircle2 className="h-4 w-4 text-[#047857]" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
            {filterMode === 'todo' && masteredInStage === allStageItems.length && (
              <div className="px-4 py-10 text-center">
                <CheckCircle2 className="mx-auto h-8 w-8 text-[#047857]" />
                <p className="mt-2 text-sm font-bold text-[#111827]">이 단계를 모두 완료했어요</p>
                <p className="mt-1 text-xs text-[#6B7280]">듣기 퀴즈로 실력을 확인해 보세요.</p>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};

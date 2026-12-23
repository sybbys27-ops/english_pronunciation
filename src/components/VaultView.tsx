import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Play,
  Square,
  Trash2,
  Volume2,
} from 'lucide-react';
import { ALL_ITEMS, getStageMeta, STAGES } from '../data/curriculum';
import { StageId, StudyItem, UserProgress } from '../types/curriculum';
import { speakText, stopSpeaking } from '../utils/audio';

interface VaultViewProps {
  progress: UserProgress;
  onJumpToItem: (stageId: StageId, itemId: string) => void;
  onToggleBookmark: (itemId: string) => void;
  onResetAllProgress: () => void;
}

export const VaultView: React.FC<VaultViewProps> = ({
  progress,
  onJumpToItem,
  onToggleBookmark,
  onResetAllProgress,
}) => {
  const [tab, setTab] = useState<'bookmarked' | 'mastered'>('bookmarked');
  const [stageFilter, setStageFilter] = useState<'all' | StageId>('all');
  const [isLooping, setIsLooping] = useState(false);
  const [loopActiveId, setLoopActiveId] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const loopTokenRef = useRef(0);

  const items: StudyItem[] = useMemo(() => {
    const ids = tab === 'bookmarked' ? progress.bookmarkedIds : progress.masteredIds;
    const set = new Set(ids);
    return ALL_ITEMS.filter(
      (i) => set.has(i.id) && (stageFilter === 'all' || i.stageId === stageFilter)
    );
  }, [tab, progress.bookmarkedIds, progress.masteredIds, stageFilter]);

  const stopLoop = () => {
    loopTokenRef.current++;
    setIsLooping(false);
    setLoopActiveId(null);
    stopSpeaking();
  };

  const startLoop = async () => {
    if (items.length === 0) return;
    stopLoop();
    const myToken = loopTokenRef.current;
    setIsLooping(true);

    let idx = 0;
    while (loopTokenRef.current === myToken) {
      const target = items[idx % items.length];
      setLoopActiveId(target.id);
      await speakText(target.speakText, {
        accent: progress.audioPrefs.accent,
        rate: progress.audioPrefs.rate,
      });
      if (loopTokenRef.current !== myToken) break;
      await new Promise((r) => window.setTimeout(r, 750));
      idx++;
    }
  };

  return (
    <div className="mx-auto max-w-[1000px] px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E2E6EC] pb-5">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
            보관함
          </h1>
          <p className="mt-1.5 text-sm text-[#4B5563]">
            저장한 표현이나 완료한 항목을 모아 반복 재생하며 귀에 익힐 수 있습니다.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {!isLooping ? (
            <button
              type="button"
              disabled={items.length === 0}
              onClick={startLoop}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#0B57D0] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0842A0] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Play className="h-3.5 w-3.5" />
              <span>목록 반복 듣기</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={stopLoop}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#111827] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1F2937]"
            >
              <Square className="h-3 w-3 fill-current" />
              <span>반복 멈춤</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter Bar */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 rounded-lg bg-[#EEF2F6] p-1">
          <button
            type="button"
            onClick={() => {
              stopLoop();
              setTab('bookmarked');
            }}
            className={`cursor-pointer whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-semibold tabular-nums transition-colors ${
              tab === 'bookmarked' ? 'bg-white text-[#111827] shadow-sm' : 'text-[#4B5563]'
            }`}
          >
            저장한 표현 ({progress.bookmarkedIds.length})
          </button>
          <button
            type="button"
            onClick={() => {
              stopLoop();
              setTab('mastered');
            }}
            className={`cursor-pointer whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-semibold tabular-nums transition-colors ${
              tab === 'mastered' ? 'bg-white text-[#111827] shadow-sm' : 'text-[#4B5563]'
            }`}
          >
            완료한 항목 ({progress.masteredIds.length})
          </button>
        </div>

        <select
          value={stageFilter}
          onChange={(e) => {
            stopLoop();
            const val = e.target.value;
            if (val === 'all') setStageFilter('all');
            else if (val === 'alpha' || val === 'core') setStageFilter(val);
            else setStageFilter(Number(val) as StageId);
          }}
          aria-label="단계 필터"
          className="h-10 rounded-lg border border-[#D1D5DB] bg-white px-3 text-xs font-medium text-[#111827]"
        >
          <option value="all">모든 단계</option>
          {STAGES.map((st) => (
            <option key={st.id} value={st.id}>
              {st.shortLabel} · {st.title}
            </option>
          ))}
        </select>
      </div>

      {/* Item List */}
      <div className="mt-5 overflow-hidden rounded-2xl border border-[#E2E6EC] bg-white">
        {items.length === 0 ? (
          <div className="px-6 py-16 text-center">
            {tab === 'bookmarked' ? (
              <Bookmark className="mx-auto h-9 w-9 text-[#CBD5E1]" />
            ) : (
              <CheckCircle2 className="mx-auto h-9 w-9 text-[#CBD5E1]" />
            )}
            <p className="mt-3 text-base font-bold text-[#111827]">
              {tab === 'bookmarked'
                ? '저장한 표현이 아직 없습니다'
                : '완료 표시한 항목이 아직 없습니다'}
            </p>
            <p className="mt-1 text-xs text-[#6B7280]">
              {tab === 'bookmarked'
                ? '단계 학습에서 헷갈리는 단어·문장의 보관함 저장 버튼을 눌러 보세요.'
                : '연습을 마친 항목에 완료 표시를 하면 이곳에 자동으로 정리됩니다.'}
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-[#F1F5F9]">
            {items.map((item) => {
              const isPlayingThis = loopActiveId === item.id;
              return (
                <li
                  key={item.id}
                  className={`flex flex-wrap items-center justify-between gap-3 px-5 py-4 transition-colors ${
                    isPlayingThis ? 'bg-[#EFF5FF]' : 'hover:bg-[#F8FAFC]'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-[#6B7280]">
                      {getStageMeta(item.stageId).shortLabel} · {item.groupTitle}
                    </p>
                    <p className="font-display mt-0.5 text-base font-bold text-[#111827]">
                      {item.displayText}
                    </p>
                    <p className="text-xs text-[#4B5563]">{item.meaningKo}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        speakText(item.speakText, {
                          accent: progress.audioPrefs.accent,
                          rate: progress.audioPrefs.rate,
                        })
                      }
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-[#F3F4F6] text-[#111827] hover:bg-[#0B57D0] hover:text-white"
                      aria-label={`${item.displayText} 듣기`}
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                    {tab === 'bookmarked' && (
                      <button
                        type="button"
                        onClick={() => onToggleBookmark(item.id)}
                        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E2E6EC] text-[#B45309] hover:bg-[#FFFBEB]"
                        aria-label="보관함에서 제거"
                      >
                        <Bookmark className="h-4 w-4 fill-current" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        stopLoop();
                        onJumpToItem(item.stageId, item.id);
                      }}
                      className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-lg border border-[#E2E6EC] bg-white px-3 text-xs font-semibold text-[#111827] hover:border-[#0B57D0] hover:text-[#0B57D0]"
                    >
                      <span>학습</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Inline Safe Progress Reset */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E2E6EC] bg-white px-5 py-4">
        <div>
          <p className="text-xs font-semibold text-[#374151]">학습 기록 관리</p>
          <p className="mt-0.5 text-xs text-[#6B7280]">
            모든 진도, 보관함, 퀴즈 기록은 현재 브라우저에 저장됩니다.
          </p>
        </div>

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#E2E6EC] px-3.5 py-2 text-xs font-medium text-[#6B7280] hover:border-[#B91C1C] hover:text-[#B91C1C]"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>기록 초기화</span>
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-[#B91C1C]">정말 삭제할까요?</span>
            <button
              type="button"
              onClick={() => {
                stopLoop();
                onResetAllProgress();
                setConfirmReset(false);
              }}
              className="cursor-pointer rounded-lg bg-[#B91C1C] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#991B1B]"
            >
              초기화 확인
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="cursor-pointer rounded-lg border border-[#D1D5DB] bg-white px-3 py-1.5 text-xs font-medium text-[#374151]"
            >
              취소
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

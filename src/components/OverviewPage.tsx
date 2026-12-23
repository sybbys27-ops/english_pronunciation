import React from 'react';
import { ArrowRight, CheckCircle2, Headphones, BookOpen, Bookmark } from 'lucide-react';
import { ALL_ITEMS, getItemsByStage, STAGES } from '../data/curriculum';
import { StageId, UserProgress } from '../types/curriculum';

interface OverviewPageProps {
  progress: UserProgress;
  onSelectStage: (stageId: StageId) => void;
  onOpenQuiz: (scope?: 'all' | StageId) => void;
  onOpenVault: () => void;
  onResumeStudy: () => void;
}

export const OverviewPage: React.FC<OverviewPageProps> = ({
  progress,
  onSelectStage,
  onOpenQuiz,
  onOpenVault,
  onResumeStudy,
}) => {
  const totalItems = ALL_ITEMS.length;
  const masteredCount = progress.masteredIds.length;
  const overallPercent = totalItems > 0 ? Math.round((masteredCount / totalItems) * 100) : 0;
  const quizAccuracy =
    progress.quizStats.totalAnswered > 0
      ? Math.round((progress.quizStats.totalCorrect / progress.quizStats.totalAnswered) * 100)
      : 0;

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-10">
      {/* Hero Banner Split */}
      <section className="relative overflow-hidden rounded-2xl border border-[#E2E6EC] bg-[#EEF2F7]">
        <div className="grid items-stretch lg:grid-cols-12">
          {/* Left Copy */}
          <div className="relative z-10 flex flex-col justify-center p-7 sm:p-10 lg:col-span-7 lg:p-12">
            <p className="text-xs font-semibold text-[#0B57D0]">
              0단계 입문 가이드 · 1~8단계 실전 발음 로드맵
            </p>
            <h1 className="font-display mt-3 max-w-xl text-balance text-3xl font-extrabold leading-[1.2] tracking-tight text-[#111827] sm:text-4xl lg:text-[42px]">
              원어민의 소리가 들리고<br />입에 붙는 8단계 영어 발음
            </h1>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[#4B5563]">
              발음 기호부터 최소 대립쌍, 강세·묵음, 연음, T 변신, 동화 현상,
              슈와 약화, 회화 축약형, 핵심 구동사까지 직접 듣고 따라 녹음하며 체계적으로 익혀 보세요.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onResumeStudy}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#0B57D0] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0842A0]"
              >
                <span>{masteredCount > 0 ? '학습 이어가기' : '첫 단계 시작하기'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenQuiz('all')}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-semibold text-[#111827] transition-colors hover:border-[#0B57D0] hover:text-[#0B57D0]"
              >
                <Headphones className="h-4 w-4" />
                <span>듣기 퀴즈 풀기</span>
              </button>
            </div>
          </div>

          {/* Right Studio Photograph */}
          <div className="relative min-h-[220px] lg:col-span-5 lg:min-h-full">
            <img
              src="/src/assets/images/hero_acoustic_studio_1798002064302.jpg"
              alt="소리결 음향 스튜디오 아크릴 음파 패널"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-right"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#EEF2F7] via-[#EEF2F7]/20 to-transparent lg:w-1/3"
              aria-hidden="true"
            />
          </div>
        </div>
      </section>

      {/* 4-Column Progress Summary Strip */}
      <section
        className="mt-6 grid grid-cols-2 divide-y divide-[#E2E6EC] overflow-hidden rounded-2xl border border-[#E2E6EC] bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0"
        aria-label="학습 현황 요약"
      >
        <div className="p-5 sm:p-6">
          <p className="text-xs font-medium text-[#6B7280]">전체 학습률</p>
          <p className="font-display mt-2 text-2xl font-bold text-[#111827] tabular-nums">
            {overallPercent}%
          </p>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
            <div
              className="h-full rounded-full bg-[#0B57D0] transition-all duration-300"
              style={{ width: `${overallPercent}%` }}
            />
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <p className="text-xs font-medium text-[#6B7280]">완료한 항목</p>
          <p className="font-display mt-2 text-2xl font-bold text-[#111827] tabular-nums">
            {masteredCount}
            <span className="ml-1 text-sm font-medium text-[#6B7280]">/ {totalItems}</span>
          </p>
          <p className="mt-2 flex items-center gap-1 text-xs text-[#6B7280]">
            <CheckCircle2 className="h-3.5 w-3.5 text-[#047857]" />
            <span>11개 모듈 전체 수록</span>
          </p>
        </div>

        <div className="p-5 sm:p-6">
          <p className="text-xs font-medium text-[#6B7280]">퀴즈 정답률</p>
          <p className="font-display mt-2 text-2xl font-bold text-[#111827] tabular-nums">
            {progress.quizStats.totalAnswered > 0 ? `${quizAccuracy}%` : '—'}
          </p>
          <p className="mt-2 text-xs text-[#6B7280] tabular-nums">
            {progress.quizStats.totalAnswered > 0
              ? `${progress.quizStats.totalAnswered}문제 풀이 · 최고 연속 ${progress.quizStats.bestStreak}`
              : '아직 풀이 기록 없음'}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenVault}
          className="cursor-pointer p-5 text-left transition-colors hover:bg-[#F8FAFC] sm:p-6"
        >
          <p className="text-xs font-medium text-[#6B7280]">저장한 표현</p>
          <p className="font-display mt-2 text-2xl font-bold text-[#111827] tabular-nums">
            {progress.bookmarkedIds.length}
            <span className="ml-1 text-sm font-medium text-[#6B7280]">개</span>
          </p>
          <p className="mt-2 flex items-center gap-1 text-xs font-medium text-[#0B57D0]">
            <Bookmark className="h-3.5 w-3.5" />
            <span>보관함 열기</span>
          </p>
        </button>
      </section>

      {/* Curriculum Roadmap */}
      <section className="mt-10" aria-labelledby="roadmap-heading">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E2E6EC] pb-4">
          <div>
            <h2
              id="roadmap-heading"
              className="font-display text-2xl font-bold tracking-tight text-[#111827]"
            >
              전체 커리큘럼
            </h2>
            <p className="mt-1 text-sm text-[#4B5563]">
              입문 기호(0단계)부터 순서대로 따라가거나, 필요한 단계를 바로 선택해 집중 연습할 수 있습니다.
            </p>
          </div>
          <p className="flex items-center gap-1.5 text-xs text-[#6B7280]">
            <BookOpen className="h-3.5 w-3.5" />
            <span>총 {totalItems}개 단어·표현·예문</span>
          </p>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {STAGES.map((stage) => {
            const stageItems = getItemsByStage(stage.id);
            const doneCount = stageItems.filter((item) =>
              progress.masteredIds.includes(item.id)
            ).length;
            const pct =
              stageItems.length > 0 ? Math.round((doneCount / stageItems.length) * 100) : 0;
            const isComplete = stageItems.length > 0 && doneCount === stageItems.length;
            const isLast = progress.lastStageId === stage.id;

            return (
              <div
                key={stage.id}
                className={`group flex flex-col justify-between rounded-xl border bg-white p-5 transition-colors hover:border-[#0B57D0]/60 ${
                  isLast ? 'border-[#0B57D0]/50' : 'border-[#E2E6EC]'
                }`}
              >
                <div>
                  {/* Quiet unboxed metadata line */}
                  <div className="flex items-center justify-between gap-2 text-xs text-[#6B7280]">
                    <div className="flex items-center gap-1.5">
                      <span className="font-semibold text-[#0B57D0]">{stage.shortLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{stage.focusTag}</span>
                      <span aria-hidden="true">·</span>
                      <span>{stage.durationHint}</span>
                    </div>
                    {isComplete && (
                      <span className="inline-flex items-center gap-1 font-semibold text-[#047857]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        완료
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2.5 text-lg font-bold text-[#111827] transition-colors group-hover:text-[#0B57D0]">
                    {stage.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-[#4B5563]">
                    {stage.subtitle}
                  </p>
                  <p className="mt-3 text-[13px] leading-relaxed text-[#6B7280]">
                    {stage.summary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#F1F5F9]">
                  <div className="flex items-center justify-between text-xs text-[#6B7280] tabular-nums">
                    <span>진도 {doneCount} / {stageItems.length}</span>
                    <span className="font-semibold text-[#111827]">{pct}%</span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#EEF2F6]">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        isComplete ? 'bg-[#047857]' : 'bg-[#0B57D0]'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectStage(stage.id)}
                      className="inline-flex min-h-[38px] flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#F3F4F6] px-3 py-2 text-xs font-semibold text-[#111827] transition-colors hover:bg-[#0B57D0] hover:text-white"
                    >
                      <span>{doneCount > 0 && !isComplete ? '이어서 학습' : '학습하기'}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenQuiz(stage.id)}
                      className="inline-flex min-h-[38px] cursor-pointer items-center justify-center whitespace-nowrap rounded-lg border border-[#E2E6EC] px-3 py-2 text-xs font-medium text-[#4B5563] transition-colors hover:border-[#0B57D0] hover:text-[#0B57D0]"
                    >
                      퀴즈
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

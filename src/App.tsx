/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { getItemsByStage } from './data/curriculum';
import { AccentType, AppView, StageId, UserProgress } from './types/curriculum';
import { stopSpeaking } from './utils/audio';
import { clearProgress, loadProgress, saveProgress } from './utils/storage';
import { TopBar } from './components/TopBar';
import { OverviewPage } from './components/OverviewPage';
import { StageStudio } from './components/StageStudio';
import { QuizView } from './components/QuizView';
import { VaultView } from './components/VaultView';

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [activeView, setActiveView] = useState<AppView>('overview');
  const [activeStageId, setActiveStageId] = useState<StageId>(() => progress.lastStageId);
  const [activeItemId, setActiveItemId] = useState<string | null>(
    () => progress.lastItemIdByStage[progress.lastStageId] ?? null
  );
  const [quizScope, setQuizScope] = useState<'all' | StageId>('all');

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const navigate = (view: AppView) => {
    stopSpeaking();
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectStage = (stageId: StageId, specificItemId?: string) => {
    stopSpeaking();
    const stageItems = getItemsByStage(stageId);
    const savedId = progress.lastItemIdByStage[stageId];
    const resolvedItemId =
      specificItemId && stageItems.some((i) => i.id === specificItemId)
        ? specificItemId
        : savedId && stageItems.some((i) => i.id === savedId)
          ? savedId
          : stageItems[0]?.id ?? null;

    setActiveStageId(stageId);
    setActiveItemId(resolvedItemId);
    setProgress((prev) => ({
      ...prev,
      lastStageId: stageId,
      lastItemIdByStage: resolvedItemId
        ? { ...prev.lastItemIdByStage, [stageId]: resolvedItemId }
        : prev.lastItemIdByStage,
    }));
    setActiveView('studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectItem = (itemId: string) => {
    setActiveItemId(itemId);
    setProgress((prev) => ({
      ...prev,
      lastStageId: activeStageId,
      lastItemIdByStage: { ...prev.lastItemIdByStage, [activeStageId]: itemId },
    }));
  };

  const handleResumeStudy = () => {
    const stageId = progress.lastStageId;
    const stageItems = getItemsByStage(stageId);
    const nextTodo = stageItems.find((i) => !progress.masteredIds.includes(i.id));
    handleSelectStage(stageId, progress.lastItemIdByStage[stageId] ?? nextTodo?.id);
  };

  const handleToggleMastered = (itemId: string) => {
    setProgress((prev) => {
      const exists = prev.masteredIds.includes(itemId);
      return {
        ...prev,
        masteredIds: exists
          ? prev.masteredIds.filter((id) => id !== itemId)
          : [...prev.masteredIds, itemId],
      };
    });
  };

  const handleToggleBookmark = (itemId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedIds.includes(itemId);
      return {
        ...prev,
        bookmarkedIds: exists
          ? prev.bookmarkedIds.filter((id) => id !== itemId)
          : [...prev.bookmarkedIds, itemId],
      };
    });
  };

  const handleUpdateAudioPrefs = (prefs: { accent?: AccentType; rate?: number }) => {
    setProgress((prev) => ({
      ...prev,
      audioPrefs: {
        accent: prefs.accent ?? prev.audioPrefs.accent,
        rate: prefs.rate ?? prev.audioPrefs.rate,
      },
    }));
  };

  const handleRecordQuizAnswer = (correct: boolean, itemId: string) => {
    setProgress((prev) => {
      const nextStreak = correct ? prev.quizStats.currentStreak + 1 : 0;
      const mastered =
        correct && !prev.masteredIds.includes(itemId)
          ? [...prev.masteredIds, itemId]
          : prev.masteredIds;
      return {
        ...prev,
        masteredIds: mastered,
        quizStats: {
          totalAnswered: prev.quizStats.totalAnswered + 1,
          totalCorrect: prev.quizStats.totalCorrect + (correct ? 1 : 0),
          currentStreak: nextStreak,
          bestStreak: Math.max(prev.quizStats.bestStreak, nextStreak),
        },
      };
    });
  };

  const handleOpenQuiz = (scope: 'all' | StageId = 'all') => {
    stopSpeaking();
    setQuizScope(scope);
    setActiveView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetAll = () => {
    const fresh = clearProgress();
    setProgress(fresh);
    setActiveStageId(1);
    setActiveItemId(null);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F7F9] text-[#111827]">
      <TopBar
        activeView={activeView}
        onNavigate={navigate}
        onResumeStudy={handleResumeStudy}
        hasStarted={progress.masteredIds.length > 0}
      />

      <main className="flex-1">
        {activeView === 'overview' && (
          <OverviewPage
            progress={progress}
            onSelectStage={(sid) => handleSelectStage(sid)}
            onOpenQuiz={handleOpenQuiz}
            onOpenVault={() => navigate('vault')}
            onResumeStudy={handleResumeStudy}
          />
        )}

        {activeView === 'studio' && (
          <StageStudio
            stageId={activeStageId}
            activeItemId={activeItemId}
            progress={progress}
            onSelectStage={(sid) => handleSelectStage(sid)}
            onSelectItem={handleSelectItem}
            onToggleMastered={handleToggleMastered}
            onToggleBookmark={handleToggleBookmark}
            onUpdateAudioPrefs={handleUpdateAudioPrefs}
            onOpenQuiz={(sid) => handleOpenQuiz(sid)}
          />
        )}

        {activeView === 'quiz' && (
          <QuizView
            initialScope={quizScope}
            progress={progress}
            onRecordAnswer={handleRecordQuizAnswer}
            onJumpToItem={(sid, iid) => handleSelectStage(sid, iid)}
          />
        )}

        {activeView === 'vault' && (
          <VaultView
            progress={progress}
            onJumpToItem={(sid, iid) => handleSelectStage(sid, iid)}
            onToggleBookmark={handleToggleBookmark}
            onResetAllProgress={handleResetAll}
          />
        )}
      </main>

      <footer className="mt-12 border-t border-[#E2E6EC] bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-4 py-5 text-xs text-[#6B7280] sm:px-6">
          <span className="font-semibold text-[#111827]">소리결</span>
          <span>0단계 발음 기호 · 1~8단계 영어 발음 커리큘럼 · 브라우저 음성 엔진 사용</span>
        </div>
      </footer>
    </div>
  );
}

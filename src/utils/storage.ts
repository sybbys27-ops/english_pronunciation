import { StageId, UserProgress } from '../types/curriculum';

const STORAGE_KEY = 'sorigyeol_pronunciation_progress_v1';

export const DEFAULT_PROGRESS: UserProgress = {
  masteredIds: [],
  bookmarkedIds: [],
  lastStageId: 1,
  lastItemIdByStage: {},
  quizStats: {
    totalAnswered: 0,
    totalCorrect: 0,
    bestStreak: 0,
    currentStreak: 0,
  },
  audioPrefs: {
    accent: 'en-US',
    rate: 0.95,
  },
};

export function loadProgress(): UserProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      masteredIds: Array.isArray(parsed.masteredIds) ? parsed.masteredIds : [],
      bookmarkedIds: Array.isArray(parsed.bookmarkedIds) ? parsed.bookmarkedIds : [],
      lastStageId:
        parsed.lastStageId === 'alpha' || parsed.lastStageId === 'core'
          ? parsed.lastStageId
          : typeof parsed.lastStageId === 'number' && parsed.lastStageId >= 0 && parsed.lastStageId <= 8
            ? (parsed.lastStageId as StageId)
            : 1,
      lastItemIdByStage: parsed.lastItemIdByStage ?? {},
      quizStats: {
        totalAnswered: parsed.quizStats?.totalAnswered ?? 0,
        totalCorrect: parsed.quizStats?.totalCorrect ?? 0,
        bestStreak: parsed.quizStats?.bestStreak ?? 0,
        currentStreak: parsed.quizStats?.currentStreak ?? 0,
      },
      audioPrefs: {
        accent: parsed.audioPrefs?.accent === 'en-GB' ? 'en-GB' : 'en-US',
        rate:
          typeof parsed.audioPrefs?.rate === 'number'
            ? Math.min(1.25, Math.max(0.55, parsed.audioPrefs.rate))
            : 0.95,
      },
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore storage quota errors
  }
}

export function clearProgress(): UserProgress {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }
  return DEFAULT_PROGRESS;
}

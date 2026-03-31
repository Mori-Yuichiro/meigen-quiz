import { create } from 'zustand';
import type { ScoreRecord } from '../models/QuizResult';
import type { QuizCategory } from '../models/Quote';
import { LOCAL_STORAGE_KEYS, getRank } from '../constants/appConstants';

interface ScoreState {
  records: ScoreRecord[];
  addRecord: (category: QuizCategory, score: number, total: number) => void;
  loadFromStorage: () => void;
  clearRecords: () => void;
}

const saveToStorage = (records: ScoreRecord[]) => {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEYS.SCORES, JSON.stringify(records));
  } catch {}
};

export const useScoreStore = create<ScoreState>((set, get) => ({
  records: [],

  addRecord: (category, score, total) => {
    const rank = getRank(score).rank;
    const record: ScoreRecord = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      category,
      score,
      totalQuestions: total,
      rank,
      completedAt: new Date().toISOString(),
    };
    const updated = [record, ...get().records].slice(0, 50);
    set({ records: updated });
    saveToStorage(updated);
  },

  loadFromStorage: () => {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEYS.SCORES);
      if (raw) {
        set({ records: JSON.parse(raw) as ScoreRecord[] });
      }
    } catch {}
  },

  clearRecords: () => {
    try {
      localStorage.removeItem(LOCAL_STORAGE_KEYS.SCORES);
    } catch {}
    set({ records: [] });
  },
}));

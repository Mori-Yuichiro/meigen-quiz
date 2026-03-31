import type { QuizCategory } from '../models/Quote';

export const QUIZ_QUESTION_COUNT = 10;

export const CATEGORIES: QuizCategory[] = [
  'すべて',
  '努力',
  '愛',
  '人生',
  '成功',
  '哲学',
];

export const CATEGORY_LABELS: Record<QuizCategory, string> = {
  すべて: 'すべてミックス',
  努力: '努力',
  愛: '愛',
  人生: '人生',
  成功: '成功',
  哲学: '哲学',
};

export const CATEGORY_EMOJIS: Record<QuizCategory, string> = {
  すべて: '🌟',
  努力: '💪',
  愛: '❤️',
  人生: '🌱',
  成功: '🏆',
  哲学: '🤔',
};

export const RANK_CONFIG = [
  { min: 10, rank: '名言マスター', emoji: '👑', color: 'text-yellow-500' },
  { min: 7, rank: '博識', emoji: '🌟', color: 'text-blue-500' },
  { min: 5, rank: '勉強家', emoji: '📚', color: 'text-green-500' },
  { min: 3, rank: '名言入門者', emoji: '🌱', color: 'text-orange-500' },
  { min: 0, rank: 'もう一度挑戦', emoji: '🔄', color: 'text-red-500' },
] as const;

export const getRank = (score: number): (typeof RANK_CONFIG)[number] => {
  return RANK_CONFIG.find((r) => score >= r.min) ?? RANK_CONFIG[RANK_CONFIG.length - 1];
};

export const LOCAL_STORAGE_KEYS = {
  SCORES: 'meigen-quiz-scores',
  FAVORITES: 'meigen-quiz-favorites',
} as const;

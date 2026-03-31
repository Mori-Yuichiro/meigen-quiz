import type { Quote, QuizCategory } from './Quote';

export interface QuizQuestion {
  quote: Quote;
  choices: string[];
  correctAnswer: string;
}

export interface QuizAnswer {
  question: QuizQuestion;
  selectedAnswer: string | null;
  isCorrect: boolean;
}

export interface QuizSession {
  id: string;
  category: QuizCategory;
  questions: QuizQuestion[];
  answers: QuizAnswer[];
  score: number;
  totalQuestions: number;
  completedAt: string;
}

export interface ScoreRecord {
  id: string;
  category: QuizCategory;
  score: number;
  totalQuestions: number;
  rank: string;
  completedAt: string;
}

export type QuizRank =
  | '名言マスター'
  | '博識'
  | '勉強家'
  | '名言入門者'
  | 'もう一度挑戦';

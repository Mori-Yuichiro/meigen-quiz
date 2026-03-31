import { create } from 'zustand';
import type { QuizQuestion, QuizAnswer } from '../models/QuizResult';
import type { QuizCategory } from '../models/Quote';
import { quotesData, getQuotesByCategory } from '../data/quotesData';
import { QUIZ_QUESTION_COUNT } from '../constants/appConstants';

interface QuizState {
  category: QuizCategory;
  questions: QuizQuestion[];
  currentIndex: number;
  answers: QuizAnswer[];
  phase: 'idle' | 'answering' | 'feedback' | 'finished';
  selectedAnswer: string | null;

  startQuiz: (category: QuizCategory) => void;
  selectAnswer: (answer: string) => void;
  nextQuestion: () => void;
  resetQuiz: () => void;
}

const shuffle = <T>(arr: T[]): T[] => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const buildQuestions = (category: QuizCategory): QuizQuestion[] => {
  const pool = getQuotesByCategory(category === 'すべて' ? 'all' : category);
  const allPersons = [...new Set(quotesData.map((q) => q.person))];
  const selected = shuffle(pool).slice(0, QUIZ_QUESTION_COUNT);

  return selected.map((quote) => {
    const wrongPersons = shuffle(allPersons.filter((p) => p !== quote.person)).slice(0, 3);
    const choices = shuffle([quote.person, ...wrongPersons]);
    return {
      quote,
      choices,
      correctAnswer: quote.person,
    };
  });
};

export const useQuizStore = create<QuizState>((set, get) => ({
  category: 'すべて',
  questions: [],
  currentIndex: 0,
  answers: [],
  phase: 'idle',
  selectedAnswer: null,

  startQuiz: (category) => {
    const questions = buildQuestions(category);
    set({
      category,
      questions,
      currentIndex: 0,
      answers: [],
      phase: 'answering',
      selectedAnswer: null,
    });
  },

  selectAnswer: (answer) => {
    const { questions, currentIndex } = get();
    const current = questions[currentIndex];
    if (!current) return;
    const isCorrect = answer === current.correctAnswer;
    set({ selectedAnswer: answer, phase: 'feedback' });
    set((state) => ({
      answers: [
        ...state.answers,
        { question: current, selectedAnswer: answer, isCorrect },
      ],
    }));
  },

  nextQuestion: () => {
    const { currentIndex, questions } = get();
    const next = currentIndex + 1;
    if (next >= questions.length) {
      set({ phase: 'finished' });
    } else {
      set({ currentIndex: next, phase: 'answering', selectedAnswer: null });
    }
  },

  resetQuiz: () => {
    set({
      category: 'すべて',
      questions: [],
      currentIndex: 0,
      answers: [],
      phase: 'idle',
      selectedAnswer: null,
    });
  },
}));

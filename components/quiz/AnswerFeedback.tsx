'use client';

import { motion, AnimatePresence } from 'framer-motion';
import type { QuizAnswer } from '../../models/QuizResult';

interface Props {
  answer: QuizAnswer;
  onNext: () => void;
  isLast: boolean;
}

export default function AnswerFeedback({ answer, onNext, isLast }: Props) {
  const { isCorrect, question } = answer;

  return (
    <AnimatePresence>
      <motion.div
        key="feedback"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
        className={`rounded-2xl p-5 border-2 ${
          isCorrect
            ? 'bg-green-50 dark:bg-green-950 border-green-400'
            : 'bg-red-50 dark:bg-red-950 border-red-400'
        }`}
      >
        <p className={`text-xl font-bold mb-2 ${isCorrect ? 'text-green-700 dark:text-green-300' : 'text-red-700 dark:text-red-300'}`}>
          {isCorrect ? '🎉 正解！' : '😢 不正解…'}
        </p>

        {!isCorrect && (
          <div className="mb-3">
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">
              正解は <span className="font-bold text-gray-900 dark:text-white">{question.correctAnswer}</span> です。
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              {question.quote.personProfile}
            </p>
          </div>
        )}

        <button
          onClick={onNext}
          className="mt-3 w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold text-sm transition-colors"
        >
          {isLast ? '結果を見る →' : '次の問題へ →'}
        </button>
      </motion.div>
    </AnimatePresence>
  );
}

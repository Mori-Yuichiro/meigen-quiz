'use client';

import { useEffect, useCallback } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuizStore } from '../../../store/quizStore';
import { useScoreStore } from '../../../store/scoreStore';
import QuizProgressBar from '../../../components/quiz/QuizProgressBar';
import ChoiceButton from '../../../components/quiz/ChoiceButton';
import AnswerFeedback from '../../../components/quiz/AnswerFeedback';
import type { QuizCategory } from '../../../models/Quote';

export default function QuizPage() {
  const router = useRouter();
  const params = useParams();
  const category = decodeURIComponent(params.category as string) as QuizCategory;

  const {
    questions, currentIndex, answers, phase,
    selectedAnswer, startQuiz, selectAnswer, nextQuestion, resetQuiz,
  } = useQuizStore();
  const { addRecord, loadFromStorage } = useScoreStore();

  useEffect(() => {
    loadFromStorage();
    startQuiz(category);
    return () => resetQuiz();
  }, [category]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleFinish = useCallback(() => {
    const score = answers.filter((a) => a.isCorrect).length;
    addRecord(category, score, questions.length);
    router.push('/quiz/result');
  }, [answers, questions.length, category, addRecord, router]);

  useEffect(() => {
    if (phase === 'finished') {
      handleFinish();
    }
  }, [phase, handleFinish]);

  if (questions.length === 0 || phase === 'idle') {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-gray-400">読み込み中…</p>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];
  const currentAnswer = answers[answers.length - 1];
  const isLast = currentIndex === questions.length - 1;

  return (
    <div className="max-w-lg mx-auto py-4">
      <QuizProgressBar current={currentIndex + (phase === 'feedback' ? 1 : 0)} total={questions.length} />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.3 }}
          className="mt-6"
        >
          {/* 名言表示 */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 mb-5">
            <p className="text-xs text-gray-400 dark:text-gray-500 mb-2">
              カテゴリ：{currentQuestion.quote.category}
            </p>
            <blockquote className="text-lg font-semibold text-gray-900 dark:text-white leading-relaxed">
              「{currentQuestion.quote.quote}」
            </blockquote>
            {currentQuestion.quote.originalQuote && (
              <p className="mt-2 text-xs text-gray-400 italic">
                {currentQuestion.quote.originalQuote}
              </p>
            )}
            <p className="mt-4 text-sm font-medium text-gray-500 dark:text-gray-400">
              誰の言葉でしょうか？
            </p>
          </div>

          {/* 選択肢 */}
          <div className="grid grid-cols-1 gap-3 mb-5">
            {currentQuestion.choices.map((choice) => {
              let status: 'default' | 'correct' | 'wrong' | 'disabled' = 'default';
              if (phase === 'feedback') {
                if (choice === currentQuestion.correctAnswer) {
                  status = 'correct';
                } else if (choice === selectedAnswer) {
                  status = 'wrong';
                } else {
                  status = 'disabled';
                }
              }
              return (
                <ChoiceButton
                  key={choice}
                  label={choice}
                  status={status}
                  onClick={() => selectAnswer(choice)}
                />
              );
            })}
          </div>

          {/* フィードバック */}
          {phase === 'feedback' && currentAnswer && (
            <AnswerFeedback
              answer={currentAnswer}
              onNext={nextQuestion}
              isLast={isLast}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

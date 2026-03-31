'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useQuizStore } from '../../../store/quizStore';
import { useScoreStore } from '../../../store/scoreStore';
import { getRank, CATEGORY_LABELS } from '../../../constants/appConstants';

export default function ResultPage() {
  const router = useRouter();
  const { answers, questions, category, resetQuiz } = useQuizStore();
  const { records } = useScoreStore();

  if (answers.length === 0 || questions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <p className="text-gray-400">データがありません。</p>
        <Link href="/" className="text-indigo-600 hover:underline text-sm">ホームへ戻る</Link>
      </div>
    );
  }

  const score = answers.filter((a) => a.isCorrect).length;
  const total = questions.length;
  const rankInfo = getRank(score);
  const latestRecord = records[0];

  return (
    <div className="max-w-lg mx-auto py-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 p-6 text-center mb-6"
      >
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
          {CATEGORY_LABELS[category]}クイズ 結果
        </p>
        <div className="text-6xl my-4">{rankInfo.emoji}</div>
        <h1 className={`text-2xl font-bold mb-1 ${rankInfo.color}`}>{rankInfo.rank}</h1>
        <p className="text-4xl font-bold text-gray-900 dark:text-white">
          {score} <span className="text-xl text-gray-400">/ {total}</span>
        </p>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">問正解</p>

        {latestRecord && (
          <p className="mt-2 text-xs text-gray-400">
            {new Date(latestRecord.completedAt).toLocaleString('ja-JP')}
          </p>
        )}
      </motion.div>

      {/* 全問正誤一覧 */}
      <h2 className="font-bold text-gray-700 dark:text-gray-300 mb-3">全問の正誤</h2>
      <div className="flex flex-col gap-3 mb-8">
        {answers.map((ans, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.04 }}
            className={`rounded-xl border-l-4 p-4 text-sm ${
              ans.isCorrect
                ? 'bg-green-50 dark:bg-green-950 border-green-500'
                : 'bg-red-50 dark:bg-red-950 border-red-500'
            }`}
          >
            <div className="flex items-start gap-2">
              <span className="text-base shrink-0">{ans.isCorrect ? '✅' : '❌'}</span>
              <div className="flex-1 min-w-0">
                <p className="text-gray-800 dark:text-gray-100 font-medium leading-snug">
                  「{ans.question.quote.quote}」
                </p>
                <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">
                  正解：{ans.question.correctAnswer}
                  {!ans.isCorrect && (
                    <span className="ml-2 text-red-500">あなたの回答：{ans.selectedAnswer}</span>
                  )}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={() => {
            resetQuiz();
            router.push(`/quiz/${encodeURIComponent(category)}`);
          }}
          className="flex-1 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition-colors"
        >
          もう一度挑戦
        </button>
        <Link
          href="/"
          className="flex-1 py-3 rounded-xl border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-semibold text-sm text-center hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        >
          カテゴリ選択へ
        </Link>
      </div>
    </div>
  );
}

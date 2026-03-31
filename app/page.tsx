'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { CATEGORIES, CATEGORY_LABELS, CATEGORY_EMOJIS } from '../constants/appConstants';
import type { QuizCategory } from '../models/Quote';
import { getQuotesByCategory } from '../data/quotesData';

export default function HomePage() {
  const router = useRouter();

  const handleStart = (category: QuizCategory) => {
    router.push(`/quiz/${encodeURIComponent(category)}`);
  };

  return (
    <div className="min-h-[calc(100vh-8rem)] flex flex-col items-center justify-center py-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-10"
      >
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-3">
          偉人の言葉クイズ
        </h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-base">
          カテゴリを選んでクイズに挑戦しよう！
        </p>
      </motion.div>

      <div className="w-full max-w-md grid grid-cols-2 gap-3">
        {CATEGORIES.map((cat, i) => {
          const count = cat === 'すべて'
            ? getQuotesByCategory('all').length
            : getQuotesByCategory(cat).length;
          return (
            <motion.button
              key={cat}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07, duration: 0.4 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleStart(cat)}
              className={`p-5 rounded-2xl border-2 flex flex-col items-center gap-2 font-semibold text-sm transition-colors
                ${cat === 'すべて'
                  ? 'col-span-2 border-indigo-400 bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900'
                  : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:border-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-950'
                }`}
            >
              <span className="text-3xl">{CATEGORY_EMOJIS[cat]}</span>
              <span>{CATEGORY_LABELS[cat]}</span>
              <span className="text-xs text-gray-400 dark:text-gray-500 font-normal">
                {count}問収録
              </span>
            </motion.button>
          );
        })}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-8 text-xs text-gray-400 dark:text-gray-500"
      >
        各クイズは10問構成・4択形式
      </motion.p>
    </div>
  );
}

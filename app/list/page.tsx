'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { quotesData, getAllPersons } from '../../data/quotesData';
import { CATEGORIES, CATEGORY_EMOJIS } from '../../constants/appConstants';
import { useFavoritesStore } from '../../store/favoritesStore';
import QuoteCard from '../../components/ui/QuoteCard';
import type { QuizCategory } from '../../models/Quote';

export default function ListPage() {
  const [selectedCategory, setSelectedCategory] = useState<QuizCategory>('すべて');
  const [selectedPerson, setSelectedPerson] = useState<string>('すべて');
  const { loadFromStorage } = useFavoritesStore();

  useEffect(() => { loadFromStorage(); }, [loadFromStorage]);

  const persons = ['すべて', ...getAllPersons()];

  const filtered = quotesData.filter((q) => {
    const catMatch = selectedCategory === 'すべて' || q.category === selectedCategory;
    const personMatch = selectedPerson === 'すべて' || q.person === selectedPerson;
    return catMatch && personMatch;
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-5">名言一覧</h1>

      {/* カテゴリフィルター */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-hide">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
              selectedCategory === cat
                ? 'bg-indigo-600 border-indigo-600 text-white'
                : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:border-indigo-400'
            }`}
          >
            {CATEGORY_EMOJIS[cat]} {cat}
          </button>
        ))}
      </div>

      {/* 人物フィルター */}
      <div className="mb-5">
        <select
          value={selectedPerson}
          onChange={(e) => setSelectedPerson(e.target.value)}
          className="w-full sm:w-auto px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          {persons.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
        <span className="ml-3 text-xs text-gray-400">{filtered.length}件</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filtered.map((quote, i) => (
          <motion.div
            key={quote.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
          >
            <QuoteCard quote={quote} />
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-gray-400 py-16">該当する名言がありません</p>
      )}
    </div>
  );
}

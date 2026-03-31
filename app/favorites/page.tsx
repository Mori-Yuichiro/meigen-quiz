'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useFavoritesStore } from '../../store/favoritesStore';
import { quotesData } from '../../data/quotesData';
import QuoteCard from '../../components/ui/QuoteCard';

export default function FavoritesPage() {
  const { favoriteIds, loadFromStorage } = useFavoritesStore();

  useEffect(() => { loadFromStorage(); }, [loadFromStorage]);

  const favorites = quotesData.filter((q) => favoriteIds.includes(q.id));

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-5">
        お気に入り
        {favorites.length > 0 && (
          <span className="ml-2 text-base font-normal text-gray-400">({favorites.length}件)</span>
        )}
      </h1>

      {favorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-gray-400">
          <p className="text-4xl mb-3">❤️</p>
          <p className="text-sm">まだお気に入りがありません。</p>
          <p className="text-xs mt-1">名言一覧からハートをタップして登録できます。</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {favorites.map((quote, i) => (
            <motion.div
              key={quote.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <QuoteCard quote={quote} />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

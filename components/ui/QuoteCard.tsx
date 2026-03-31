'use client';

import { useFavoritesStore } from '../../store/favoritesStore';
import type { Quote } from '../../models/Quote';

interface Props {
  quote: Quote;
  showCategory?: boolean;
}

export default function QuoteCard({ quote, showCategory = true }: Props) {
  const { isFavorite, toggle } = useFavoritesStore();
  const fav = isFavorite(quote.id);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-5 flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <blockquote className="text-gray-800 dark:text-gray-100 text-sm leading-relaxed font-medium flex-1">
          「{quote.quote}」
        </blockquote>
        <button
          onClick={() => toggle(quote.id)}
          className="shrink-0 text-xl transition-transform hover:scale-110 active:scale-95"
          aria-label={fav ? 'お気に入りから削除' : 'お気に入りに追加'}
        >
          {fav ? '❤️' : '🤍'}
        </button>
      </div>

      {quote.originalQuote && (
        <p className="text-xs text-gray-400 dark:text-gray-500 italic">
          {quote.originalQuote}
        </p>
      )}

      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
          — {quote.person}
        </p>
        {showCategory && (
          <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-0.5 rounded-full">
            {quote.category}
          </span>
        )}
      </div>
    </div>
  );
}

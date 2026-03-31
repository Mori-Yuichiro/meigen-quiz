'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useScoreStore } from '../../store/scoreStore';
import { getRank, CATEGORY_LABELS } from '../../constants/appConstants';

export default function RankingPage() {
  const { records, loadFromStorage, clearRecords } = useScoreStore();

  useEffect(() => { loadFromStorage(); }, [loadFromStorage]);

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">ランキング</h1>
        {records.length > 0 && (
          <button
            onClick={() => {
              if (confirm('スコア履歴を全件削除しますか？')) clearRecords();
            }}
            className="text-xs text-red-400 hover:text-red-600 transition-colors"
          >
            履歴を削除
          </button>
        )}
      </div>

      {records.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-gray-400">
          <p className="text-4xl mb-3">🏆</p>
          <p className="text-sm">まだ記録がありません。</p>
          <p className="text-xs mt-1">クイズに挑戦してみよう！</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {records.map((record, i) => {
            const rankInfo = getRank(record.score);
            return (
              <motion.div
                key={record.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-4 flex items-center gap-4"
              >
                <span className="text-2xl w-8 text-center shrink-0">
                  {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}.`}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`font-bold text-sm ${rankInfo.color}`}>
                      {rankInfo.emoji} {record.rank}
                    </span>
                    <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 px-2 py-0.5 rounded-full">
                      {CATEGORY_LABELS[record.category]}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {new Date(record.completedAt).toLocaleString('ja-JP')}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <span className="text-xl font-bold text-gray-900 dark:text-white">
                    {record.score}
                  </span>
                  <span className="text-xs text-gray-400"> / {record.totalQuestions}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}

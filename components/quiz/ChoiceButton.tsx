'use client';

import { motion } from 'framer-motion';

type Status = 'default' | 'correct' | 'wrong' | 'disabled';

interface Props {
  label: string;
  status: Status;
  onClick: () => void;
}

const statusClasses: Record<Status, string> = {
  default:
    'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-800 dark:text-gray-100 hover:border-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950 cursor-pointer',
  correct:
    'bg-green-100 dark:bg-green-900 border-green-500 text-green-800 dark:text-green-100 cursor-default',
  wrong:
    'bg-red-100 dark:bg-red-900 border-red-500 text-red-800 dark:text-red-100 cursor-default',
  disabled:
    'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-400 dark:text-gray-500 cursor-default opacity-60',
};

export default function ChoiceButton({ label, status, onClick }: Props) {
  return (
    <motion.button
      whileTap={status === 'default' ? { scale: 0.97 } : {}}
      animate={
        status === 'correct'
          ? { scale: [1, 1.03, 1] }
          : status === 'wrong'
          ? { x: [0, -6, 6, -4, 4, 0] }
          : {}
      }
      transition={{ duration: 0.35 }}
      onClick={status === 'default' ? onClick : undefined}
      className={`w-full px-4 py-3 rounded-xl border-2 text-left font-medium text-sm transition-colors duration-200 ${statusClasses[status]}`}
    >
      {status === 'correct' && <span className="mr-2">✅</span>}
      {status === 'wrong' && <span className="mr-2">❌</span>}
      {label}
    </motion.button>
  );
}

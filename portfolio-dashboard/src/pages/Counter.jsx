import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 fade-in">
      <h1 className="text-xl font-medium mb-12">Counter</h1>
      
      <div className="text-6xl font-light tracking-tight mb-12 tabular-nums">
        {count}
      </div>
      
      <div className="flex gap-3 mb-6">
        <button
          onClick={() => setCount(c => c - 1)}
          className="w-14 h-14 rounded-full border border-neutral-200 dark:border-neutral-800 flex items-center justify-center hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" />
          </svg>
        </button>
        <button
          onClick={() => setCount(c => c + 1)}
          className="w-14 h-14 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 flex items-center justify-center hover:opacity-80 transition-opacity"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>
      
      <div className="flex gap-2">
        <button
          onClick={() => setCount(c => c + 10)}
          className="px-4 py-2 rounded-lg bg-neutral-100 dark:bg-neutral-900 text-xs font-medium hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors"
        >
          +10
        </button>
        <button
          onClick={() => setCount(c => c - 10)}
          className="px-4 py-2 rounded-lg bg-neutral-100 dark:bg-neutral-900 text-xs font-medium hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors"
        >
          -10
        </button>
        <button
          onClick={() => setCount(0)}
          className="px-4 py-2 rounded-lg bg-neutral-100 dark:bg-neutral-900 text-xs font-medium hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

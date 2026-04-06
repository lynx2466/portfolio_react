import { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => prev - 1);
  const reset = () => setCount(0);

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 flex items-center justify-center">
      <div className="w-full max-w-md">
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Counter
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Simple increment and decrement
          </p>
        </div>

        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 border border-gray-200 dark:border-gray-700 animate-fade-up">
          {/* Count Display */}
          <div className="text-center mb-8">
            <div className={`text-8xl font-bold transition-all duration-300 ${
              count > 0 ? 'text-green-500' : count < 0 ? 'text-red-500' : 'text-gray-800 dark:text-white'
            }`}>
              {count}
            </div>
          </div>

          {/* Control Buttons */}
          <div className="flex gap-4 justify-center">
            <button
              onClick={decrement}
              className="w-20 h-20 rounded-2xl bg-gradient-to-br from-red-500 to-orange-500 text-white text-3xl font-bold hover:opacity-90 transition-all duration-300 hover:scale-110 active:scale-95 shadow-lg"
            >
              −
            </button>
            
            <button
              onClick={reset}
              className="w-20 h-20 rounded-2xl bg-gradient-to-br from-gray-500 to-gray-600 text-white text-lg font-semibold hover:opacity-90 transition-all duration-300 hover:scale-110 active:scale-95 shadow-lg"
            >
              Reset
            </button>
            
            <button
              onClick={increment}
              className="w-20 h-20 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 text-white text-3xl font-bold hover:opacity-90 transition-all duration-300 hover:scale-110 active:scale-95 shadow-lg"
            >
              +
            </button>
          </div>

          {/* Quick Actions */}
          <div className="mt-8 flex gap-2 justify-center flex-wrap">
            {[1, 5, 10, 50, 100].map((value) => (
              <button
                key={value}
                onClick={() => setCount(prev => prev + value)}
                className="px-4 py-2 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 font-medium hover:bg-indigo-200 dark:hover:bg-indigo-900/50 transition-all duration-300 hover:scale-105"
              >
                +{value}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Counter;

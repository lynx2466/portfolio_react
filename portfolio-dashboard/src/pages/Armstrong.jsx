import { useState } from 'react';

const Armstrong = () => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);

  const isArmstrong = (num) => {
    const digits = num.toString().split('');
    const power = digits.length;
    const sum = digits.reduce((acc, digit) => acc + Math.pow(parseInt(digit), power), 0);
    return sum === num;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const num = parseInt(input);
    if (!isNaN(num) && num >= 0) {
      setResult(isArmstrong(num));
    }
  };

  const handleClear = () => {
    setInput('');
    setResult(null);
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 flex items-center justify-center">
      <div className="w-full max-w-md">
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Armstrong Number Checker
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Check if a number equals the sum of its digits raised to the power of the number of digits
          </p>
        </div>

        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 border border-gray-200 dark:border-gray-700 animate-fade-up">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Input Field */}
            <div>
              <label htmlFor="input" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Enter a Number
              </label>
              <input
                type="number"
                id="input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none"
                placeholder="e.g., 153, 370, 9474"
                min="0"
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-4">
              <button
                type="submit"
                disabled={!input || parseInt(input) < 0}
                className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold hover:opacity-90 transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg"
              >
                Check
              </button>
              <button
                type="button"
                onClick={handleClear}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-gray-500 to-gray-600 text-white font-semibold hover:opacity-90 transition-all duration-300 hover:scale-105 shadow-lg"
              >
                Clear
              </button>
            </div>
          </form>

          {/* Result */}
          {result !== null && (
            <div className={`mt-6 p-6 rounded-xl text-center animate-fade-in ${
              result 
                ? 'bg-green-100 dark:bg-green-900/30 border-2 border-green-500' 
                : 'bg-red-100 dark:bg-red-900/30 border-2 border-red-500'
            }`}>
              <div className="text-4xl mb-2">{result ? '✅' : '❌'}</div>
              <p className={`text-lg font-semibold ${
                result 
                  ? 'text-green-700 dark:text-green-400' 
                  : 'text-red-700 dark:text-red-400'
              }`}>
                {result ? 'It is an Armstrong Number!' : 'Not an Armstrong Number'}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                {input} {result ? 'equals' : 'does not equal'} the sum of its digits raised to the power of {input.length}
              </p>
              <div className="mt-3 text-xs text-gray-500 dark:text-gray-500">
                {input.split('').map((d, i) => `${d}^${input.length}`).join(' + ')} = {result ? input : 'different value'}
              </div>
            </div>
          )}

          {/* Examples */}
          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Try these examples:</p>
            <div className="flex flex-wrap gap-2">
              {[153, 370, 371, 407, 9474, 100].map((example) => (
                <button
                  key={example}
                  onClick={() => setInput(example.toString())}
                  className="px-3 py-1.5 rounded-lg bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-sm hover:bg-indigo-200 dark:hover:bg-indigo-900/50 transition-all duration-300 hover:scale-105"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Armstrong;

import { useState } from 'react';

const Palindrome = () => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);

  const checkPalindrome = (str) => {
    const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
    const reversed = cleaned.split('').reverse().join('');
    return cleaned === reversed && cleaned.length > 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      setResult(checkPalindrome(input));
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
            Palindrome Checker
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Check if text reads the same forwards and backwards
          </p>
        </div>

        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 border border-gray-200 dark:border-gray-700 animate-fade-up">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Input Field */}
            <div>
              <label htmlFor="input" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Enter Text
              </label>
              <input
                type="text"
                id="input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none"
                placeholder="e.g., racecar, madam, A man a plan a canal Panama"
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-4">
              <button
                type="submit"
                disabled={!input.trim()}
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
                {result ? 'It is a Palindrome!' : 'Not a Palindrome'}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                "{input}" {result ? 'reads' : 'does not read'} the same forwards and backwards
              </p>
            </div>
          )}

          {/* Examples */}
          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Try these examples:</p>
            <div className="flex flex-wrap gap-2">
              {['racecar', 'madam', 'A man a plan a canal Panama', 'hello', 'noon'].map((example) => (
                <button
                  key={example}
                  onClick={() => setInput(example)}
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

export default Palindrome;

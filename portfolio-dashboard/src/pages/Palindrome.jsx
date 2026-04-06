import { useState } from 'react';

export default function Palindrome() {
  const [input, setInput] = useState('');
  
  const isPalindrome = (str) => {
    const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
    return cleaned === cleaned.split('').reverse().join('');
  };

  const result = input ? isPalindrome(input) : null;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 fade-in">
      <h1 className="text-xl font-medium mb-12">Palindrome Checker</h1>
      
      <div className="w-full max-w-sm space-y-6">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter text..."
          className="w-full px-4 py-3 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-transparent text-sm focus:border-neutral-400 dark:focus:border-neutral-600 transition-colors text-center"
        />
        
        {result !== null && (
          <div className={`text-center py-4 rounded-lg ${
            result 
              ? 'bg-neutral-100 dark:bg-neutral-900' 
              : 'bg-neutral-100 dark:bg-neutral-900'
          }`}>
            <p className="text-sm">
              {result 
                ? 'This is a palindrome' 
                : 'Not a palindrome'}
            </p>
          </div>
        )}
        
        {input && (
          <div className="text-center">
            <p className="text-xs text-neutral-500">
              Original: {input}
            </p>
            <p className="text-xs text-neutral-500 mt-1">
              Reversed: {input.split('').reverse().join('')}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

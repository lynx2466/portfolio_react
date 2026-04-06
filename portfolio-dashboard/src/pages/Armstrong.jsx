import { useState } from 'react';

export default function Armstrong() {
  const [input, setInput] = useState('');
  
  const isArmstrong = (num) => {
    const digits = num.toString().split('');
    const power = digits.length;
    const sum = digits.reduce((acc, d) => acc + Math.pow(parseInt(d), power), 0);
    return sum === num;
  };

  const num = input ? parseInt(input) : NaN;
  const result = !isNaN(num) && num > 0 ? isArmstrong(num) : null;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 fade-in">
      <h1 className="text-xl font-medium mb-12">Armstrong Checker</h1>
      
      <div className="w-full max-w-sm space-y-6">
        <input
          type="number"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter a number..."
          className="w-full px-4 py-3 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-transparent text-sm focus:border-neutral-400 dark:focus:border-neutral-600 transition-colors text-center"
        />
        
        {result !== null && (
          <div className="text-center py-4 rounded-lg bg-neutral-100 dark:bg-neutral-900">
            <p className="text-sm">
              {result 
                ? `${num} is an Armstrong number` 
                : `${num} is not an Armstrong number`}
            </p>
          </div>
        )}
        
        {!isNaN(num) && num > 0 && (
          <div className="text-center space-y-2">
            <p className="text-xs text-neutral-500">
              Digits: {num.toString().split('').join(' + ')}
            </p>
            <p className="text-xs text-neutral-500">
              {num.toString().split('').map(d => `${d}^${num.toString().length}`).join(' + ')} = {num}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

import { useState } from 'react';

const Calculator = () => {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const inputDigit = (digit) => {
    if (waitingForOperand) {
      setDisplay(digit);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? digit : display + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
      return;
    }
    if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const toggleSign = () => {
    setDisplay((parseFloat(display) * -1).toString());
  };

  const inputPercent = () => {
    setDisplay((parseFloat(display) / 100).toString());
  };

  const performOperation = (nextOperation) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);
      setPreviousValue(newValue);
      setDisplay(String(newValue));
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const calculate = (left, right, op) => {
    switch (op) {
      case '+': return left + right;
      case '-': return left - right;
      case '×': return left * right;
      case '÷': return left / right;
      default: return right;
    }
  };

  const handleEquals = () => {
    if (!operation || previousValue === null) return;
    
    const inputValue = parseFloat(display);
    const result = calculate(previousValue, inputValue, operation);
    
    setDisplay(String(result));
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(true);
  };

  const Button = ({ onClick, className, children }) => (
    <button
      onClick={onClick}
      className={`h-16 rounded-2xl text-xl font-semibold transition-all duration-200 hover:scale-105 active:scale-95 ${className}`}
    >
      {children}
    </button>
  );

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 flex items-center justify-center">
      <div className="w-full max-w-md">
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Calculator
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Full-featured basic calculator
          </p>
        </div>

        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 animate-fade-up">
          {/* Display */}
          <div className="mb-6 p-4 rounded-xl bg-gray-900 dark:bg-black text-right overflow-hidden">
            <div className="text-sm text-gray-400 h-6">
              {previousValue !== null && operation && `${previousValue} ${operation}`}
            </div>
            <div className="text-4xl font-mono font-bold text-white truncate">
              {display}
            </div>
          </div>

          {/* Buttons Grid */}
          <div className="grid grid-cols-4 gap-3">
            {/* Row 1 */}
            <Button onClick={clear} className="bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-white hover:bg-gray-400 dark:hover:bg-gray-500">
              AC
            </Button>
            <Button onClick={toggleSign} className="bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-white hover:bg-gray-400 dark:hover:bg-gray-500">
              ±
            </Button>
            <Button onClick={inputPercent} className="bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-white hover:bg-gray-400 dark:hover:bg-gray-500">
              %
            </Button>
            <Button onClick={() => performOperation('÷')} className="bg-orange-500 text-white hover:bg-orange-400">
              ÷
            </Button>

            {/* Row 2 */}
            <Button onClick={() => inputDigit('7')} className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600">
              7
            </Button>
            <Button onClick={() => inputDigit('8')} className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600">
              8
            </Button>
            <Button onClick={() => inputDigit('9')} className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600">
              9
            </Button>
            <Button onClick={() => performOperation('×')} className="bg-orange-500 text-white hover:bg-orange-400">
              ×
            </Button>

            {/* Row 3 */}
            <Button onClick={() => inputDigit('4')} className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600">
              4
            </Button>
            <Button onClick={() => inputDigit('5')} className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600">
              5
            </Button>
            <Button onClick={() => inputDigit('6')} className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600">
              6
            </Button>
            <Button onClick={() => performOperation('-')} className="bg-orange-500 text-white hover:bg-orange-400">
              −
            </Button>

            {/* Row 4 */}
            <Button onClick={() => inputDigit('1')} className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600">
              1
            </Button>
            <Button onClick={() => inputDigit('2')} className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600">
              2
            </Button>
            <Button onClick={() => inputDigit('3')} className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600">
              3
            </Button>
            <Button onClick={() => performOperation('+')} className="bg-orange-500 text-white hover:bg-orange-400">
              +
            </Button>

            {/* Row 5 */}
            <Button onClick={() => inputDigit('0')} className="col-span-2 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600">
              0
            </Button>
            <Button onClick={inputDecimal} className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600">
              .
            </Button>
            <Button onClick={handleEquals} className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white hover:opacity-90">
              =
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calculator;

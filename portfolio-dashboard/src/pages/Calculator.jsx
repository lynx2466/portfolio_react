import { useState } from 'react';

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [prevValue, setPrevValue] = useState(null);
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
    setPrevValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const performOperation = (nextOperation) => {
    const inputValue = parseFloat(display);

    if (prevValue === null) {
      setPrevValue(inputValue);
    } else if (operation) {
      const result = calculate(prevValue, inputValue, operation);
      setDisplay(String(result));
      setPrevValue(result);
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const calculate = (prev, current, op) => {
    switch (op) {
      case '+': return prev + current;
      case '-': return prev - current;
      case '×': return prev * current;
      case '÷': return prev / current;
      default: return current;
    }
  };

  const handleEquals = () => {
    if (!operation || prevValue === null) return;
    const result = calculate(prevValue, parseFloat(display), operation);
    setDisplay(String(result));
    setPrevValue(null);
    setOperation(null);
    setWaitingForOperand(true);
  };

  const toggleSign = () => {
    setDisplay(String(-parseFloat(display)));
  };

  const inputPercent = () => {
    setDisplay(String(parseFloat(display) / 100));
  };

  const Button = ({ onClick, children, className = '' }) => (
    <button
      onClick={onClick}
      className={`h-14 rounded-xl text-sm font-medium transition-all active:scale-95 ${className}`}
    >
      {children}
    </button>
  );

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 fade-in">
      <h1 className="text-xl font-medium mb-8">Calculator</h1>
      
      <div className="w-full max-w-xs">
        <div className="mb-4 p-4 rounded-xl bg-neutral-100 dark:bg-neutral-900 text-right">
          <div className="text-3xl font-light tracking-tight tabular-nums truncate">
            {display}
          </div>
        </div>
        
        <div className="grid grid-cols-4 gap-2">
          <Button onClick={clear} className="bg-neutral-200 dark:bg-neutral-800 hover:bg-neutral-300 dark:hover:bg-neutral-700">AC</Button>
          <Button onClick={toggleSign} className="bg-neutral-200 dark:bg-neutral-800 hover:bg-neutral-300 dark:hover:bg-neutral-700">±</Button>
          <Button onClick={inputPercent} className="bg-neutral-200 dark:bg-neutral-800 hover:bg-neutral-300 dark:hover:bg-neutral-700">%</Button>
          <Button onClick={() => performOperation('÷')} className="bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 hover:opacity-80">÷</Button>
          
          <Button onClick={() => inputDigit('7')} className="bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200 dark:hover:bg-neutral-800">7</Button>
          <Button onClick={() => inputDigit('8')} className="bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200 dark:hover:bg-neutral-800">8</Button>
          <Button onClick={() => inputDigit('9')} className="bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200 dark:hover:bg-neutral-800">9</Button>
          <Button onClick={() => performOperation('×')} className="bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 hover:opacity-80">×</Button>
          
          <Button onClick={() => inputDigit('4')} className="bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200 dark:hover:bg-neutral-800">4</Button>
          <Button onClick={() => inputDigit('5')} className="bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200 dark:hover:bg-neutral-800">5</Button>
          <Button onClick={() => inputDigit('6')} className="bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200 dark:hover:bg-neutral-800">6</Button>
          <Button onClick={() => performOperation('-')} className="bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 hover:opacity-80">−</Button>
          
          <Button onClick={() => inputDigit('1')} className="bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200 dark:hover:bg-neutral-800">1</Button>
          <Button onClick={() => inputDigit('2')} className="bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200 dark:hover:bg-neutral-800">2</Button>
          <Button onClick={() => inputDigit('3')} className="bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200 dark:hover:bg-neutral-800">3</Button>
          <Button onClick={() => performOperation('+')} className="bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 hover:opacity-80">+</Button>
          
          <Button onClick={() => inputDigit('0')} className="col-span-2 bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200 dark:hover:bg-neutral-800">0</Button>
          <Button onClick={inputDecimal} className="bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200 dark:hover:bg-neutral-800">.</Button>
          <Button onClick={handleEquals} className="bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 hover:opacity-80">=</Button>
        </div>
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';

export default function Stopwatch() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState([]);

  useEffect(() => {
    let interval;
    if (running) {
      interval = setInterval(() => {
        setTime(prev => prev + 10);
      }, 10);
    }
    return () => clearInterval(interval);
  }, [running]);

  const formatTime = (ms) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const centiseconds = Math.floor((ms % 1000) / 10);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${centiseconds.toString().padStart(2, '0')}`;
  };

  const handleLap = () => {
    setLaps(prev => [time, ...prev]);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 fade-in">
      <h1 className="text-xl font-medium mb-12">Stopwatch</h1>
      
      <div className="text-5xl font-light tracking-tight mb-8 tabular-nums">
        {formatTime(time)}
      </div>
      
      <div className="flex gap-3 mb-8">
        <button
          onClick={() => setRunning(!running)}
          className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-opacity ${
            running 
              ? 'bg-neutral-200 dark:bg-neutral-800 hover:opacity-70' 
              : 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 hover:opacity-80'
          }`}
        >
          {running ? 'Stop' : 'Start'}
        </button>
        <button
          onClick={handleLap}
          disabled={!running}
          className="px-6 py-2.5 rounded-lg bg-neutral-100 dark:bg-neutral-900 text-sm font-medium hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors disabled:opacity-30"
        >
          Lap
        </button>
        <button
          onClick={() => {
            setRunning(false);
            setTime(0);
            setLaps([]);
          }}
          className="px-6 py-2.5 rounded-lg bg-neutral-100 dark:bg-neutral-900 text-sm font-medium hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors"
        >
          Reset
        </button>
      </div>
      
      {laps.length > 0 && (
        <div className="w-full max-w-xs space-y-2">
          {laps.map((lap, i) => (
            <div key={i} className="flex justify-between text-sm py-2 border-b border-neutral-100 dark:border-neutral-900">
              <span className="text-neutral-500">Lap {laps.length - i}</span>
              <span className="tabular-nums">{formatTime(lap)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

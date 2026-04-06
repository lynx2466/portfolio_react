import { useState, useEffect } from 'react';

const Stopwatch = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 10);
      }, 10);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const formatTime = (ms) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const milliseconds = Math.floor((ms % 1000) / 10);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}:${milliseconds.toString().padStart(2, '0')}`;
  };

  const handleStart = () => setIsRunning(true);
  const handleStop = () => setIsRunning(false);
  
  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
    setLaps([]);
  };

  const handleLap = () => {
    setLaps([...laps, time]);
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 flex items-center justify-center">
      <div className="w-full max-w-md">
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Stopwatch
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Track your time precisely
          </p>
        </div>

        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 border border-gray-200 dark:border-gray-700 animate-fade-up">
          {/* Time Display */}
          <div className="text-center mb-8">
            <div className="text-6xl font-mono font-bold text-gray-800 dark:text-white tracking-wider">
              {formatTime(time)}
            </div>
          </div>

          {/* Control Buttons */}
          <div className="flex gap-4 justify-center mb-6">
            {!isRunning ? (
              <button
                onClick={handleStart}
                className="px-8 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold hover:opacity-90 transition-all duration-300 hover:scale-105 shadow-lg"
              >
                Start
              </button>
            ) : (
              <button
                onClick={handleStop}
                className="px-8 py-3 rounded-xl bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold hover:opacity-90 transition-all duration-300 hover:scale-105 shadow-lg"
              >
                Stop
              </button>
            )}
            
            <button
              onClick={handleLap}
              disabled={!isRunning}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold hover:opacity-90 transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg"
            >
              Lap
            </button>
            
            <button
              onClick={handleReset}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-gray-500 to-gray-600 text-white font-semibold hover:opacity-90 transition-all duration-300 hover:scale-105 shadow-lg"
            >
              Reset
            </button>
          </div>

          {/* Laps */}
          {laps.length > 0 && (
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-3">Laps</h3>
              <div className="max-h-48 overflow-y-auto space-y-2">
                {laps.map((lapTime, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center p-3 rounded-xl bg-gray-100 dark:bg-gray-700 animate-fade-in"
                  >
                    <span className="text-gray-600 dark:text-gray-400">Lap {index + 1}</span>
                    <span className="font-mono font-semibold text-gray-800 dark:text-white">
                      {formatTime(lapTime)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Stopwatch;

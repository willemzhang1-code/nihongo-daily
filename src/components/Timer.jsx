import { useState, useEffect, useRef, useCallback } from 'react';

export default function Timer({ minutes = 10, onComplete }) {
  const [totalSeconds, setTotalSeconds] = useState(minutes * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const intervalRef = useRef(null);

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (isRunning && totalSeconds > 0) {
      intervalRef.current = setInterval(() => {
        setTotalSeconds(prev => {
          if (prev <= 1) {
            clearTimer();
            setIsRunning(false);
            onComplete?.();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return clearTimer;
  }, [isRunning, clearTimer, onComplete]);

  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  const progress = 1 - totalSeconds / (minutes * 60);

  const toggle = () => {
    if (!hasStarted) setHasStarted(true);
    setIsRunning(prev => !prev);
  };

  const reset = () => {
    clearTimer();
    setIsRunning(false);
    setHasStarted(false);
    setTotalSeconds(minutes * 60);
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative w-32 h-32">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="54" fill="none" stroke="#e2e8f0" strokeWidth="8" />
          <circle
            cx="60" cy="60" r="54" fill="none"
            stroke={totalSeconds === 0 ? '#10b981' : '#6366f1'}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 54}`}
            strokeDashoffset={`${2 * Math.PI * 54 * (1 - progress)}`}
            className="transition-all duration-1000"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl font-bold text-slate-800 tabular-nums">
            {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
          </span>
        </div>
      </div>
      <div className="flex gap-2">
        <button
          onClick={toggle}
          disabled={totalSeconds === 0}
          className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          {totalSeconds === 0 ? '完了!' : isRunning ? '一時停止' : hasStarted ? '再開' : 'スタート'}
        </button>
        {hasStarted && (
          <button
            onClick={reset}
            className="px-4 py-2 rounded-lg text-sm font-medium text-slate-600 bg-slate-200 hover:bg-slate-300 transition-colors"
          >
            リセット
          </button>
        )}
      </div>
    </div>
  );
}

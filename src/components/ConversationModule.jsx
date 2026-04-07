import { useState, useEffect } from 'react';
import Timer from './Timer';

export default function ConversationModule({ data, onComplete, isComplete, savedAnswers, onSaveAnswers }) {
  const [answers, setAnswers] = useState(savedAnswers || {});
  const [timerDone, setTimerDone] = useState(false);

  useEffect(() => {
    if (savedAnswers) setAnswers(savedAnswers);
  }, [savedAnswers]);

  const handleInput = (idx, value) => {
    const updated = { ...answers, [idx]: value };
    setAnswers(updated);
    onSaveAnswers?.(updated);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-indigo-700">
          C. 会話練習
          <span className="text-sm font-normal text-slate-400 ml-2">模拟会话 10分钟</span>
        </h3>
        {isComplete && (
          <span className="text-emerald-500 text-sm font-medium">完了 ✓</span>
        )}
      </div>

      <div className="bg-amber-50 rounded-xl p-4 mb-4">
        <p className="text-sm font-medium text-amber-800">
          今日のシーン：{data.scenario}
        </p>
        <p className="text-xs text-amber-600 mt-1">
          声に出して答えてください。書くのはメモ用です。
        </p>
      </div>

      <div className="space-y-4 mb-4">
        {data.questions.map((q, idx) => (
          <div key={idx} className="bg-slate-50 rounded-xl p-4">
            <p className="text-sm font-medium text-slate-800 mb-2">
              <span className="text-indigo-500">Q{idx + 1}.</span> {q}
            </p>
            <textarea
              value={answers[idx] || ''}
              onChange={e => handleInput(idx, e.target.value)}
              placeholder="日本語で答えてください..."
              className="w-full p-2 text-sm border border-slate-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-300"
              rows={2}
            />
          </div>
        ))}
      </div>

      <div className="flex flex-col items-center">
        <Timer minutes={10} onComplete={() => setTimerDone(true)} />
        {(timerDone || isComplete) && !isComplete && (
          <button
            onClick={onComplete}
            className="mt-4 px-6 py-2 bg-emerald-500 text-white rounded-lg text-sm font-medium hover:bg-emerald-600 transition-colors"
          >
            完了にする
          </button>
        )}
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import Timer from './Timer';

export default function GrammarModule({ data, onComplete, isComplete, savedSentences, onSaveSentences }) {
  const [sentences, setSentences] = useState(savedSentences || {});
  const [timerDone, setTimerDone] = useState(false);

  useEffect(() => {
    if (savedSentences) setSentences(savedSentences);
  }, [savedSentences]);

  const handleInput = (idx, value) => {
    const updated = { ...sentences, [idx]: value };
    setSentences(updated);
    onSaveSentences?.(updated);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-indigo-700">
          B. 文法 + 作文
          <span className="text-sm font-normal text-slate-400 ml-2">语法造句 10分钟</span>
        </h3>
        {isComplete && (
          <span className="text-emerald-500 text-sm font-medium">完了 ✓</span>
        )}
      </div>

      <div className="space-y-4 mb-4">
        {data.map((grammar, idx) => (
          <div key={idx} className="bg-slate-50 rounded-xl p-4">
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-base font-bold text-slate-800">{grammar.pattern}</span>
              <span className="text-sm text-slate-500">{grammar.meaning}</span>
            </div>
            <div className="space-y-1 mb-2">
              {grammar.examples.map((ex, i) => (
                <p key={i} className="text-sm text-slate-700 pl-2 border-l-2 border-indigo-200">
                  {ex}
                </p>
              ))}
            </div>
            {grammar.note && (
              <p className="text-xs text-slate-400 mt-1">💡 {grammar.note}</p>
            )}
            <div className="mt-3">
              <label className="text-xs text-slate-500 block mb-1">あなたの文：</label>
              <textarea
                value={sentences[idx] || ''}
                onChange={e => handleInput(idx, e.target.value)}
                placeholder="ここに文を書いてください..."
                className="w-full p-2 text-sm border border-slate-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-300"
                rows={2}
              />
            </div>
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

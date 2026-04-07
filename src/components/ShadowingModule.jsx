import { useState } from 'react';
import Timer from './Timer';

export default function ShadowingModule({ data, onComplete, isComplete }) {
  const [timerDone, setTimerDone] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-indigo-700">
          A. シャドーイング
          <span className="text-sm font-normal text-slate-400 ml-2">影子跟读 10分钟</span>
        </h3>
        {isComplete && (
          <span className="text-emerald-500 text-sm font-medium">完了 ✓</span>
        )}
      </div>

      <div className="bg-indigo-50 rounded-xl p-4 mb-4">
        <p className="text-sm text-indigo-800">{data.tip}</p>
      </div>

      <div className="mb-4">
        <h4 className="text-sm font-medium text-slate-600 mb-2">今日のステップ：</h4>
        <ol className="space-y-2">
          {data.steps.map((step, i) => (
            <li key={i} className="flex gap-2 text-sm text-slate-700">
              <span className="flex-shrink-0 w-5 h-5 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-medium">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </div>

      <div className="bg-slate-50 rounded-xl p-4 mb-4">
        <p className="text-sm text-slate-600 mb-1 font-medium">教材リンク：</p>
        <a
          href="https://www3.nhk.or.jp/news/easy/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-indigo-600 hover:text-indigo-800 underline"
        >
          NHK NEWS WEB EASY →
        </a>
        <p className="text-xs text-slate-400 mt-1">好きな記事を選んで、▶ ボタンで音声を再生</p>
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

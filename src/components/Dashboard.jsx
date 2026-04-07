import ProgressBar from './ProgressBar';
import Calendar from './Calendar';
import { getTodayDayNumber, getPhase, getPhaseName } from '../hooks/useProgress';

export default function Dashboard({ progress, streak, completedCount, onStartLesson, onSelectDay }) {
  const todayDay = getTodayDayNumber();
  const phase = getPhase(todayDay);
  const phaseName = getPhaseName(phase);
  const totalDays = 84;

  const phaseWeeks = {
    1: '第1〜4週',
    2: '第5〜8週',
    3: '第9〜12週',
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <p className="text-xs text-indigo-400 font-medium tracking-widest uppercase mb-2">will.zhang</p>
        <h1 className="text-3xl font-bold text-slate-900 mb-1">日本語 Daily</h1>
        <p className="text-slate-500 text-sm">毎日30分、日本語を話せるようになる</p>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-slate-200">
          <p className="text-2xl font-bold text-indigo-600">{todayDay}</p>
          <p className="text-xs text-slate-400">日目</p>
        </div>
        <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-slate-200">
          <p className="text-2xl font-bold text-amber-500">{streak}</p>
          <p className="text-xs text-slate-400">連続日数</p>
        </div>
        <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-slate-200">
          <p className="text-2xl font-bold text-emerald-500">{completedCount}</p>
          <p className="text-xs text-slate-400">完了日数</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 mb-6">
        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="text-sm font-medium text-slate-700">フェーズ {phase}：</span>
            <span className="text-sm text-indigo-600 font-bold">{phaseName}</span>
          </div>
          <span className="text-xs text-slate-400">{phaseWeeks[phase]}</span>
        </div>
        <ProgressBar current={completedCount} total={totalDays} label="全体の進捗" />
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 mb-6">
        <h3 className="text-sm font-medium text-slate-700 mb-3">学習カレンダー</h3>
        <Calendar completedDays={progress.completedDays} totalDays={14} />
      </div>

      <button
        onClick={() => onStartLesson(todayDay)}
        className="w-full py-4 bg-indigo-600 text-white rounded-2xl text-lg font-bold hover:bg-indigo-700 transition-colors shadow-md"
      >
        今日のレッスンを始める → Day {todayDay}
      </button>

      <div className="mt-6">
        <h3 className="text-sm font-medium text-slate-700 mb-3">過去のレッスン</h3>
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: Math.min(todayDay, 14) }, (_, i) => i + 1).map(day => {
            const d = progress.completedDays[String(day)];
            const isComplete = d && d.shadowing && d.grammar && d.conversation;
            return (
              <button
                key={day}
                onClick={() => onSelectDay(day)}
                className={`w-10 h-10 rounded-lg text-sm font-medium transition-colors ${
                  isComplete
                    ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                    : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>
      <footer className="mt-10 pb-6 text-center text-xs text-slate-300">
        will.zhang | 日本語 Daily
      </footer>
    </div>
  );
}

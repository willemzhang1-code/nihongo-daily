export default function Calendar({ completedDays, totalDays = 84 }) {
  const weeks = Math.ceil(Math.min(totalDays, 14) / 7);
  const days = [];
  for (let i = 1; i <= weeks * 7 && i <= totalDays; i++) {
    days.push(i);
  }

  const dayLabels = ['月', '火', '水', '木', '金', '土', '日'];

  return (
    <div>
      <div className="grid grid-cols-7 gap-1 mb-1">
        {dayLabels.map(d => (
          <div key={d} className="text-xs text-slate-400 text-center">{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {days.map(day => {
          const d = completedDays[String(day)];
          const isComplete = d && d.shadowing && d.grammar && d.conversation;
          const isPartial = d && (d.shadowing || d.grammar || d.conversation) && !isComplete;

          return (
            <div
              key={day}
              className={`w-8 h-8 rounded-md flex items-center justify-center text-xs font-medium transition-colors ${
                isComplete
                  ? 'bg-emerald-500 text-white'
                  : isPartial
                    ? 'bg-amber-400 text-white'
                    : 'bg-slate-100 text-slate-400'
              }`}
              title={`Day ${day}${isComplete ? ' (完了)' : isPartial ? ' (途中)' : ''}`}
            >
              {day}
            </div>
          );
        })}
      </div>
      <div className="flex gap-3 mt-2 text-xs text-slate-400">
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded-sm bg-emerald-500 inline-block" /> 完了
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded-sm bg-amber-400 inline-block" /> 途中
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded-sm bg-slate-100 inline-block" /> 未着手
        </span>
      </div>
    </div>
  );
}

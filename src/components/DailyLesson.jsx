import { getPhase, getPhaseName } from '../hooks/useProgress';
import ShadowingModule from './ShadowingModule';
import GrammarModule from './GrammarModule';
import ConversationModule from './ConversationModule';
import lessons from '../data/lessons';

export default function DailyLesson({
  day,
  modules,
  progress,
  onCompleteModule,
  onSaveSentences,
  onSaveConversation,
  onBack,
}) {
  const lesson = lessons.find(l => l.day === day);
  const phase = getPhase(day);
  const phaseName = getPhaseName(phase);

  if (!lesson) {
    return (
      <div className="max-w-lg mx-auto px-4 py-8 text-center">
        <p className="text-slate-500 mb-4">Day {day} のレッスンはまだ準備中です。</p>
        <p className="text-sm text-slate-400 mb-6">現在、Day 1〜14 のレッスンが利用可能です。</p>
        <button
          onClick={onBack}
          className="px-6 py-2 bg-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-300 transition-colors"
        >
          ← ホームに戻る
        </button>
      </div>
    );
  }

  const allDone = modules.shadowing && modules.grammar && modules.conversation;

  return (
    <div className="max-w-lg mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          className="text-sm text-slate-500 hover:text-slate-700 transition-colors"
        >
          ← ホーム
        </button>
        <div className="text-right">
          <p className="text-lg font-bold text-slate-800">Day {day}</p>
          <p className="text-xs text-indigo-500">
            フェーズ{phase} {phaseName}
          </p>
        </div>
      </div>

      {allDone && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 mb-6 text-center">
          <p className="text-emerald-700 font-bold text-lg">お疲れ様でした！🎉</p>
          <p className="text-emerald-600 text-sm">今日のレッスンは全て完了しました。</p>
        </div>
      )}

      <div className="space-y-6">
        <ShadowingModule
          data={lesson.shadowing}
          isComplete={modules.shadowing}
          onComplete={() => onCompleteModule('shadowing')}
        />

        <GrammarModule
          data={lesson.grammar}
          isComplete={modules.grammar}
          onComplete={() => onCompleteModule('grammar')}
          savedSentences={progress.sentences[String(day)]}
          onSaveSentences={(s) => onSaveSentences(day, s)}
        />

        <ConversationModule
          data={lesson.conversation}
          isComplete={modules.conversation}
          onComplete={() => onCompleteModule('conversation')}
          savedAnswers={progress.conversations[String(day)]}
          onSaveAnswers={(a) => onSaveConversation(day, a)}
        />
      </div>

      <div className="mt-6 text-center">
        <button
          onClick={onBack}
          className="px-6 py-2 bg-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-300 transition-colors"
        >
          ← ホームに戻る
        </button>
      </div>

      <footer className="mt-8 pb-6 text-center text-xs text-slate-300">
        will.zhang | 日本語 Daily
      </footer>
    </div>
  );
}

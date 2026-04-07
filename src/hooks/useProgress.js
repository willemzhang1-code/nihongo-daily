import { useState, useCallback } from 'react';

const STORAGE_KEY = 'nihongo-daily-progress';
const START_DATE = '2026-04-08';

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return { completedDays: {}, sentences: {}, conversations: {} };
}

function saveProgress(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function getTodayDayNumber() {
  const start = new Date(START_DATE);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  start.setHours(0, 0, 0, 0);
  const diff = Math.floor((today - start) / (1000 * 60 * 60 * 24));
  return Math.max(1, diff + 1);
}

export function getPhase(day) {
  if (day <= 28) return 1;
  if (day <= 56) return 2;
  return 3;
}

export function getPhaseName(phase) {
  const names = { 1: '激活期', 2: '構築期', 3: '強化期' };
  return names[phase] || '';
}

export function getPhaseNameJP(phase) {
  const names = { 1: '活性化フェーズ', 2: '構築フェーズ', 3: '強化フェーズ' };
  return names[phase] || '';
}

export function getStreak(completedDays) {
  const today = getTodayDayNumber();
  let streak = 0;
  for (let d = today; d >= 1; d--) {
    if (completedDays[d]) streak++;
    else if (d < today) break;
  }
  return streak;
}

export function useProgress() {
  const [progress, setProgress] = useState(loadProgress);

  const completeModule = useCallback((day, module) => {
    setProgress(prev => {
      const dayKey = String(day);
      const dayData = prev.completedDays[dayKey] || { shadowing: false, grammar: false, conversation: false };
      const updated = {
        ...prev,
        completedDays: {
          ...prev.completedDays,
          [dayKey]: { ...dayData, [module]: true }
        }
      };
      saveProgress(updated);
      return updated;
    });
  }, []);

  const saveSentences = useCallback((day, sentences) => {
    setProgress(prev => {
      const updated = {
        ...prev,
        sentences: { ...prev.sentences, [String(day)]: sentences }
      };
      saveProgress(updated);
      return updated;
    });
  }, []);

  const saveConversation = useCallback((day, answers) => {
    setProgress(prev => {
      const updated = {
        ...prev,
        conversations: { ...prev.conversations, [String(day)]: answers }
      };
      saveProgress(updated);
      return updated;
    });
  }, []);

  const isDayComplete = useCallback((day) => {
    const d = progress.completedDays[String(day)];
    return d && d.shadowing && d.grammar && d.conversation;
  }, [progress]);

  const getDayModules = useCallback((day) => {
    return progress.completedDays[String(day)] || { shadowing: false, grammar: false, conversation: false };
  }, [progress]);

  return {
    progress,
    completeModule,
    saveSentences,
    saveConversation,
    isDayComplete,
    getDayModules,
    streak: getStreak(progress.completedDays),
    completedCount: Object.keys(progress.completedDays).filter(k => {
      const d = progress.completedDays[k];
      return d.shadowing && d.grammar && d.conversation;
    }).length,
  };
}

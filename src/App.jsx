import { useState } from 'react';
import Dashboard from './components/Dashboard';
import DailyLesson from './components/DailyLesson';
import { useProgress, getTodayDayNumber } from './hooks/useProgress';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedDay, setSelectedDay] = useState(null);
  const {
    progress,
    completeModule,
    saveSentences,
    saveConversation,
    isDayComplete,
    getDayModules,
    streak,
    completedCount,
  } = useProgress();

  const handleStartLesson = (day) => {
    setSelectedDay(day);
    setCurrentView('lesson');
  };

  const handleBack = () => {
    setCurrentView('dashboard');
    setSelectedDay(null);
  };

  if (currentView === 'lesson' && selectedDay) {
    return (
      <DailyLesson
        day={selectedDay}
        modules={getDayModules(selectedDay)}
        progress={progress}
        onCompleteModule={(module) => completeModule(selectedDay, module)}
        onSaveSentences={saveSentences}
        onSaveConversation={saveConversation}
        onBack={handleBack}
      />
    );
  }

  return (
    <Dashboard
      progress={progress}
      streak={streak}
      completedCount={completedCount}
      onStartLesson={handleStartLesson}
      onSelectDay={handleStartLesson}
    />
  );
}

export default App;

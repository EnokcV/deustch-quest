import Header from './components/layout/Header.jsx';
import MainMenu from './components/screens/MainMenu.jsx';
import ProgressMap from './components/screens/ProgressMap.jsx';
import LessonScreen from './components/screens/LessonScreen.jsx';
import FinalScreen from './components/screens/FinalScreen.jsx';
import VocabularyBrowser from './components/screens/VocabularyBrowser.jsx';
import MatchingGame from './components/screens/MatchingGame.jsx';
import ChallengeMode from './components/screens/ChallengeMode.jsx';
import { lessons } from './data/lessons.js';
import { useGameState } from './hooks/useGameState.js';

export default function App() {
  const {
    gameState,
    currentLesson,
    questions,
    questionIndex,
    lessonScore,
    lessonCorrect,
    screen,
    progress,
    completedCount,
    totalLessons,
    level,
    xpInLevel,
    xpProgress,
    getStars,
    startLesson,
    answerQuestion,
    nextQuestion,
    finishLesson,
    cancelLesson,
    addPoints,
    setScreen,
    resetAll,
  } = useGameState();

  const handleStart = () => {
    setScreen('map');
  };

  const handleSelectLesson = (lessonId) => {
    startLesson(lessonId);
  };

  const handleFinish = () => {
    finishLesson();
    if (completedCount + 1 >= totalLessons) {
      setScreen('final');
    }
  };

  const handleRestart = () => {
    resetAll();
    setScreen('menu');
  };

  const handleBackToMenu = () => {
    setScreen('menu');
  };

  const renderScreen = () => {
    switch (screen) {
      case 'menu':
        return (
          <MainMenu
            onStart={handleStart}
            onVocabulary={() => setScreen('vocabulary')}
            onMatching={() => setScreen('matching')}
            onChallenge={() => setScreen('challenge')}
            progress={progress}
            completedCount={completedCount}
            totalLessons={totalLessons}
            totalScore={gameState.totalScore}
            level={level}
            xpInLevel={xpInLevel}
            xpProgress={xpProgress}
          />
        );

      case 'map':
        return (
          <div>
            <Header score={gameState.totalScore} level={level} xpInLevel={xpInLevel} xpProgress={xpProgress} />
            <ProgressMap
              completedLessons={gameState.completedLessons}
              onSelectLesson={handleSelectLesson}
              onBack={handleBackToMenu}
              getStars={getStars}
            />
            {completedCount >= totalLessons && (
              <div style={{ padding: '16px 20px' }}>
                <button
                  className="btn btn-primary btn-large"
                  onClick={() => setScreen('final')}
                >
                  Ver resultados finales
                </button>
              </div>
            )}
          </div>
        );

      case 'lesson':
        return (
          <div>
            <Header score={gameState.totalScore} lesson={currentLesson?.id} level={level} xpInLevel={xpInLevel} xpProgress={xpProgress} />
            <LessonScreen
              lesson={currentLesson}
              questions={questions}
              questionIndex={questionIndex}
              lessonScore={lessonScore}
              lessonCorrect={lessonCorrect}
              onAnswer={answerQuestion}
              onNext={nextQuestion}
              onFinish={handleFinish}
              onExit={cancelLesson}
            />
          </div>
        );

      case 'final':
        return (
          <FinalScreen
            totalScore={gameState.totalScore}
            totalCorrect={gameState.totalCorrect}
            totalAnswered={gameState.totalAnswered}
            completedCount={completedCount}
            onRestart={handleRestart}
            onGoToMap={() => setScreen('map')}
          />
        );

      case 'vocabulary':
        return <VocabularyBrowser onBack={handleBackToMenu} />;

      case 'matching':
        return <MatchingGame onBack={handleBackToMenu} onAddPoints={addPoints} />;

      case 'challenge':
        return <ChallengeMode onBack={handleBackToMenu} onAddPoints={addPoints} />;

      default:
        return <div>Pantalla no encontrada</div>;
    }
  };

  return (
    <div className="app-container">
      {renderScreen()}
    </div>
  );
}

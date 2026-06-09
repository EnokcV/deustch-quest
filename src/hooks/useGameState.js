import { useState, useCallback, useEffect } from 'react';
import { lessons } from '../data/lessons.js';
import { loadState, saveState, resetState } from '../utils/storage.js';
import { generateQuestions } from '../utils/questions.js';

export function useGameState() {
  const [gameState, setGameState] = useState(() => loadState());
  const [currentLesson, setCurrentLesson] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [lessonScore, setLessonScore] = useState(0);
  const [lessonCorrect, setLessonCorrect] = useState(0);
  const [screen, setScreen] = useState('menu');
  const [wrongAnswers, setWrongAnswers] = useState([]);

  useEffect(() => {
    saveState(gameState);
  }, [gameState]);

  const totalLessons = lessons.length;
  const completedCount = gameState.completedLessons.length;
  const progress = Math.round((completedCount / totalLessons) * 100);
  const level = Math.floor(gameState.totalScore / 100) + 1;
  const xpInLevel = gameState.totalScore % 100;
  const xpProgress = xpInLevel / 100;

  const getStars = (lessonId) => {
    const correct = gameState.lessonCorrect[lessonId] || 0;
    const total = gameState.lessonTotal[lessonId] || 0;
    if (total === 0) return 0;
    const pct = correct / total;
    if (pct >= 0.9) return 3;
    if (pct >= 0.7) return 2;
    if (pct >= 0.5) return 1;
    return 0;
  };

  const startLesson = useCallback((lessonId) => {
    const lesson = lessons.find(l => l.id === lessonId);
    if (!lesson) return;

    const allVocab = lessons.flatMap(l => l.vocabulary);
    const qs = generateQuestions(lesson.vocabulary, allVocab, 8);
    setCurrentLesson(lesson);
    setQuestions(qs);
    setQuestionIndex(0);
    setLessonScore(0);
    setLessonCorrect(0);
    setWrongAnswers([]);
    setScreen('lesson');
  }, []);

  const answerQuestion = useCallback((isCorrect, question) => {
    setLessonScore(prev => prev + (isCorrect ? 10 : 0));
    setLessonCorrect(prev => prev + (isCorrect ? 1 : 0));
    if (!isCorrect) {
      setWrongAnswers(prev => [...prev, question]);
    }
  }, []);

  const nextQuestion = useCallback(() => {
    if (questionIndex < questions.length - 1) {
      setQuestionIndex(prev => prev + 1);
      return true;
    }
    return false;
  }, [questionIndex, questions.length]);

  const finishLesson = useCallback(() => {
    const lessonId = currentLesson.id;

    setGameState(prev => {
      const wasCompleted = prev.completedLessons.includes(lessonId);
      const newCompleted = wasCompleted
        ? prev.completedLessons
        : [...prev.completedLessons, lessonId];

      const prevLessonScore = prev.lessonScores[lessonId] || 0;
      const prevLessonCorrect = prev.lessonCorrect[lessonId] || 0;
      const prevLessonTotal = prev.lessonTotal[lessonId] || 0;

      const newScore = Math.max(prevLessonScore, lessonScore);
      const scoreDiff = wasCompleted
        ? (newScore - prevLessonScore)
        : lessonScore;

      return {
        ...prev,
        completedLessons: newCompleted,
        lessonScores: { ...prev.lessonScores, [lessonId]: newScore },
        lessonCorrect: { ...prev.lessonCorrect, [lessonId]: prevLessonCorrect + lessonCorrect },
        lessonTotal: { ...prev.lessonTotal, [lessonId]: prevLessonTotal + questions.length },
        totalScore: prev.totalScore + Math.max(0, scoreDiff),
        totalCorrect: prev.totalCorrect + lessonCorrect,
        totalAnswered: prev.totalAnswered + questions.length,
      };
    });

    setCurrentLesson(null);
    setQuestions([]);
    setQuestionIndex(0);
    setScreen('map');
  }, [currentLesson, lessonScore, lessonCorrect, questions.length]);

  const goToScreen = useCallback((s) => {
    setScreen(s);
  }, []);

  const cancelLesson = useCallback(() => {
    setCurrentLesson(null);
    setQuestions([]);
    setQuestionIndex(0);
    setLessonScore(0);
    setLessonCorrect(0);
    setWrongAnswers([]);
    setScreen('map');
  }, []);

  const addPoints = useCallback((points, correct, total) => {
    setGameState(prev => ({
      ...prev,
      totalScore: prev.totalScore + points,
      totalCorrect: prev.totalCorrect + correct,
      totalAnswered: prev.totalAnswered + total,
    }));
  }, []);

  const resetAll = useCallback(() => {
    resetState();
    setGameState(loadState());
    setCurrentLesson(null);
    setQuestions([]);
    setQuestionIndex(0);
    setLessonScore(0);
    setLessonCorrect(0);
    setScreen('menu');
  }, []);

  return {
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
    wrongAnswers,
    startLesson,
    answerQuestion,
    nextQuestion,
    finishLesson,
    cancelLesson,
    addPoints,
    setScreen,
    goToScreen,
    resetAll,
  };
}

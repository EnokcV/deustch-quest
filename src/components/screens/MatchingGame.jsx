import { useState, useEffect, useCallback } from 'react';
import { lessons } from '../../data/lessons.js';
import AudioButton from '../ui/AudioButton.jsx';

function shuffle(array) {
  const a = [...array];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function MatchingGame({ onBack, onAddPoints }) {
  const [pairs, setPairs] = useState([]);
  const [leftItems, setLeftItems] = useState([]);
  const [rightItems, setRightItems] = useState([]);
  const [selectedLeft, setSelectedLeft] = useState(null);
  const [selectedRight, setSelectedRight] = useState(null);
  const [matchedLeft, setMatchedLeft] = useState(new Set());
  const [matchedRight, setMatchedRight] = useState(new Set());
  const [attempts, setAttempts] = useState(0);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [round, setRound] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);

  const PAIRS_PER_ROUND = 5;

  const initRound = useCallback(() => {
    const allLessons = lessons;
    const allVocab = allLessons.flatMap(l => l.vocabulary);
    const shuffled = shuffle(allVocab);
    const selected = shuffled.slice(0, PAIRS_PER_ROUND).map((w, idx) => ({
      ...w,
      pairId: idx,
    }));
    setPairs(selected);
    setLeftItems(shuffle(selected.map(w => ({ text: w.de, pairId: w.pairId }))));
    setRightItems(shuffle(selected.map(w => ({ text: w.es, pairId: w.pairId }))));
    setSelectedLeft(null);
    setSelectedRight(null);
    setMatchedLeft(new Set());
    setMatchedRight(new Set());
    setShowResult(false);
    setIsProcessing(false);
  }, []);

  useEffect(() => {
    initRound();
  }, [initRound, round]);

  const handleLeftClick = (item) => {
    if (isProcessing || matchedLeft.has(item.pairId) || gameOver) return;
    setSelectedLeft(item);
    if (selectedRight) {
      checkMatch(item, selectedRight);
    }
  };

  const handleRightClick = (item) => {
    if (isProcessing || matchedRight.has(item.pairId) || gameOver) return;
    setSelectedRight(item);
    if (selectedLeft) {
      checkMatch(selectedLeft, item);
    }
  };

  const checkMatch = (left, right) => {
    setIsProcessing(true);
    setAttempts(prev => prev + 1);

    if (left.pairId === right.pairId) {
      setMatchedLeft(prev => new Set([...prev, left.pairId]));
      setMatchedRight(prev => new Set([...prev, right.pairId]));
      setScore(prev => prev + 10);
      setSelectedLeft(null);
      setSelectedRight(null);
      setIsProcessing(false);

      if (matchedLeft.size + 1 >= PAIRS_PER_ROUND) {
        setGameOver(true);
        setShowResult(true);
      }
    } else {
      setTimeout(() => {
        setSelectedLeft(null);
        setSelectedRight(null);
        setIsProcessing(false);
      }, 500);
    }
  };

  const handleNextRound = () => {
    if (round < 3) {
      setRound(prev => prev + 1);
      setAttempts(0);
      setGameOver(false);
    } else {
      onAddPoints(score, 0, 0);
      onBack();
    }
  };

  const handleFinish = () => {
    onAddPoints(score, 0, 0);
    onBack();
  };

  const getLeftClass = (item) => {
    if (matchedLeft.has(item.pairId)) return 'match-item matched';
    if (selectedLeft?.pairId === item.pairId) return 'match-item selected';
    return 'match-item';
  };

  const getRightClass = (item) => {
    if (matchedRight.has(item.pairId)) return 'match-item matched';
    if (selectedRight?.pairId === item.pairId) return 'match-item selected';
    return 'match-item';
  };

  return (
    <div className="matching-game">
      <div className="matching-header">
        <button className="btn btn-outline btn-small" onClick={handleFinish}>
          ← Salir
        </button>
        <h2>🧩 Juego de Parejas</h2>
        <div className="matching-score">★ {score}</div>
      </div>

      <p className="matching-subtitle">
        Ronda {round}/3 — Relaciona cada palabra alemana con su traducción
      </p>

      <div className="match-attempts">
        Intentos: {attempts} | Parejas: {matchedLeft.size}/{PAIRS_PER_ROUND}
      </div>

      {!showResult && (
        <div className="match-grid">
          <div className="match-column">
            <h3>Alemán</h3>
            {leftItems.map(item => (
              <button
                key={item.pairId}
                className={getLeftClass(item)}
                onClick={() => handleLeftClick(item)}
                disabled={matchedLeft.has(item.pairId) || isProcessing}
              >
                <span>{item.text}</span>
                {item.pairId === selectedLeft?.pairId && !matchedLeft.has(item.pairId) && (
                  <span className="match-check-hint">¿?</span>
                )}
              </button>
            ))}
          </div>
          <div className="match-column">
            <h3>Español</h3>
            {rightItems.map(item => (
              <button
                key={item.pairId}
                className={getRightClass(item)}
                onClick={() => handleRightClick(item)}
                disabled={matchedRight.has(item.pairId) || isProcessing}
              >
                <span>{item.text}</span>
                {item.pairId === selectedRight?.pairId && !matchedRight.has(item.pairId) && (
                  <span className="match-check-hint">¿?</span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {showResult && (
        <div className="match-result">
          <div className="match-result-icon">🎉</div>
          <h3>¡Ronda completada!</h3>
          <p>Puntos en esta ronda: {score}</p>
          {round < 3 && (
            <button className="btn btn-primary btn-large" onClick={handleNextRound}>
              Siguiente ronda →
            </button>
          )}
          {round >= 3 && (
            <div>
              <p style={{ marginBottom: 16, color: 'var(--text-muted)' }}>
                ¡Juego completado! Total: {score} puntos
              </p>
              <button className="btn btn-primary btn-large" onClick={handleFinish}>
                Volver al menú
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

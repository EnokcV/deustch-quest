import { useState, useEffect } from 'react';
import { lessons } from '../../data/lessons.js';
import { generateQuestions } from '../../utils/questions.js';
import AudioButton from '../ui/AudioButton.jsx';

export default function ChallengeMode({ onBack, onAddPoints }) {
  const [questions, setQuestions] = useState([]);
  const [qIndex, setQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [typedAnswer, setTypedAnswer] = useState('');
  const [hasAnswered, setHasAnswered] = useState(false);
  const [challengeDone, setChallengeDone] = useState(false);
  const [tfAnswer, setTfAnswer] = useState(null);

  const TOTAL = 10;

  useEffect(() => {
    const allVocab = lessons.flatMap(l => l.vocabulary);
    const qs = generateQuestions(allVocab, allVocab, TOTAL);
    setQuestions(qs);
  }, []);

  const question = questions[qIndex];

  const handleOptionClick = (option) => {
    if (hasAnswered) return;
    setSelectedOption(option);
    setHasAnswered(true);
    const correct = option === question.correctAnswer;
    setScore(prev => prev + (correct ? 10 : 0));
    setCorrect(prev => prev + (correct ? 1 : 0));
    setIsCorrect(correct);
    setShowFeedback(true);
  };

  const handleTfClick = (value) => {
    if (hasAnswered) return;
    setTfAnswer(value);
    setHasAnswered(true);
    const correct = (value === 'Verdadero' && question.isTrue) ||
                    (value === 'Falso' && !question.isTrue);
    setScore(prev => prev + (correct ? 10 : 0));
    setCorrect(prev => prev + (correct ? 1 : 0));
    setIsCorrect(correct);
    setShowFeedback(true);
  };

  const handleTranslateSubmit = () => {
    if (hasAnswered || !typedAnswer.trim()) return;
    setHasAnswered(true);
    const normalize = (s) => s.trim().toLowerCase().replace(/[.,!?]/g, '');
    const correct = normalize(typedAnswer) === normalize(question.correctAnswer);
    setScore(prev => prev + (correct ? 10 : 0));
    setCorrect(prev => prev + (correct ? 1 : 0));
    setIsCorrect(correct);
    setShowFeedback(true);
  };

  const handleNext = () => {
    setShowFeedback(false);
    setSelectedOption(null);
    setTypedAnswer('');
    setTfAnswer(null);
    setHasAnswered(false);

    if (qIndex < TOTAL - 1) {
      setQIndex(prev => prev + 1);
    } else {
      setChallengeDone(true);
      onAddPoints(score, correct, TOTAL);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && question?.type === 'translate' && !hasAnswered) {
      handleTranslateSubmit();
    }
  };

  if (!question && !challengeDone) {
    return <div className="lesson-screen"><p>Cargando preguntas...</p></div>;
  }

  if (challengeDone) {
    const pct = Math.round((correct / TOTAL) * 100);
    return (
      <div className="final-screen" style={{ minHeight: '80vh' }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>⚡</div>
        <h1>¡Desafío completado!</h1>
        <div className="final-stats" style={{ marginTop: 24 }}>
          <div className="final-stat">
            <div className="stat-value" style={{ color: 'var(--gold)' }}>{score}</div>
            <div className="stat-label">Puntos</div>
          </div>
          <div className="final-stat">
            <div className="stat-value" style={{ color: 'var(--blue)' }}>{correct}/{TOTAL}</div>
            <div className="stat-label">Correctas</div>
          </div>
          <div className="final-stat">
            <div className="stat-value" style={{ color: 'var(--green)' }}>{pct}%</div>
            <div className="stat-label">Aciertos</div>
          </div>
        </div>
        <button className="btn btn-primary btn-large" style={{ marginTop: 24 }} onClick={onBack}>
          Volver al menú
        </button>
      </div>
    );
  }

  const renderQuestion = () => {
    switch (question.type) {
      case 'multiple':
      case 'multiple-reverse':
        return (
          <div>
            <div className="audio-row">
              <AudioButton text={question.word.de} />
            </div>
            <div className="options-grid">
              {question.options.map((opt, i) => {
                let cls = 'option-btn';
                if (hasAnswered) {
                  if (opt === question.correctAnswer) cls += ' correct';
                  else if (opt === selectedOption && !isCorrect) cls += ' incorrect';
                } else if (selectedOption === opt) {
                  cls += ' selected';
                }
                return (
                  <button
                    key={i}
                    className={cls}
                    onClick={() => handleOptionClick(opt)}
                    disabled={hasAnswered}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        );

      case 'truefalse':
        return (
          <div className="tf-buttons">
            {['Verdadero', 'Falso'].map(val => {
              let cls = 'tf-btn';
              if (hasAnswered) {
                if (val === question.correctAnswer) cls += ' selected-true';
                else if (val === tfAnswer && !isCorrect) cls += ' selected-false';
              }
              return (
                <button
                  key={val}
                  className={cls}
                  onClick={() => handleTfClick(val)}
                  disabled={hasAnswered}
                >
                  {val === 'Verdadero' ? '✓ Verdadero' : '✗ Falso'}
                </button>
              );
            })}
          </div>
        );

      case 'translate':
        return (
          <div className="translation-input-group">
            <div className="audio-row">
              <AudioButton text={question.word.de} />
            </div>
            <input
              className={`translation-input ${hasAnswered ? (isCorrect ? 'correct' : 'incorrect') : ''}`}
              type="text"
              value={typedAnswer}
              onChange={(e) => setTypedAnswer(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Escribe tu respuesta..."
              disabled={hasAnswered}
              autoFocus
            />
            {!hasAnswered && (
              <button
                className="btn-submit"
                onClick={handleTranslateSubmit}
                disabled={!typedAnswer.trim()}
              >
                Comprobar
              </button>
            )}
          </div>
        );

      default:
        return <p>Tipo de pregunta desconocido</p>;
    }
  };

  return (
    <div className="lesson-screen">
      <div className="lesson-header">
        <h2>⚡ Desafío Rápido</h2>
        <div className="progress">Pregunta {qIndex + 1} de {TOTAL}</div>
      </div>

      <div className="score-row">
        <span>Puntuación: <span className="score-value">{score}</span></span>
        <span>Correctas: <span className="score-value">{correct}</span></span>
      </div>

      <div className="question-card">
        <div className="question-prompt">
          {question.prompt}
        </div>
        {renderQuestion()}
      </div>

      {hasAnswered && (
        <button className="btn btn-primary btn-large" onClick={handleNext}>
          {qIndex < TOTAL - 1 ? 'Siguiente →' : 'Ver resultados'}
        </button>
      )}

      {showFeedback && (
        <div className={`feedback ${isCorrect ? 'correct' : 'incorrect'}`}>
          {isCorrect
            ? '✓ ¡Correcto! +10 puntos'
            : `✗ Incorrecto. Respuesta: ${question.correctAnswer}`}
        </div>
      )}
    </div>
  );
}

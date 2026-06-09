import { useState, useEffect } from 'react';
import AudioButton from '../ui/AudioButton.jsx';
import ExitConfirmModal from '../ui/ExitConfirmModal.jsx';

export default function LessonScreen({
  lesson,
  questions,
  questionIndex,
  lessonScore,
  lessonCorrect,
  onAnswer,
  onNext,
  onFinish,
  onExit,
}) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [typedAnswer, setTypedAnswer] = useState('');
  const [tfAnswer, setTfAnswer] = useState(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [isLast, setIsLast] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);

  const question = questions[questionIndex];

  useEffect(() => {
    setSelectedOption(null);
    setShowFeedback(false);
    setIsCorrect(false);
    setTypedAnswer('');
    setTfAnswer(null);
    setHasAnswered(false);
    setIsLast(questionIndex === questions.length - 1);
  }, [questionIndex, questions.length]);

  if (!question) return null;

  const handleOptionClick = (option) => {
    if (hasAnswered) return;
    setSelectedOption(option);
    setHasAnswered(true);

    const correct = option === question.correctAnswer;
    setIsCorrect(correct);
    setShowFeedback(true);
    onAnswer(correct, question);
  };

  const handleTfClick = (value) => {
    if (hasAnswered) return;
    setTfAnswer(value);
    setHasAnswered(true);

    const correct = (value === 'Verdadero' && question.isTrue) ||
                    (value === 'Falso' && !question.isTrue);
    setIsCorrect(correct);
    setShowFeedback(true);
    onAnswer(correct, question);
  };

  const handleTranslateSubmit = () => {
    if (hasAnswered || !typedAnswer.trim()) return;
    setHasAnswered(true);

    const normalize = (s) => s.trim().toLowerCase().replace(/[.,!?]/g, '');
    const correct = normalize(typedAnswer) === normalize(question.correctAnswer);
    setIsCorrect(correct);
    setShowFeedback(true);
    onAnswer(correct, question);
  };

  const handleNext = () => {
    setShowFeedback(false);
    const hasNext = onNext();
    if (!hasNext) {
      onFinish();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && question.type === 'translate' && !hasAnswered) {
      handleTranslateSubmit();
    }
  };

  const handleExit = () => {
    setShowExitModal(true);
  };

  const confirmExit = () => {
    setShowExitModal(false);
    onExit();
  };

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

  const questionNumber = questionIndex + 1;
  const totalQuestions = questions.length;

  return (
    <div className="lesson-screen">
      <div className="lesson-top-bar">
        <button className="btn btn-outline btn-small" onClick={handleExit}>
          ✕ Salir
        </button>
        <div className="progress-dots">
          {questions.map((_, i) => (
            <div
              key={i}
              className={`progress-dot ${i < questionIndex ? 'done' : ''} ${i === questionIndex ? 'active' : ''}`}
            />
          ))}
        </div>
        <div style={{ width: 70 }} />
      </div>

      <div className="lesson-header">
        <h2>{lesson.titleDe}</h2>
        <div className="progress">Pregunta {questionNumber} de {totalQuestions}</div>
      </div>

      <div className="score-row">
        <span>Puntuación: <span className="score-value">{lessonScore}</span></span>
        <span>Correctas: <span className="score-value">{lessonCorrect}</span></span>
      </div>

      <div className="question-card">
        <div className="question-prompt">
          <span className="prompt-label">Lección {lesson.id}</span>
          {question.prompt}
        </div>

        {renderQuestion()}
      </div>

      {hasAnswered && (
        <button className="btn btn-primary btn-large" onClick={handleNext}>
          {isLast ? 'Terminar lección' : 'Siguiente →'}
        </button>
      )}

      {showFeedback && (
        <div className={`feedback ${isCorrect ? 'correct' : 'incorrect'}`}>
          {isCorrect
            ? '✓ ¡Correcto! +10 puntos'
            : `✗ Incorrecto. Respuesta: ${question.correctAnswer}`}
        </div>
      )}

      {showExitModal && (
        <ExitConfirmModal
          onConfirm={confirmExit}
          onCancel={() => setShowExitModal(false)}
        />
      )}
    </div>
  );
}

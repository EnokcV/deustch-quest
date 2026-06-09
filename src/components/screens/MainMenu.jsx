import { useState } from 'react';
import ProgressBar from '../ui/ProgressBar.jsx';
import InstructionModal from './InstructionModal.jsx';

export default function MainMenu({
  onStart,
  onVocabulary,
  onMatching,
  onChallenge,
  progress,
  completedCount,
  totalLessons,
  totalScore,
  level,
  xpInLevel,
  xpProgress,
}) {
  const [showInstructions, setShowInstructions] = useState(false);

  return (
    <div className="main-menu">
      <div className="logo">🇩🇪</div>
      <h1>Deutsch Quest</h1>
      <p className="subtitle">Aprende alemán jugando</p>

      <div className="menu-total-score">
        ★ <span>{totalScore}</span> puntos
      </div>
      {level && (
        <div className="menu-level">
          <span className="level-badge">Nivel {level}</span>
          <div className="menu-xp-bar">
            <div className="xp-bar-track">
              <div className="xp-bar-fill" style={{ width: `${xpProgress * 100}%` }} />
            </div>
            <span className="xp-bar-text">{xpInLevel}/100 XP</span>
          </div>
        </div>
      )}

      <ProgressBar value={completedCount} max={totalLessons} />

      <button className="btn btn-primary btn-large" onClick={onStart}>
        {completedCount > 0 ? 'Continuar lecciones' : 'Comenzar lecciones'}
      </button>

      <div className="menu-divider">
        <span>Herramientas de estudio</span>
      </div>

      <div className="menu-tools">
        <button className="btn-tool" onClick={onVocabulary}>
          <span className="tool-icon">📖</span>
          <span className="tool-label">Vocabulario</span>
          <span className="tool-desc">Buscar y explorar palabras</span>
        </button>
        <button className="btn-tool" onClick={onMatching}>
          <span className="tool-icon">🧩</span>
          <span className="tool-label">Juego de parejas</span>
          <span className="tool-desc">Relaciona alemán y español</span>
        </button>
        <button className="btn-tool" onClick={onChallenge}>
          <span className="tool-icon">⚡</span>
          <span className="tool-label">Desafío rápido</span>
          <span className="tool-desc">10 preguntas al azar</span>
        </button>
      </div>

      <button className="btn btn-outline btn-large" style={{ marginTop: 8 }} onClick={() => setShowInstructions(true)}>
        Instrucciones
      </button>

      {showInstructions && <InstructionModal onClose={() => setShowInstructions(false)} />}
    </div>
  );
}

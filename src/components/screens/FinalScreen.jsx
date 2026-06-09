import { getClassification } from '../../utils/classification.js';

export default function FinalScreen({
  totalScore,
  totalCorrect,
  totalAnswered,
  completedCount,
  onRestart,
  onGoToMap,
}) {
  const percentage = totalAnswered > 0
    ? Math.round((totalCorrect / totalAnswered) * 100)
    : 0;
  const classification = getClassification(percentage);

  return (
    <div className="final-screen">
      <div className="trophy">{classification.emoji}</div>
      <h1>¡Juego Completado!</h1>

      <div className={`final-rank ${classification.rank}`}>
        {classification.level}
      </div>

      <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>
        {classification.description}
      </p>

      <div className="final-stats">
        <div className="final-stat">
          <div className="stat-value" style={{ color: 'var(--gold)' }}>{totalScore}</div>
          <div className="stat-label">Puntos</div>
        </div>
        <div className="final-stat">
          <div className="stat-value" style={{ color: 'var(--blue)' }}>{percentage}%</div>
          <div className="stat-label">Aciertos</div>
        </div>
        <div className="final-stat">
          <div className="stat-value" style={{ color: 'var(--green)' }}>{completedCount}/12</div>
          <div className="stat-label">Lecciones</div>
        </div>
      </div>

      <div className="final-buttons">
        <button className="btn btn-primary btn-large" onClick={onGoToMap}>
          Volver al mapa
        </button>
        <button className="btn btn-outline btn-large" onClick={onRestart}>
          Reiniciar juego
        </button>
      </div>
    </div>
  );
}

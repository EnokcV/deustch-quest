export default function Header({ score, lesson, level, xpInLevel, xpProgress }) {
  return (
    <header className="header">
      <span className="header-title">Deutsch Quest</span>
      <div className="header-stats">
        {lesson && (
          <span>Lección {lesson}</span>
        )}
        {!lesson && level !== undefined && (
          <span className="level-badge">Nv. {level}</span>
        )}
        <span className="score">★ {score}</span>
      </div>
      {!lesson && level !== undefined && (
        <div className="header-xp-bar">
          <div className="xp-bar-track">
            <div className="xp-bar-fill" style={{ width: `${xpProgress * 100}%` }} />
          </div>
          <span className="xp-bar-text">{xpInLevel}/100</span>
        </div>
      )}
    </header>
  );
}

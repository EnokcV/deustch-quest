import { lessons } from '../../data/lessons.js';

function Stars({ count }) {
  if (count === 0) return null;
  return (
    <span className="node-stars">
      {'★'.repeat(count)}{'☆'.repeat(3 - count)}
    </span>
  );
}

export default function ProgressMap({ completedLessons, onSelectLesson, onBack, getStars }) {
  const isUnlocked = (id) => {
    if (id === 1) return true;
    return completedLessons.includes(id - 1);
  };

  const isCompleted = (id) => completedLessons.includes(id);
  const isCurrent = (id) => isUnlocked(id) && !isCompleted(id);

  return (
    <div className="progress-map">
      <div className="map-top-bar">
        <button className="btn btn-outline btn-small" onClick={onBack}>
          ← Menú
        </button>
        <h2>🗺️ Mapa de Progreso</h2>
        <div style={{ width: 80 }} />
      </div>

      <div className="map-nodes">
        {lessons.map((lesson, idx) => {
          const unlocked = isUnlocked(lesson.id);
          const completed = isCompleted(lesson.id);
          const current = isCurrent(lesson.id);
          const stars = getStars ? getStars(lesson.id) : 0;

          const handleClick = () => {
            if (unlocked) onSelectLesson(lesson.id);
          };

          return (
            <div key={lesson.id}>
              <div
                className={`map-node ${completed ? 'completed' : ''} ${unlocked && !completed ? 'unlocked' : ''} ${current ? 'current' : ''} ${!unlocked ? 'locked' : ''}`}
                onClick={handleClick}
              >
                <div className={`node-icon ${completed ? 'check-icon' : unlocked ? 'number-icon' : 'locked-icon'}`}>
                  {completed ? '✓' : unlocked ? lesson.id : '🔒'}
                </div>
                <div className="node-info">
                  <div className="node-title">{lesson.titleDe}</div>
                  <div className="node-lesson">Lección {lesson.id}</div>
                  {completed && <Stars count={stars} />}
                </div>
                {current && <span className="node-current-tag">¡Ahora!</span>}
              </div>
              {idx < lessons.length - 1 && (
                <div className={`node-connector ${completed ? 'done' : ''}`} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

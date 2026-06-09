import { useState } from 'react';
import { lessons } from '../../data/lessons.js';
import AudioButton from '../ui/AudioButton.jsx';

export default function VocabularyBrowser({ onBack }) {
  const [search, setSearch] = useState('');
  const [filterLesson, setFilterLesson] = useState(0);

  const allWords = lessons.flatMap((lesson, idx) =>
    lesson.vocabulary.map(w => ({ ...w, lessonId: lesson.id, lessonTitle: lesson.titleDe }))
  );

  const filtered = allWords.filter(w => {
    const matchesSearch = search === '' ||
      w.de.toLowerCase().includes(search.toLowerCase()) ||
      w.es.toLowerCase().includes(search.toLowerCase());
    const matchesLesson = filterLesson === 0 || w.lessonId === filterLesson;
    return matchesSearch && matchesLesson;
  });

  return (
    <div className="vocab-browser">
      <div className="vocab-header">
        <button className="btn btn-outline btn-small" onClick={onBack}>
          ← Volver
        </button>
        <h2>📖 Vocabulario</h2>
        <div style={{ width: 80 }} />
      </div>

      <div className="vocab-controls">
        <input
          className="vocab-search"
          type="text"
          placeholder="Buscar palabra..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          autoFocus
        />
        <select
          className="vocab-filter"
          value={filterLesson}
          onChange={e => setFilterLesson(Number(e.target.value))}
        >
          <option value={0}>Todas las lecciones</option>
          {lessons.map(l => (
            <option key={l.id} value={l.id}>Lección {l.id}: {l.titleDe}</option>
          ))}
        </select>
      </div>

      <div className="vocab-count">
        {filtered.length} palabras encontradas
      </div>

      <div className="vocab-list">
        {filtered.map((w, i) => (
          <div key={i} className="vocab-item">
            <div className="vocab-word">
              <span className="vocab-de">{w.de}</span>
              <span className="vocab-es">{w.es}</span>
            </div>
            <div className="vocab-actions">
              <span className="vocab-lesson-tag">L{w.lessonId}</span>
              <AudioButton text={w.de} />
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="vocab-empty">No se encontraron palabras.</p>
        )}
      </div>
    </div>
  );
}

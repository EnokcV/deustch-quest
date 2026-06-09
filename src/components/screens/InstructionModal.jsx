export default function InstructionModal({ onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <h2>📖 Instrucciones</h2>
        <p>
          Deutsch Quest es un juego educativo para aprender vocabulario alemán.
          Completa las 12 lecciones y consigue la mejor puntuación.
        </p>
        <ul className="instruction-list">
          <li><span className="emoji">🗺️</span> Avanza por el mapa de progreso</li>
          <li><span className="emoji">✅</span> Cada lección desbloquea la siguiente</li>
          <li><span className="emoji">⭐</span> +10 puntos por respuesta correcta</li>
          <li><span className="emoji">🔊</span> Escucha la pronunciación alemana</li>
          <li><span className="emoji">📖</span> Explora todo el vocabulario</li>
          <li><span className="emoji">🧩</span> Juego de parejas alemán-español</li>
          <li><span className="emoji">⚡</span> Desafío rápido de 10 preguntas</li>
          <li><span className="emoji">🏆</span> Consigue el rango Deutsch Meister</li>
        </ul>
        <button className="btn btn-primary" onClick={onClose}>
          Entendido
        </button>
      </div>
    </div>
  );
}

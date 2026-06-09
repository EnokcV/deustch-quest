export default function ExitConfirmModal({ onConfirm, onCancel }) {
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <h2>¿Salir de la lección?</h2>
        <p style={{ textAlign: 'center', marginBottom: 24 }}>
          Perderás tu progreso en esta lección.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button className="btn btn-primary" onClick={onConfirm}>
            Salir
          </button>
          <button className="btn btn-outline" onClick={onCancel}>
            Seguir estudiando
          </button>
        </div>
      </div>
    </div>
  );
}

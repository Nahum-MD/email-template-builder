
function TemplateCard({
  name,
  description,
  subject,
  category,
  status,
  updatedAt,
  onSelect,
  onDuplicate,
  onDelete,
  isSelected,
}) {
  const formattedDate = updatedAt
    ? new Date(updatedAt).toLocaleDateString('es-MX')
    : 'Sin fecha';

  function handleAction(e, callback) {
    e.stopPropagation();
    callback();
  }

  return (
    <article
      className={`template-card ${isSelected ? 'selected' : ''}`}
      aria-label={`Plantilla ${name}`}
    >
      <button
        type="button"
        className="template-card-select"
        onClick={onSelect}
        aria-pressed={isSelected}
      >
        <div className="template-card-header">
          <span className="template-category">
            {category}
          </span>

          <span
            className={`template-status ${status.toLowerCase()}`}
          >
            {status}
          </span>
        </div>

        <h3>{name}</h3>

        <p>{description}</p>

        <div className="template-subject">
          <strong>Asunto:</strong> {subject}
        </div>

        <div className="template-card-footer">
          <small>Actualizada: {formattedDate}</small>
        </div>

        <span className="template-selection-label">
          {isSelected ? 'Plantilla seleccionada' : 'Seleccionar plantilla'}
        </span>
      </button>

      <div className="template-actions">
        <button
          type="button"
          onClick={(e) => handleAction(e, onDuplicate)}
        >
          Duplicar
        </button>

        <button
          type="button"
          onClick={(e) => handleAction(e, onDelete)}
        >
          Eliminar
        </button>
      </div>
    </article>
  );
}

export default TemplateCard;

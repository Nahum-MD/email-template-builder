
import TemplateCard from './TemplateCard';

function TemplateGallery({
  templates,
  selectedTemplate,
  onSelect,
  onDuplicate,
  onDelete,
}) {
  if (templates.length === 0) {
    return (
      <div className="empty-state">
        <span>📂</span>
        <h3>No se encontraron plantillas</h3>
        <p>Intenta cambiar los filtros de búsqueda.</p>
      </div>
    );
  }

  return (
    <div className="templates">
      {templates.map((template) => (
        <TemplateCard
          key={template.id}
          {...template}
          isSelected={selectedTemplate?.id === template.id}
          onSelect={() => onSelect(template)}
          onDuplicate={() => onDuplicate(template.id)}
          onDelete={() => onDelete(template.id)}
        />
      ))}
    </div>
  );
}

export default TemplateGallery;

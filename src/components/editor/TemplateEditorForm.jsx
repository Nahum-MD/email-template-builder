import { VARIABLES } from '../../utils/variables';

function TemplateEditorForm({ values, onChange, onSave, onClose }) {
  function appendToSubject(key) {
    onChange('subject', `${values.subject.trimEnd()} {{${key}}}`.trimStart());
  }

  return (
    <div className="editor-form-container">
      <div className="variables-toolbar">
        <span className="toolbar-title">Variables en el asunto:</span>

        {VARIABLES.map((variable) => (
          <button
            key={variable.key}
            type="button"
            className="var-btn"
            onClick={() => appendToSubject(variable.key)}
          >
            + {variable.label}
          </button>
        ))}
      </div>

      <div className="editor-form">
        <label>
          Nombre de la plantilla:
          <input
            value={values.name}
            onChange={(e) => onChange('name', e.target.value)}
          />
        </label>

        <label>
          Descripción:
          <textarea
            value={values.description}
            onChange={(e) => onChange('description', e.target.value)}
          />
        </label>

        <label>
          Asunto:
          <input
            value={values.subject}
            onChange={(e) => onChange('subject', e.target.value)}
          />
        </label>

        <label>
          Categoría:
          <select
            value={values.category}
            onChange={(e) => onChange('category', e.target.value)}
          >
            <option value="Welcome">Welcome</option>
            <option value="Promotion">Promotion</option>
            <option value="Newsletter">Newsletter</option>
            <option value="Recovery">Recovery</option>
          </select>
        </label>

        <div className="editor-buttons">
          <button type="button" onClick={onSave} className="save-btn">
            Guardar cambios
          </button>

          <button type="button" onClick={onClose} className="deselect-btn">
            Cerrar editor
          </button>
        </div>
      </div>
    </div>
  );
}

export default TemplateEditorForm;
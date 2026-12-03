
import { useState } from 'react';

function CreateTemplateModal({ onClose, onCreate }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState('Welcome');
  const [status, setStatus] = useState('Draft');

  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !subject.trim()) {
      alert('El nombre y el asunto son obligatorios.');
      return;
    }

    onCreate({
      name: name.trim(),
      description: description.trim(),
      subject: subject.trim(),
      category,
      status,
    });

    onClose();
  }

  return (
    <div className="modal-overlay" onMouseDown={onClose}>
      <div
        className="create-modal"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <h2>Nueva plantilla</h2>
            <p>Configura la información inicial de tu email.</p>
          </div>

          <button
            type="button"
            className="modal-close"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <label>
            Nombre de la plantilla *

            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej. Welcome Email"
              required
            />
          </label>

          <label>
            Descripción

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe el propósito de la plantilla..."
            />
          </label>

          <label>
            Asunto del correo *

            <input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Ej. ¡Bienvenido a nuestra comunidad!"
              required
            />
          </label>

          <label>
            Categoría

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="Welcome">Welcome</option>
              <option value="Promotion">Promotion</option>
              <option value="Newsletter">Newsletter</option>
              <option value="Recovery">Recovery</option>
            </select>
          </label>

          <label>
            Estado inicial

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Draft">Draft</option>
              <option value="Active">Active</option>
            </select>
          </label>

          <div className="modal-actions">
            <button
              type="button"
              className="deselect-btn"
              onClick={onClose}
            >
              Cancelar
            </button>

            <button type="submit" className="save-btn">
              Crear plantilla
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateTemplateModal;

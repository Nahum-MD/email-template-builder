import { useState } from 'react';

import { nameFromFileName } from '../../utils/previewHtml';

// localStorage tiene un límite cercano a 5 MB en total
const MAX_HTML_LENGTH = 1_500_000;

function ImportHtmlModal({ onClose, onImport }) {
  const [html, setHtml] = useState('');
  const [fileName, setFileName] = useState('');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState('Promotion');
  const [status, setStatus] = useState('Draft');
  const [error, setError] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  async function readFile(file) {
    if (!file) return;

    const isHtmlFile =
      file.type === 'text/html' || /\.html?$/i.test(file.name);

    if (!isHtmlFile) {
      setError('Ese archivo no parece ser un .html. Intenta con otro.');
      return;
    }

    try {
      const text = await file.text();

      setHtml(text);
      setFileName(file.name);
      setError('');

      if (!name.trim()) {
        setName(nameFromFileName(file.name));
      }
    } catch (readError) {
      console.error('No se pudo leer el archivo:', readError);
      setError('No se pudo leer el archivo. Intenta con otro.');
    }
  }

  function handleFileChange(e) {
    readFile(e.target.files?.[0]);
  }

  function handleDragOver(e) {
    e.preventDefault();
    setIsDragging(true);
  }

  function handleDragLeave(e) {
    e.preventDefault();
    setIsDragging(false);
  }

  function handleDrop(e) {
    e.preventDefault();
    setIsDragging(false);
    readFile(e.dataTransfer.files?.[0]);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!html.trim() || !html.includes('<')) {
      setError('Selecciona un archivo .html o pega el código de tu email.');
      return;
    }

    if (html.length > MAX_HTML_LENGTH) {
      setError('El archivo es demasiado grande. El máximo es de 1.5 MB.');
      return;
    }

    if (!name.trim()) {
      setError('Escribe un nombre para la plantilla.');
      return;
    }

    onImport({
      name: name.trim(),
      description: description.trim(),
      subject: subject.trim() || name.trim(),
      category,
      status,
      html,
    });

    onClose();
  }

  return (
    <div className="modal-overlay" onMouseDown={onClose}>
      <div
        className="create-modal import-modal"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <h2>Importar email HTML</h2>
            <p>
              Carga un email ya maquetado y visualízalo tal como se ve en el
              navegador.
            </p>
          </div>

          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Cerrar"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <label
            className={`dropzone ${isDragging ? 'dragging' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <span className="dropzone-icon">📄</span>
            <span>
              <strong>Arrastra tu archivo .html aquí</strong>
              <br />o haz clic para seleccionarlo
            </span>
            <input
              type="file"
              accept=".html,.htm,text/html"
              onChange={handleFileChange}
            />
          </label>

          {fileName && (
            <p className="file-selected">Archivo cargado: {fileName}</p>
          )}

          <label className="html-paste">
            O pega el código aquí
            <textarea
              value={html}
              onChange={(e) => setHtml(e.target.value)}
              placeholder="<!DOCTYPE html>..."
              spellCheck={false}
            />
          </label>

          <label>
            Nombre de la plantilla *
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej. Racing Boletín"
            />
          </label>

          <label>
            Descripción
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe el propósito del email..."
            />
          </label>

          <label>
            Asunto del correo
            <input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Si lo dejas vacío se usa el nombre"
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
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="Draft">Draft</option>
              <option value="Active">Active</option>
            </select>
          </label>

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          <div className="modal-actions">
            <button type="button" className="deselect-btn" onClick={onClose}>
              Cancelar
            </button>

            <button type="submit" className="save-btn">
              Importar email
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ImportHtmlModal;
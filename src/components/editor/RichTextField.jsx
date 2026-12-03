import { useRef } from 'react';

import { applyFormat, insertAt } from '../../utils/richText';

// Textarea con una mini barra para personalizar una palabra del texto:
// negritas, color, enlace y salto de línea. Los formatos se combinan entre sí.
function RichTextField({ value, onChange }) {
  const textareaRef = useRef(null);

  // Deja seleccionada la palabra formateada para poder encadenar otro formato
  function restoreSelection(start, end) {
    const el = textareaRef.current;
    if (!el) return;

    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start, end);
    });
  }

  function format(changes, emptyMessage) {
    const el = textareaRef.current;
    if (!el) return;

    const result = applyFormat(value, el.selectionStart, el.selectionEnd, changes);

    if (!result) {
      alert(emptyMessage);
      return;
    }

    onChange(result.text);
    restoreSelection(result.selectionStart, result.selectionEnd);
  }

  function handleBold() {
    format(
      { bold: true },
      'Selecciona primero la palabra o frase que quieres poner en negritas.'
    );
  }

  function handleColor(e) {
    format(
      { color: e.target.value },
      'Selecciona primero la palabra o frase a la que quieres darle color.'
    );
  }

  function handleLink() {
    const el = textareaRef.current;
    if (!el) return;

    if (el.selectionStart === el.selectionEnd) {
      alert('Selecciona primero la palabra o frase que quieres enlazar.');
      return;
    }

    const url = window.prompt('URL del enlace (deja vacío para quitarlo):', 'https://');

    // Cancelar el diálogo no cambia nada; vaciarlo quita el enlace
    if (url === null) return;

    format({ href: url.trim() || undefined }, '');
  }

  function handleLineBreak() {
    const el = textareaRef.current;
    if (!el) return;

    const result = insertAt(value, el.selectionStart, '\n');

    onChange(result.text);
    restoreSelection(result.cursor, result.cursor);
  }

  return (
    <div className="rich-text-field">
      <div className="rich-text-toolbar">
        <button
          type="button"
          className="rich-text-btn"
          onMouseDown={(e) => e.preventDefault()}
          onClick={handleBold}
          title="Negritas (se puede combinar con color y enlace)"
        >
          <strong>N</strong>
        </button>

        <label className="rich-text-color" title="Color de la selección">
          🎨
          <input type="color" onChange={handleColor} />
        </label>

        <button
          type="button"
          className="rich-text-btn"
          onMouseDown={(e) => e.preventDefault()}
          onClick={handleLink}
          title="Enlazar la selección"
        >
          🔗
        </button>

        <button
          type="button"
          className="rich-text-btn"
          onMouseDown={(e) => e.preventDefault()}
          onClick={handleLineBreak}
          title="Insertar un salto de línea en el cursor"
        >
          ⏎
        </button>
      </div>

      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />

      <small className="rich-text-hint">
        Selecciona una palabra y combina negritas, color y enlace. El tamaño del
        salto de línea se ajusta con el interlineado.
      </small>
    </div>
  );
}

export default RichTextField;
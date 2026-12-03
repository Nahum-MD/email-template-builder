function HtmlCodeEditor({ value, onChange }) {
  return (
    <div className="html-code-editor">
      <label htmlFor="html-source">
        Código fuente del email
        <textarea
          id="html-source"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          spellCheck={false}
          wrap="off"
        />
      </label>

      <small>{value.length.toLocaleString('es-MX')} caracteres</small>
    </div>
  );
}

export default HtmlCodeEditor;

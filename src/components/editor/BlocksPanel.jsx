import snippets from '../../data/snippets';

// Lista depurada: el texto cubre también los encabezados (con tamaño y
// negritas), y el bloque de imagen/botón cubre imágenes, CTAs y banners.
const availableBlocks = [
  { type: 'text', label: 'Texto', icon: '¶' },
  { type: 'button', label: 'Imagen o botón', icon: '▧' },
  { type: 'spacer', label: 'Espaciador', icon: '↕' },
  { type: 'columns', label: 'Columnas', icon: '▦' },
  { type: 'footer', label: 'Footer', icon: '▣' },
  { type: 'html', label: 'HTML propio', icon: '</>' },
];

function BlocksPanel({ onAddBlock, onAddSnippet }) {
  return (
    <aside className="blocks-panel">
      <h3>Elementos</h3>
      <p>Agrega contenido a tu email.</p>

      <div className="blocks-list">
        {availableBlocks.map((block) => (
          <button
            key={block.type}
            type="button"
            className="block-option"
            onClick={() => onAddBlock(block.type)}
          >
            <span>{block.icon}</span>
            {block.label}
          </button>
        ))}
      </div>

      <h3 className="snippets-title">Fragmentos</h3>
      <p>Bloques pregrabados que usas seguido.</p>

      <div className="blocks-list">
        {snippets.map((snippet) => (
          <button
            key={snippet.id}
            type="button"
            className="block-option snippet-option"
            onClick={() => onAddSnippet(snippet.id)}
            title={snippet.description}
          >
            <span>★</span>
            {snippet.label}
          </button>
        ))}
      </div>
    </aside>
  );
}

export default BlocksPanel;
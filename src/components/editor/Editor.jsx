import { useState } from 'react';

import BlocksPanel from './BlocksPanel';
import EditorCanvas from './EditorCanvas';
import PropertiesPanel from './PropertiesPanel';
import snippets from '../../data/Snippets';

// Contenido inicial para que lo que ves en el lienzo coincida con lo exportado.
const DEFAULT_CONTENT = {
  heading: 'Título de tu email',
  text: 'Escribe aquí tu contenido...',
  button: 'Haz clic aquí',
};

const makeColumnItem = () => ({
  id: crypto.randomUUID(),
  icon: '✦',
  title: 'Título',
  text: 'Describe aquí este punto en una o dos líneas.',
});

const makeSocialItem = (label) => ({
  id: crypto.randomUUID(),
  label,
  href: '',
});

const makeFooterItem = (alt) => ({
  id: crypto.randomUUID(),
  kind: 'image',
  src: '',
  alt,
  label: '',
  href: '',
});

function createBlock(type) {
  const id = crypto.randomUUID();

  // Varias columnas una al lado de otra (ej. características de un producto).
  if (type === 'columns') {
    const columns = 3;

    return {
      id,
      type,
      columns,
      items: Array.from({ length: columns }, makeColumnItem),
      styles: {
        backgroundColor: '#ffffff',
        color: '#172033',
        padding: 32,
        textAlign: 'left',
      },
    };
  }

  // Fila de enlaces de texto (navegación, redes, legales).
  if (type === 'social') {
    return {
      id,
      type,
      items: [makeSocialItem('Twitter'), makeSocialItem('LinkedIn')],
      styles: {
        backgroundColor: '#ffffff',
        color: '#172033',
        padding: 20,
        textAlign: 'center',
      },
    };
  }

  // Footer con imágenes clicables (íconos de redes, sellos, badges...).
  if (type === 'footer') {
    return {
      id,
      type,
      items: [makeFooterItem('Facebook'), makeFooterItem('Instagram')],
      styles: {
        backgroundColor: '#172033',
        padding: 24,
        textAlign: 'center',
        iconWidth: 28,
      },
    };
  }

  // HTML propio: se exporta tal cual, ideal para etiquetas del ESP.
  if (type === 'html') {
    return {
      id,
      type,
      content: '<!-- Pega aquí tu HTML -->',
      styles: { backgroundColor: '#ffffff', padding: 0 },
    };
  }

  // Bloques de contenido simple (texto, imagen/botón, espaciador)
  return {
    id,
    type,
    content: DEFAULT_CONTENT[type] || '',
    src: '',
    alt: '',
    href: '',
    ctaType: type === 'button' ? 'image' : undefined,
    styles: {
      color: type === 'button' ? '#ffffff' : '#172033',
      backgroundColor: type === 'button' ? '#2563eb' : '#ffffff',
      fontSize: 16,
      textAlign: type === 'button' ? 'center' : 'left',
      // Las imágenes arrancan sin padding para que se peguen entre sí
      padding:
        type === 'spacer' ? 40 : type === 'image' || type === 'button' ? 0 : 20,
      width: 100,
    },
  };
}

function Editor({
  blocks: externalBlocks,
  onBlocksChange,
  emailBackground: externalBackground,
  onBackgroundChange,
}) {
  const [internalBlocks, setInternalBlocks] = useState([]);
  const [internalBackground, setInternalBackground] = useState('#ffffff');

  // Solo se guarda el id: el bloque seleccionado siempre se deriva de `blocks`,
  // así nunca queda una copia desactualizada.
  const [selectedBlockId, setSelectedBlockId] = useState(null);

  const blocks = externalBlocks ?? internalBlocks;
  const emailBackground = externalBackground ?? internalBackground;

  const selectedBlock =
    blocks.find((block) => block.id === selectedBlockId) ?? null;

  const setBlocks = (updater) => {
    const updated =
      typeof updater === 'function' ? updater(blocks) : updater;

    if (onBlocksChange) {
      onBlocksChange(updated);
    } else {
      setInternalBlocks(updated);
    }
  };

  function handleAddBlock(type) {
    const newBlock = createBlock(type);

    setBlocks((previous) => [...previous, newBlock]);
    setSelectedBlockId(newBlock.id);
  }

  function handleAddSnippet(snippetId) {
    const snippet = snippets.find((item) => item.id === snippetId);
    if (!snippet) return;

    const newBlock = snippet.createBlock();

    setBlocks((previous) => [...previous, newBlock]);
    setSelectedBlockId(newBlock.id);
  }

  function handleUpdateBlock(id, changes) {
    setBlocks((previous) =>
      previous.map((block) =>
        block.id === id
          ? {
              ...block,
              ...changes,
              styles: changes.styles
                ? { ...block.styles, ...changes.styles }
                : block.styles,
            }
          : block
      )
    );
  }

  function handleDeleteBlock(id) {
    setBlocks((previous) => previous.filter((block) => block.id !== id));

    if (selectedBlockId === id) {
      setSelectedBlockId(null);
    }
  }

  function handleMoveBlock(sourceId, targetId) {
    if (!sourceId || !targetId || sourceId === targetId) return;

    setBlocks((previous) => {
      const sourceIndex = previous.findIndex((block) => block.id === sourceId);
      const targetIndex = previous.findIndex((block) => block.id === targetId);

      if (sourceIndex === -1 || targetIndex === -1) return previous;

      const updated = [...previous];
      const [movedBlock] = updated.splice(sourceIndex, 1);

      // Mover hacia abajo: se inserta después del destino; hacia arriba: antes.
      updated.splice(targetIndex, 0, movedBlock);

      return updated;
    });
  }

  function handleBackgroundChange(value) {
    if (onBackgroundChange) {
      onBackgroundChange(value);
    } else {
      setInternalBackground(value);
    }
  }

  return (
    <div>
      <div className="email-settings">
        <label>
          Fondo general del email
          <input
            type="color"
            value={emailBackground}
            onChange={(e) => handleBackgroundChange(e.target.value)}
          />
        </label>

        <span>{emailBackground}</span>
      </div>

      <div className="visual-editor">
        <BlocksPanel
          onAddBlock={handleAddBlock}
          onAddSnippet={handleAddSnippet}
        />

        <EditorCanvas
          blocks={blocks}
          selectedBlock={selectedBlock}
          onSelectBlock={(block) => setSelectedBlockId(block.id)}
          onDeleteBlock={handleDeleteBlock}
          onMoveBlock={handleMoveBlock}
          emailBackground={emailBackground}
        />

        <PropertiesPanel
          selectedBlock={selectedBlock}
          onUpdateBlock={handleUpdateBlock}
        />
      </div>
    </div>
  );
}

export default Editor;
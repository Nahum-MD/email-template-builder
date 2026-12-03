
import BlockRenderer from './BlockRenderer';

function EditorCanvas({
  blocks,
  selectedBlock,
  onSelectBlock,
  onDeleteBlock,
  onMoveBlock,
  emailBackground,
}) {
  function handleDragStart(e, blockId) {
    e.dataTransfer.setData('text/plain', blockId);
    e.dataTransfer.effectAllowed = 'move';
  }

  function handleDrop(e, targetId) {
    e.preventDefault();

    const sourceId = e.dataTransfer.getData('text/plain');

    onMoveBlock(sourceId, targetId);
  }

  return (
    <section className="editor-canvas">
      <div className="canvas-header">
        <h3>Lienzo del email</h3>
        <span>{blocks.length} elementos</span>
      </div>

      <div className="canvas-content">
        {blocks.length === 0 ? (
          <div className="canvas-empty">
            <span>✉️</span>
            <h3>Tu email está vacío</h3>
            <p>
              Selecciona un elemento del panel izquierdo
              para comenzar.
            </p>
          </div>
        ) : (
          <div
            className="email-body"
            style={{ backgroundColor: emailBackground }}
          >
            {blocks.map((block) => (
              <div
                key={block.id}
                className={`canvas-block ${selectedBlock?.id === block.id ? 'selected' : ''
                  }`}
                draggable
                onDragStart={(e) => handleDragStart(e, block.id)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => handleDrop(e, block.id)}
                onClick={() => onSelectBlock(block)}
              >
                <div className="drag-indicator">
                  <span>⠿</span>
                  Arrastra para mover
                </div>

                <BlockRenderer block={block} />

                <button
                  type="button"
                  className="delete-block-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteBlock(block.id);
                  }}
                >
                  Eliminar
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default EditorCanvas;

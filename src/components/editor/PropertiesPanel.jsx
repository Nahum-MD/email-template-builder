import RichTextField from './RichTextField';
import { VARIABLES } from '../../utils/variables';

const TEXT_TYPES = ['heading', 'text', 'button'];

const TYPE_LABELS = {
  heading: 'Encabezado',
  text: 'Texto',
  image: 'Imagen',
  button: 'Botón',
  divider: 'Separador',
  spacer: 'Espaciador',
  columns: 'Columnas',
  social: 'Enlaces (anterior)',
  footer: 'Footer',
  html: 'HTML propio',
};

const PADDING_LABELS = {
  spacer: 'Alto',
  divider: 'Margen vertical',
};

function makeColumnItem() {
  return { id: crypto.randomUUID(), icon: '✦', title: '', text: '' };
}

function makeSocialItem() {
  return { id: crypto.randomUUID(), label: '', href: '' };
}

function makeFooterItem() {
  return { id: crypto.randomUUID(), kind: 'image', src: '', alt: '', label: '', href: '' };
}

function ColumnsFields({ block, onUpdateBlock }) {
  const items = block.items || [];

  function updateItem(itemId, field, value) {
    onUpdateBlock(block.id, {
      items: items.map((item) =>
        item.id === itemId ? { ...item, [field]: value } : item
      ),
    });
  }

  function setColumnCount(count) {
    const next = [...items];

    while (next.length < count) next.push(makeColumnItem());

    onUpdateBlock(block.id, { columns: count, items: next.slice(0, count) });
  }

  return (
    <>
      <label>
        Número de columnas
        <select
          value={block.columns || items.length || 2}
          onChange={(e) => setColumnCount(Number(e.target.value))}
        >
          <option value={2}>2 columnas</option>
          <option value={3}>3 columnas</option>
        </select>
      </label>

      {items.map((item, index) => (
        <div key={item.id} className="column-item-fields">
          <p className="column-item-title">Columna {index + 1}</p>

          <label>
            Ícono (emoji, opcional)
            <input
              type="text"
              maxLength={4}
              value={item.icon || ''}
              onChange={(e) => updateItem(item.id, 'icon', e.target.value)}
              placeholder="✦"
            />
          </label>

          <label>
            Título
            <input
              type="text"
              value={item.title || ''}
              onChange={(e) => updateItem(item.id, 'title', e.target.value)}
            />
          </label>

          <label>
            Texto
            <textarea
              value={item.text || ''}
              onChange={(e) => updateItem(item.id, 'text', e.target.value)}
            />
          </label>
        </div>
      ))}
    </>
  );
}

function SocialFields({ block, onUpdateBlock }) {
  const items = block.items || [];

  function updateItem(itemId, field, value) {
    onUpdateBlock(block.id, {
      items: items.map((item) =>
        item.id === itemId ? { ...item, [field]: value } : item
      ),
    });
  }

  function addItem() {
    onUpdateBlock(block.id, { items: [...items, makeSocialItem()] });
  }

  function removeItem(itemId) {
    onUpdateBlock(block.id, {
      items: items.filter((item) => item.id !== itemId),
    });
  }

  return (
    <>
      {items.map((item, index) => (
        <div key={item.id} className="column-item-fields">
          <div className="social-item-header">
            <p className="column-item-title">Enlace {index + 1}</p>

            {items.length > 1 && (
              <button
                type="button"
                className="remove-item-btn"
                onClick={() => removeItem(item.id)}
              >
                Quitar
              </button>
            )}
          </div>

          <label>
            Texto
            <input
              type="text"
              value={item.label || ''}
              onChange={(e) => updateItem(item.id, 'label', e.target.value)}
              placeholder="Ej. Twitter"
            />
          </label>

          <label>
            URL
            <input
              type="url"
              value={item.href || ''}
              onChange={(e) => updateItem(item.id, 'href', e.target.value)}
              placeholder="https://..."
            />
          </label>
        </div>
      ))}

      {items.length < 6 && (
        <button type="button" className="var-btn" onClick={addItem}>
          + Agregar enlace
        </button>
      )}
    </>
  );
}

// Footer: cada elemento puede ser una imagen o un texto, con su propio enlace.
function FooterFields({ block, onUpdateBlock }) {
  const items = block.items || [];

  function updateItem(itemId, field, value) {
    onUpdateBlock(block.id, {
      items: items.map((item) =>
        item.id === itemId ? { ...item, [field]: value } : item
      ),
    });
  }

  function addItem() {
    onUpdateBlock(block.id, { items: [...items, makeFooterItem()] });
  }

  function removeItem(itemId) {
    onUpdateBlock(block.id, {
      items: items.filter((item) => item.id !== itemId),
    });
  }

  return (
    <>
      {items.map((item, index) => {
        const kind = item.kind || (item.src ? 'image' : 'text');

        return (
          <div key={item.id} className="column-item-fields">
            <div className="social-item-header">
              <p className="column-item-title">Elemento {index + 1}</p>

              {items.length > 1 && (
                <button
                  type="button"
                  className="remove-item-btn"
                  onClick={() => removeItem(item.id)}
                >
                  Quitar
                </button>
              )}
            </div>

            <label>
              Tipo
              <select
                value={kind}
                onChange={(e) => updateItem(item.id, 'kind', e.target.value)}
              >
                <option value="image">Imagen</option>
                <option value="text">Texto</option>
              </select>
            </label>

            {kind === 'image' ? (
              <>
                <label>
                  URL de la imagen
                  <input
                    type="url"
                    value={item.src || ''}
                    onChange={(e) => updateItem(item.id, 'src', e.target.value)}
                    placeholder="https://..."
                  />
                </label>

                <label>
                  Texto alternativo
                  <input
                    type="text"
                    value={item.alt || ''}
                    onChange={(e) => updateItem(item.id, 'alt', e.target.value)}
                    placeholder="Ej. Instagram"
                  />
                </label>
              </>
            ) : (
              <label>
                Texto
                <input
                  type="text"
                  value={item.label || ''}
                  onChange={(e) => updateItem(item.id, 'label', e.target.value)}
                  placeholder="Ej. Aviso de privacidad"
                />
              </label>
            )}

            <label>
              Enlace
              <input
                type="url"
                value={item.href || ''}
                onChange={(e) => updateItem(item.id, 'href', e.target.value)}
                placeholder="https://..."
              />
            </label>
          </div>
        );
      })}

      {items.length < 8 && (
        <button type="button" className="var-btn" onClick={addItem}>
          + Agregar elemento
        </button>
      )}
    </>
  );
}

function PropertiesPanel({ selectedBlock, onUpdateBlock }) {
  if (!selectedBlock) {
    return (
      <aside className="properties-panel">
        <h3>Propiedades</h3>
        <p>Selecciona un elemento para editar sus propiedades.</p>
      </aside>
    );
  }

  const { type } = selectedBlock;
  const styles = selectedBlock.styles || {};
  const isImageCta = type === 'button' && (selectedBlock.ctaType || 'text') === 'image';
  const isStructural = type === 'columns' || type === 'social';
  const isTextContainer = type === 'heading' || type === 'text';

  // "Tiene contenido de texto editable": no aplica si el CTA es una imagen.
  const hasText = TEXT_TYPES.includes(type) && !isImageCta;

  function handleStyleChange(property, value) {
    onUpdateBlock(selectedBlock.id, { styles: { [property]: value } });
  }

  function handleFieldChange(field, value) {
    onUpdateBlock(selectedBlock.id, { [field]: value });
  }

  function insertVariable(key) {
    const current = selectedBlock.content || '';
    handleFieldChange('content', `${current}${current ? ' ' : ''}{{${key}}}`);
  }

  return (
    <aside className="properties-panel">
      <h3>Propiedades</h3>

      <p className="property-type">Tipo: {TYPE_LABELS[type] || type}</p>

      {type === 'button' && (
        <label>
          Tipo de botón
          <select
            value={selectedBlock.ctaType || 'text'}
            onChange={(e) => handleFieldChange('ctaType', e.target.value)}
          >
            <option value="text">Texto</option>
            <option value="image">Imagen</option>
          </select>
        </label>
      )}

      {hasText && (
        <>
          {isTextContainer ? (
            <RichTextField
              value={selectedBlock.content || ''}
              onChange={(value) => handleFieldChange('content', value)}
            />
          ) : (
            <label>
              Contenido
              <textarea
                value={selectedBlock.content || ''}
                onChange={(e) => handleFieldChange('content', e.target.value)}
              />
            </label>
          )}

          <div className="property-variables">
            {VARIABLES.map((variable) => (
              <button
                key={variable.key}
                type="button"
                className="var-btn"
                onClick={() => insertVariable(variable.key)}
              >
                + {variable.label}
              </button>
            ))}
          </div>
        </>
      )}

      {(type === 'image' || isImageCta) && (
        <>
          <label>
            URL de la imagen
            <input
              type="url"
              placeholder="https://..."
              value={selectedBlock.src || ''}
              onChange={(e) => handleFieldChange('src', e.target.value)}
            />
          </label>

          <label>
            Texto alternativo
            <input
              type="text"
              placeholder="Describe la imagen"
              value={selectedBlock.alt || ''}
              onChange={(e) => handleFieldChange('alt', e.target.value)}
            />
          </label>
        </>
      )}

      {type === 'button' && (
        <label>
          Enlace del botón
          <input
            type="url"
            placeholder="https://..."
            value={selectedBlock.href || ''}
            onChange={(e) => handleFieldChange('href', e.target.value)}
          />
        </label>
      )}

      {type === 'html' && (
        <>
          <label className="html-block-field">
            Código HTML (se exporta tal cual)
            <textarea
              value={selectedBlock.content || ''}
              onChange={(e) => handleFieldChange('content', e.target.value)}
              spellCheck={false}
            />
          </label>

          <small className="rich-text-hint">
            Si tu código trae su propio bgcolor en una tabla, ese gana sobre el
            color de fondo de aquí abajo.
          </small>
        </>
      )}

      {type === 'columns' && (
        <div className="property-group">
          <h4>Columnas</h4>

          <label>
            Alineación del texto
            <select
              value={styles.textAlign || 'left'}
              onChange={(e) => handleStyleChange('textAlign', e.target.value)}
            >
              <option value="left">Izquierda</option>
              <option value="center">Centro</option>
              <option value="right">Derecha</option>
            </select>
          </label>

          <ColumnsFields block={selectedBlock} onUpdateBlock={onUpdateBlock} />
        </div>
      )}

      {type === 'social' && (
        <div className="property-group">
          <h4>Enlaces</h4>
          <SocialFields block={selectedBlock} onUpdateBlock={onUpdateBlock} />
        </div>
      )}

      {type === 'footer' && (
        <div className="property-group">
          <h4>Imágenes del footer</h4>
          <FooterFields block={selectedBlock} onUpdateBlock={onUpdateBlock} />

          <label>
            Tamaño de ícono: {styles.iconWidth ?? 28}px
            <input
              type="range"
              min="16"
              max="64"
              value={styles.iconWidth ?? 28}
              onChange={(e) =>
                handleStyleChange('iconWidth', Number(e.target.value))
              }
            />
          </label>
        </div>
      )}

      {type !== 'divider' && (
        <div className="property-group">
          <h4>Colores</h4>

          {(hasText || isStructural) && (
            <label>
              Color de texto
              <input
                type="color"
                value={styles.color || '#172033'}
                onChange={(e) => handleStyleChange('color', e.target.value)}
              />
            </label>
          )}

          <label>
            Color de fondo
            <input
              type="color"
              value={styles.backgroundColor || '#ffffff'}
              onChange={(e) =>
                handleStyleChange('backgroundColor', e.target.value)
              }
            />
          </label>
        </div>
      )}

      {hasText && (
        <div className="property-group">
          <h4>Tipografía</h4>

          <label>
            Tamaño de fuente: {styles.fontSize || 16}px
            <input
              type="range"
              min="10"
              max="48"
              value={styles.fontSize || 16}
              onChange={(e) =>
                handleStyleChange('fontSize', Number(e.target.value))
              }
            />
          </label>

          <label>
            Alineación
            <select
              value={styles.textAlign || 'left'}
              onChange={(e) => handleStyleChange('textAlign', e.target.value)}
            >
              <option value="left">Izquierda</option>
              <option value="center">Centro</option>
              <option value="right">Derecha</option>
              {isTextContainer && (
                <option value="justify">Justificado</option>
              )}
            </select>
          </label>

          {isTextContainer && styles.textAlign === 'justify' && (
            <label className="checkbox-field">
              <span>
                <input
                  type="checkbox"
                  checked={styles.textAlignLast === 'center'}
                  onChange={(e) =>
                    handleStyleChange(
                      'textAlignLast',
                      e.target.checked ? 'center' : 'auto'
                    )
                  }
                />
                Centrar la última línea
              </span>
            </label>
          )}

          {isTextContainer && (
            <label>
              Interlineado: {styles.lineHeight ?? (type === 'heading' ? 1.3 : 1.6)}
              <input
                type="range"
                min="1"
                max="2.2"
                step="0.1"
                value={styles.lineHeight ?? (type === 'heading' ? 1.3 : 1.6)}
                onChange={(e) =>
                  handleStyleChange('lineHeight', Number(e.target.value))
                }
              />
            </label>
          )}
        </div>
      )}

      {isTextContainer && (
        <div className="property-group">
          <h4>Ancho del contenido</h4>

          <label>
            Ancho: {styles.width ?? 100}%
            <input
              type="range"
              min="40"
              max="100"
              step="5"
              value={styles.width ?? 100}
              onChange={(e) =>
                handleStyleChange('width', Number(e.target.value))
              }
            />
          </label>
        </div>
      )}

      {(type === 'social' || type === 'footer' || isImageCta) && (
        <div className="property-group">
          <h4>Alineación</h4>

          <label>
            Alineación
            <select
              value={styles.textAlign || 'center'}
              onChange={(e) => handleStyleChange('textAlign', e.target.value)}
            >
              <option value="left">Izquierda</option>
              <option value="center">Centro</option>
              <option value="right">Derecha</option>
            </select>
          </label>
        </div>
      )}

      <div className="property-group">
        <h4>Espaciado</h4>

        <label>
          {PADDING_LABELS[type] || 'Padding'}: {styles.padding ?? 20}px
          <input
            type="range"
            min="0"
            max={type === 'spacer' ? 120 : 60}
            value={styles.padding ?? (type === 'spacer' ? 40 : 20)}
            onChange={(e) =>
              handleStyleChange('padding', Number(e.target.value))
            }
          />
        </label>
      </div>
    </aside>
  );
}

export default PropertiesPanel;
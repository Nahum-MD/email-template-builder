import { parseRichSegments } from '../../utils/richText';
import { simulateAdobeCampaign } from '../../utils/previewHtml';
import HtmlEmailFrame from '../preview/HtmlEmailFrame';

const DEFAULT_LINE_HEIGHT = { heading: 1.3, text: 1.6 };

// Convierte los segmentos de texto enriquecido en elementos de React.
// Un segmento puede tener negritas, color y enlace al mismo tiempo.
function renderSegments(segments) {
  return segments.map((segment, index) => {
    const style = {};
    if (segment.bold) style.fontWeight = 'bold';
    if (segment.color) style.color = segment.color;

    if (segment.href) {
      return (
        <a
          key={index}
          href={segment.href}
          onClick={(e) => e.preventDefault()}
          style={{ ...style, textDecoration: 'underline' }}
        >
          {segment.text}
        </a>
      );
    }

    if (!segment.bold && !segment.color) {
      return <span key={index}>{segment.text}</span>;
    }

    return (
      <span key={index} style={style}>
        {segment.text}
      </span>
    );
  });
}

// `renderText` permite reemplazar variables (ej. en la vista previa).
function BlockRenderer({ block, renderText = (text) => text }) {
  const styles = block.styles || {};

  const commonStyle = {
    color: styles.color || '#172033',
    backgroundColor: styles.backgroundColor || '#ffffff',
    fontSize: `${styles.fontSize ?? 16}px`,
    textAlign: styles.textAlign || 'left',
    padding: `${styles.padding ?? 20}px`,
    whiteSpace: 'pre-wrap',
    overflowWrap: 'anywhere',
  };

  switch (block.type) {
    // El contenedor exterior maneja fondo, padding y alineación; el interior
    // solo ocupa el % de ancho configurado (por defecto 100%).
    case 'heading':
    case 'text': {
      const width = styles.width ?? 100;
      const lineHeight = styles.lineHeight ?? DEFAULT_LINE_HEIGHT[block.type];
      const align = styles.textAlign || 'left';

      const segments = parseRichSegments(
        renderText(block.content) ||
          (block.type === 'heading' ? 'Nuevo encabezado' : 'Escribe aquí tu contenido...')
      );

      const Tag = block.type === 'heading' ? 'h2' : 'p';

      return (
        <div
          style={{
            backgroundColor: styles.backgroundColor || '#ffffff',
            padding: `${styles.padding ?? 20}px`,
            // "justify" no sirve para posicionar la caja: se alinea a la izquierda
            textAlign: align === 'justify' ? 'left' : align,
          }}
        >
          <Tag
            style={{
              margin: 0,
              display: 'inline-block',
              width: `${width}%`,
              color: styles.color || '#172033',
              fontSize: `${styles.fontSize ?? 16}px`,
              fontWeight: block.type === 'heading' ? 'bold' : 'normal',
              lineHeight,
              textAlign: align,
              // Justificado con la última línea centrada: el formato típico
              // de los textos legales en email.
              textAlignLast: styles.textAlignLast || 'auto',
              whiteSpace: 'pre-wrap',
              overflowWrap: 'anywhere',
            }}
          >
            {renderSegments(segments)}
          </Tag>
        </div>
      );
    }

    // fontSize/lineHeight en 0 evitan el espacio fantasma debajo de la imagen
    case 'image':
      return block.src ? (
        <div
          style={{
            backgroundColor: styles.backgroundColor || '#ffffff',
            padding: `${styles.padding ?? 0}px`,
            fontSize: 0,
            lineHeight: 0,
          }}
        >
          <img
            src={block.src}
            alt={block.alt || ''}
            style={{
              display: 'block',
              width: '100%',
              height: 'auto',
              verticalAlign: 'top',
            }}
          />
        </div>
      ) : (
        <div className="image-placeholder" style={commonStyle}>
          🖼️ Agrega la URL de tu imagen
        </div>
      );

    // El CTA puede ser un botón de texto o una imagen clicable (ej. un banner).
    case 'button': {
      const isImageCta = (block.ctaType || 'text') === 'image';

      if (isImageCta) {
        return (
          <div
            style={{
              textAlign: styles.textAlign || 'left',
              padding: `${styles.padding ?? 20}px`,
              backgroundColor: styles.backgroundColor || '#ffffff',
              fontSize: 0,
              lineHeight: 0,
            }}
          >
            {block.src ? (
              <img
                src={block.src}
                alt={block.alt || ''}
                title={block.href ? `Enlaza a ${block.href}` : undefined}
                style={{
                  display: 'inline-block',
                  maxWidth: '100%',
                  height: 'auto',
                  verticalAlign: 'top',
                  cursor: block.href ? 'pointer' : 'default',
                }}
              />
            ) : (
              <div className="image-placeholder" style={commonStyle}>
                🖼️ Agrega la URL de la imagen (y su enlace, si lleva)
              </div>
            )}
          </div>
        );
      }

      return (
        <div
          style={{
            textAlign: styles.textAlign || 'left',
            padding: `${styles.padding ?? 20}px`,
          }}
        >
          <button
            type="button"
            className="email-cta"
            style={{
              color: styles.color || '#ffffff',
              backgroundColor: styles.backgroundColor || '#2563eb',
              fontSize: `${styles.fontSize || 16}px`,
              fontWeight: 'bold',
              padding: '12px 25px',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
            }}
          >
            {renderText(block.content) || 'Haz clic aquí'}
          </button>
        </div>
      );
    }

    case 'divider':
      return (
        <div style={{ padding: `${styles.padding ?? 20}px 20px` }}>
          <hr
            style={{
              border: 0,
              borderTop: '1px solid #e2e8f0',
              margin: 0,
            }}
          />
        </div>
      );

    case 'spacer':
      return (
        <div
          className="email-spacer"
          style={{
            height: `${styles.padding ?? 40}px`,
            backgroundColor: styles.backgroundColor || '#ffffff',
            width: '100%',
            display: 'block',
            fontSize: 0,
            lineHeight: 0,
          }}
        />
      );

    // Varias columnas una al lado de otra (ej. características de un producto).
    // En móvil se apilan solas gracias a flex-wrap.
    case 'columns': {
      const items = block.items || [];
      const columnsAlign = styles.textAlign || 'left';

      return (
        <div
          style={{
            backgroundColor: styles.backgroundColor || '#ffffff',
            padding: `${styles.padding ?? 32}px`,
            display: 'flex',
            flexWrap: 'wrap',
            gap: '20px',
          }}
        >
          {items.map((item) => (
            <div
              key={item.id}
              style={{
                flex: `1 1 ${Math.max(28, 90 / items.length)}%`,
                minWidth: '150px',
              }}
            >
              {item.icon && (
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 8,
                    backgroundColor: '#e4f2ef',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 16,
                    marginBottom: 12,
                    marginLeft: columnsAlign === 'center' ? 'auto' : 0,
                    marginRight:
                      columnsAlign === 'center'
                        ? 'auto'
                        : columnsAlign === 'right'
                          ? 0
                          : 'auto',
                  }}
                >
                  {item.icon}
                </div>
              )}

              <p
                style={{
                  margin: '0 0 6px',
                  fontWeight: 'bold',
                  fontSize: 15,
                  color: styles.color || '#172033',
                  textAlign: columnsAlign,
                }}
              >
                {renderText(item.title) || 'Título'}
              </p>

              <p
                style={{
                  margin: 0,
                  fontSize: 13,
                  lineHeight: '20px',
                  color: '#5b6472',
                  textAlign: columnsAlign,
                }}
              >
                {renderText(item.text) || 'Descripción breve.'}
              </p>
            </div>
          ))}
        </div>
      );
    }

    // Fila de enlaces de texto (redes sociales, navegación, legales).
    case 'social': {
      const items = block.items || [];

      return (
        <div
          style={{
            textAlign: styles.textAlign || 'center',
            backgroundColor: styles.backgroundColor || '#ffffff',
            padding: `${styles.padding ?? 20}px`,
            fontSize: 12,
          }}
        >
          {items.map((item, index) => (
            <span key={item.id}>
              {index > 0 && <span style={{ margin: '0 8px' }}>|</span>}

              <a
                href={item.href || '#'}
                onClick={(e) => e.preventDefault()}
                style={{
                  color: styles.color || '#172033',
                  textDecoration: 'none',
                }}
              >
                {renderText(item.label) || 'Enlace'}
              </a>
            </span>
          ))}
        </div>
      );
    }

    // Footer: cada elemento puede ser una imagen o un texto, con su enlace.
    case 'footer': {
      const items = block.items || [];
      const iconWidth = styles.iconWidth || 28;
      const textColor = styles.color || '#c7ccd6';

      return (
        <div
          style={{
            textAlign: styles.textAlign || 'center',
            backgroundColor: styles.backgroundColor || '#172033',
            padding: `${styles.padding ?? 24}px`,
          }}
        >
          {items.length === 0 ? (
            <span style={{ color: '#94a3b8', fontSize: 12 }}>
              Agrega imágenes o enlaces en Propiedades.
            </span>
          ) : (
            items.map((item, index) => {
              const kind = item.kind || (item.src ? 'image' : 'text');
              const previous = items[index - 1];
              const previousKind =
                previous && (previous.kind || (previous.src ? 'image' : 'text'));

              return (
                <span
                  key={item.id}
                  style={{ display: 'inline-block', margin: '0 8px' }}
                >
                  {/* separador solo entre dos textos seguidos */}
                  {kind === 'text' && previousKind === 'text' && (
                    <span style={{ color: textColor, marginRight: 16, fontSize: 12 }}>
                      |
                    </span>
                  )}

                  {kind === 'image' ? (
                    item.src ? (
                      <img
                        src={item.src}
                        alt={item.alt || ''}
                        style={{
                          width: iconWidth,
                          height: 'auto',
                          display: 'inline-block',
                          verticalAlign: 'middle',
                        }}
                      />
                    ) : (
                      <span
                        style={{
                          display: 'inline-block',
                          width: iconWidth,
                          height: iconWidth,
                          lineHeight: `${iconWidth}px`,
                          textAlign: 'center',
                          backgroundColor: 'rgba(255,255,255,0.15)',
                          color: '#ffffff',
                          fontSize: 11,
                          borderRadius: 4,
                          verticalAlign: 'middle',
                        }}
                      >
                        {item.alt ? item.alt.slice(0, 2).toUpperCase() : '—'}
                      </span>
                    )
                  ) : (
                    <a
                      href={item.href || '#'}
                      onClick={(e) => e.preventDefault()}
                      style={{
                        color: textColor,
                        fontSize: 12,
                        textDecoration: 'none',
                        verticalAlign: 'middle',
                      }}
                    >
                      {renderText(item.label) || 'Enlace'}
                    </a>
                  )}
                </span>
              );
            })
          )}
        </div>
      );
    }

    // HTML propio: se pinta dentro de un iframe aislado, para que los <style>
    // del código pegado no afecten al resto del editor. Las etiquetas del ESP
    // (<% %>) se simulan solo para mostrarlo; el código original no se toca.
    case 'html':
      return (
        <div
          className="html-block-render"
          style={{
            backgroundColor: styles.backgroundColor || '#ffffff',
            padding: `${styles.padding ?? 0}px`,
          }}
        >
          <HtmlEmailFrame
            html={simulateAdobeCampaign(block.content || '')}
            title="Bloque de HTML propio"
            initialHeight={40}
          />
        </div>
      );

    default:
      return null;
  }
}

export default BlockRenderer;
import { useDeferredValue, useMemo, useState } from 'react';

import BlockRenderer from '../editor/BlockRenderer';
import HtmlEmailFrame from './HtmlEmailFrame';
import { renderVariables } from '../../utils/variables';
import { simulateAdobeCampaign, hasEspTags } from '../../utils/previewHtml';

// Si recibe `html`, muestra ese email tal cual (plantilla importada).
// Si no, renderiza los bloques del constructor visual.
function EmailPreview({
  subject,
  blocks,
  html,
  emailBackground,
  previewMode,
  onPreviewModeChange,
  isTestMode,
  onToggleTestMode,
  onExport,
  onCopy,
}) {
  const [copied, setCopied] = useState(false);
  const [isMirror, setIsMirror] = useState(false);

  const isHtml = typeof html === 'string';

  // Evita recalcular el iframe en cada tecla mientras se edita el código
  const deferredHtml = useDeferredValue(html);

  const containsEspTags = useMemo(
    () => (isHtml ? hasEspTags(deferredHtml ?? '') : false),
    [isHtml, deferredHtml]
  );

  const processedHtml = useMemo(
    () =>
      isHtml
        ? simulateAdobeCampaign(deferredHtml ?? '', { mirror: isMirror })
        : '',
    [isHtml, deferredHtml, isMirror]
  );

  const hasContent = isHtml ? html.trim().length > 0 : blocks.length > 0;

  const renderText = isTestMode ? renderVariables : (text) => text;

  async function handleCopy() {
    try {
      await onCopy();
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (error) {
      console.error('No se pudo copiar el HTML:', error);
    }
  }

  return (
    <div className="preview-container">
      <div className="preview-header">
        <span>Vista previa</span>

        <div className="preview-modes">
          <button
            type="button"
            className={`mode-btn ${previewMode === 'desktop' ? 'active' : ''}`}
            onClick={() => onPreviewModeChange('desktop')}
          >
            Desktop
          </button>

          <button
            type="button"
            className={`mode-btn ${previewMode === 'mobile' ? 'active' : ''}`}
            onClick={() => onPreviewModeChange('mobile')}
          >
            Móvil
          </button>
        </div>
      </div>

      {containsEspTags && (
        <p className="esp-tags-banner">
          Este email tiene etiquetas de personalización de Adobe Campaign.
          Aquí se simulan con datos de ejemplo; el motor de envío las
          resolverá con los datos reales del destinatario.
        </p>
      )}

      <div
        className={`email-preview-box ${previewMode} ${isHtml ? 'is-html' : ''}`}
      >
        {isHtml ? (
          <>
            <div className="preview-subject-bar">
              <strong>Asunto:</strong> {subject}
            </div>

            <div className="html-frame-wrapper">
              {hasContent ? (
                // key: al cambiar de vista el iframe se recrea y recalcula su alto
                <HtmlEmailFrame
                  key={`${previewMode}-${isMirror}`}
                  html={processedHtml}
                />
              ) : (
                <p className="preview-empty">
                  El código HTML está vacío. Pega o escribe tu email para
                  verlo aquí.
                </p>
              )}
            </div>
          </>
        ) : (
          <div className="preview-content">
            <small>
              <strong>Asunto:</strong> {renderText(subject)}
            </small>

            <hr />

            <div
              className="email-preview-canvas"
              style={{ backgroundColor: emailBackground }}
            >
              {blocks.length === 0 ? (
                <p className="preview-empty">
                  Este email aún no tiene contenido. Agrega elementos en el
                  constructor visual para verlos aquí.
                </p>
              ) : (
                blocks.map((block) => (
                  <BlockRenderer
                    key={block.id}
                    block={block}
                    renderText={renderText}
                  />
                ))
              )}
            </div>
          </div>
        )}
      </div>

      <div className="preview-actions">
        {isHtml ? (
          <button
            type="button"
            onClick={() => setIsMirror((previous) => !previous)}
            className="test-btn"
          >
            {isMirror ? 'Ver correo recibido' : 'Ver versión espejo'}
          </button>
        ) : (
          <button type="button" onClick={onToggleTestMode} className="test-btn">
            {isTestMode ? 'Ver variables' : 'Ver con datos de prueba'}
          </button>
        )}

        <button
          type="button"
          onClick={handleCopy}
          className="export-btn"
          disabled={!hasContent}
        >
          {copied ? '¡HTML copiado!' : 'Copiar HTML'}
        </button>

        <button
          type="button"
          onClick={onExport}
          className="export-btn"
          disabled={!hasContent}
        >
          Exportar HTML
        </button>
      </div>
    </div>
  );
}

export default EmailPreview;
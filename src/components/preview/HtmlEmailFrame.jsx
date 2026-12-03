import { useEffect, useMemo, useRef, useState } from 'react';

import { injectBaseTarget } from '../../utils/previewHtml';

// Muestra un email HTML completo en un iframe aislado, igual que en el navegador:
// conserva su DOCTYPE, sus estilos y sus media queries.
// En vista móvil el contenedor mide 375px, así que se activan los @media del email.
function HtmlEmailFrame({ html, title = 'Vista previa del email', initialHeight = 480 }) {
  const iframeRef = useRef(null);
  const observerRef = useRef(null);
  const [height, setHeight] = useState(initialHeight);

  const srcDoc = useMemo(() => injectBaseTarget(html), [html]);

  useEffect(() => () => observerRef.current?.disconnect(), []);

  // El iframe crece con el contenido para evitar un segundo scroll interno
  function handleLoad() {
    const doc = iframeRef.current?.contentDocument;

    if (!doc?.documentElement) return;

    observerRef.current?.disconnect();

    const measure = () =>
      setHeight(Math.ceil(doc.documentElement.getBoundingClientRect().height));

    measure();

    if (typeof ResizeObserver !== 'undefined') {
      observerRef.current = new ResizeObserver(measure);
      observerRef.current.observe(doc.documentElement);
    }
  }

  return (
    <iframe
      ref={iframeRef}
      className="html-email-frame"
      title={title}
      srcDoc={srcDoc}
      // Sin allow-scripts: el email no puede ejecutar código
      sandbox="allow-same-origin allow-popups allow-popups-to-escape-sandbox"
      scrolling="no"
      onLoad={handleLoad}
      style={{ width: '100%', height }}
    />
  );
}

export default HtmlEmailFrame;
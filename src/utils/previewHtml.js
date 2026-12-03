// Utilidades para mostrar un email HTML importado tal como se vería en el navegador.

const SAMPLE_EMAIL = 'cliente@ejemplo.com';

// Bloque típico de Adobe Campaign: se muestra al recibir el correo,
// pero se oculta en la versión espejo ("mirror") y en reenvíos ("forward").
const DELIVERY_ONLY_BLOCK =
  /<%\s*if\s*\(\s*document\.mode\s*!=\s*'mirror'\s*&&\s*document\.mode\s*!=\s*'forward'\s*\)\s*\{\s*%>([\s\S]*?)<%\s*\}\s*%>/g;

/**
 * Simula en el navegador las etiquetas de Adobe Campaign Classic más comunes
 * para poder previsualizar el email antes de enviarlo.
 * Solo afecta a la vista previa: el HTML original nunca se modifica.
 */
export function simulateAdobeCampaign(html = '', { mirror = false } = {}) {
  return html
    .replace(DELIVERY_ONLY_BLOCK, (_, content) => (mirror ? '' : content))
    .replace(/<%=\s*recipient\.email\s*%>/g, SAMPLE_EMAIL)
    .replace(/<%@\s*include\s+view\s*=\s*'MirrorPageUrl'\s*%>/g, '#')
    .replace(
      /<%@\s*include\s+view\s*=\s*'VIEW26'\s*%>/g,
      '<a href="#" style="color:#0000ee;text-decoration:underline">clic aquí</a>.'
    )
    // Cualquier otra etiqueta desconocida se elimina para no mostrar código suelto
    .replace(/<%[\s\S]*?%>/g, '');
}

const BASE_TAG = '<base target="_blank">';

/**
 * Hace que los enlaces del email se abran en otra pestaña
 * sin tocar el DOCTYPE (para conservar el modo de renderizado original).
 */
export function injectBaseTarget(html = '') {
  if (/<head[^>]*>/i.test(html)) {
    return html.replace(/<head[^>]*>/i, (match) => `${match}${BASE_TAG}`);
  }

  if (/<html[^>]*>/i.test(html)) {
    return html.replace(
      /<html[^>]*>/i,
      (match) => `${match}<head>${BASE_TAG}</head>`
    );
  }

  // Fragmento sin <html>: se envuelve para que pueda renderizarse, sin el
  // margen de 8px que el navegador le pone al body por defecto.
  return `<!DOCTYPE html><html><head><meta charset="UTF-8">${BASE_TAG}<style>html,body{margin:0;padding:0;}</style></head><body>${html}</body></html>`;
}

// "Racing_Boletin.html" -> "Racing Boletin"
export function nameFromFileName(fileName = '') {
  return fileName
    .replace(/\.[^.]+$/, '')
    .replace(/[_-]+/g, ' ')
    .trim();
}

// Detecta etiquetas de personalización de Adobe Campaign (<% ... %>) sin
// resolver, para avisar que la vista previa las está simulando.
export function hasEspTags(html = '') {
  return /<%[\s\S]*?%>/.test(html);
}
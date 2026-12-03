// Generador de HTML compatible con clientes de correo:
// tablas, estilos en línea y sin dependencias de CSS externo.

import { parseRichSegments } from './richText';

const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const safeColor = (color, fallback) =>
  /^#[0-9a-f]{3,8}$/i.test(color || '') ? color : fallback;

const safeUrl = (url) =>
  !url || /^\s*javascript:/i.test(url) ? '#' : escapeHtml(url);

const FONT = 'font-family:Arial,Helvetica,sans-serif;';

// Convierte los segmentos de texto enriquecido (ver utils/richText.js) en
// HTML con <span> solo donde hace falta negritas o color.
function richSegmentsToHtml(segments) {
  return segments
    .map((segment) => {
      const escaped = escapeHtml(segment.text).replace(/\n/g, '<br>');
      const styleParts = [];

      if (segment.bold) styleParts.push('font-weight:bold');
      if (segment.color && /^#[0-9a-f]{3,8}$/i.test(segment.color)) {
        styleParts.push(`color:${segment.color}`);
      }

      // Un enlace puede llevar además negritas y color
      if (segment.href) {
        styleParts.push('text-decoration:underline');

        return `<a href="${safeUrl(segment.href)}" target="_blank" style="${styleParts.join(';')}">${escaped}</a>`;
      }

      if (!styleParts.length) return escaped;

      return `<span style="${styleParts.join(';')}">${escaped}</span>`;
    })
    .join('');
}

// Encabezado/texto cuyo ancho es menor a 100% se envuelven en una tabla
// angosta y centrada (o alineada), técnica estándar para no estirar el
// contenido a todo lo ancho del email. El <td> exterior conserva el fondo
// y el padding del bloque aunque el texto ocupe menos espacio.
function wrappedContentRow({ innerHtml, innerStyle, background, padding, align, textAlign, width }) {
  // `align` posiciona la caja (left/center/right); `textAlign` alinea el texto
  // dentro de ella y sí admite "justify".
  if (width >= 100) {
    return `<tr><td style="padding:${padding}px;background-color:${background};text-align:${textAlign};${innerStyle}">${innerHtml}</td></tr>`;
  }

  return `<tr><td align="${align}" style="padding:${padding}px;background-color:${background};text-align:${align};">
<table role="presentation" width="${width}%" align="${align}" cellpadding="0" cellspacing="0" border="0"><tr>
<td style="${innerStyle}">${innerHtml}</td>
</tr></table>
</td></tr>`;
}

function headingRow(block, { color, background, align, boxAlign, padding, fontSize, width, lineHeight, alignLast }) {
  const innerHtml = richSegmentsToHtml(parseRichSegments(block.content || ''));
  const innerStyle = `${FONT}font-size:${fontSize}px;font-weight:bold;line-height:${lineHeight};mso-line-height-rule:exactly;color:${color};text-align:${align};${alignLast}`;

  return wrappedContentRow({ innerHtml, innerStyle, background, padding, align: boxAlign, textAlign: align, width });
}

function textRow(block, { color, background, align, boxAlign, padding, fontSize, width, lineHeight, alignLast }) {
  const innerHtml = richSegmentsToHtml(parseRichSegments(block.content || ''));
  const innerStyle = `${FONT}font-size:${fontSize}px;line-height:${lineHeight};mso-line-height-rule:exactly;color:${color};text-align:${align};${alignLast}`;

  return wrappedContentRow({ innerHtml, innerStyle, background, padding, align: boxAlign, textAlign: align, width });
}

// El CTA puede ser texto (con VML para Outlook) o una imagen clicable.
function buttonRow(block, s, align, padding, fontSize) {
  const isImageCta = (block.ctaType || 'text') === 'image';
  const background = safeColor(s.backgroundColor, '#ffffff');

  if (isImageCta) {
    if (!block.src) return '';

    const img = `<img src="${escapeHtml(block.src)}" alt="${escapeHtml(block.alt || '')}" style="display:inline-block;max-width:100%;height:auto;border:0;vertical-align:top;">`;

    // Sin enlace se exporta solo la imagen, sin <a> alrededor
    const content = block.href
      ? `<a href="${safeUrl(block.href)}" target="_blank" style="text-decoration:none;">${img}</a>`
      : img;

    return `<tr><td align="${align}" style="padding:${padding}px;background-color:${background};font-size:0;line-height:0;mso-line-height-rule:exactly;">${content}</td></tr>`;
  }

  const buttonBg = safeColor(s.backgroundColor, '#2563eb');
  const buttonColor = safeColor(s.color, '#ffffff');
  const segments = parseRichSegments(block.content || 'Haz clic aquí');
  const label = richSegmentsToHtml(segments);

  // Outlook (VML) no entiende el formato enriquecido: se usa el texto plano,
  // escapado, y un ancho calculado para que no se corte un texto largo.
  const plainLabel = segments.map((segment) => segment.text).join('');
  const vmlWidth = Math.max(160, Math.round(plainLabel.length * fontSize * 0.62 + 50));

  return `<tr><td align="${align}" style="padding:${padding}px;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
<td bgcolor="${buttonBg}" style="border-radius:5px;background-color:${buttonBg};">
<!--[if mso]>
<v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="${safeUrl(block.href)}" style="height:44px;v-text-anchor:middle;width:${vmlWidth}px;" arcsize="12%" stroke="f" fillcolor="${buttonBg}">
<w:anchorlock/>
<center style="color:${buttonColor};font-family:Arial,sans-serif;font-size:${fontSize}px;font-weight:bold;">${escapeHtml(plainLabel)}</center>
</v:roundrect>
<![endif]-->
<!--[if !mso]><!-->
<a href="${safeUrl(block.href)}" target="_blank" style="display:inline-block;padding:12px 25px;${FONT}font-size:${fontSize}px;font-weight:bold;color:${buttonColor};text-decoration:none;">${label}</a>
<!--<![endif]-->
</td></tr></table>
</td></tr>`;
}

// font-size:0 y line-height:0 evitan el espacio fantasma que algunos clientes
// de correo dejan debajo de las imágenes dentro de una celda.
function imageRow(block, padding, background) {
  if (!block.src) return '';

  return `<tr><td style="padding:${padding}px;background-color:${background};font-size:0;line-height:0;mso-line-height-rule:exactly;">
<img src="${escapeHtml(block.src)}" alt="${escapeHtml(block.alt || '')}" width="100%" style="display:block;width:100%;height:auto;border:0;vertical-align:top;">
</td></tr>`;
}

function dividerRow(padding) {
  return `<tr><td style="padding:${padding}px 20px;"><hr style="border:0;border-top:1px solid #e2e8f0;margin:0;"></td></tr>`;
}

function spacerRow(padding, background) {
  return `<tr><td height="${padding}" style="height:${padding}px;font-size:0;line-height:0;background-color:${background};">&nbsp;</td></tr>`;
}

// Varias columnas en una fila, con clase "ms-col" para apilarse en móvil
// (ver el media query en buildEmailHtml). Técnica estándar en email marketing.
function columnsRow(block, background, padding) {
  const items = block.items || [];
  if (items.length === 0) return '';

  const s = block.styles || {};
  const textColor = safeColor(s.color, '#172033');
  const widthPct = (100 / items.length).toFixed(2);
  const colAlign = ['left', 'center', 'right'].includes(s.textAlign)
    ? s.textAlign
    : 'left';

  // El ícono se centra o alinea junto con el texto de la columna
  const iconMargin =
    colAlign === 'center'
      ? 'margin:0 auto 12px;'
      : colAlign === 'right'
        ? 'margin:0 0 12px auto;'
        : 'margin:0 auto 12px 0;';

  const cells = items
    .map((item, index) => {
      const isLast = index === items.length - 1;
      const iconHtml = item.icon
        ? `<div style="width:36px;height:36px;border-radius:8px;background-color:#e4f2ef;text-align:center;line-height:36px;font-size:16px;${iconMargin}">${escapeHtml(item.icon)}</div>`
        : '';

      return `<td class="ms-col" align="${colAlign}" valign="top" width="${widthPct}%" style="padding:0 ${isLast ? 0 : 16}px 20px 0;text-align:${colAlign};">
${iconHtml}<p style="margin:0 0 6px;${FONT}font-size:15px;font-weight:bold;color:${textColor};text-align:${colAlign};">${escapeHtml(item.title).replace(/\n/g, '<br>')}</p>
<p style="margin:0;${FONT}font-size:13px;line-height:20px;color:#5b6472;text-align:${colAlign};">${escapeHtml(item.text).replace(/\n/g, '<br>')}</p>
</td>`;
    })
    .join('\n');

  return `<tr><td style="padding:${padding}px 32px;background-color:${background};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
${cells}
</tr></table>
</td></tr>`;
}

// Fila de enlaces de texto separados por "|" (navegación, legales)
function socialRow(block, background, padding, align) {
  const items = block.items || [];
  if (items.length === 0) return '';

  const s = block.styles || {};
  const color = safeColor(s.color, '#172033');

  const links = items
    .map(
      (item, index) =>
        `${index > 0 ? '&nbsp;|&nbsp;' : ''}<a href="${safeUrl(item.href)}" style="color:${color};text-decoration:none;">${escapeHtml(item.label || 'Enlace')}</a>`
    )
    .join('');

  return `<tr><td align="${align}" style="padding:${padding}px 32px;${FONT}font-size:12px;background-color:${background};">${links}</td></tr>`;
}

// Footer: cada elemento puede ser imagen o texto, con su propio enlace.
function footerRow(block, background, padding, align) {
  const items = block.items || [];
  const s = block.styles || {};
  const iconWidth = Number(s.iconWidth || 28);
  const textColor = safeColor(s.color, '#c7ccd6');

  const cells = items
    .map((item, index) => {
      const kind = item.kind || (item.src ? 'image' : 'text');
      const previous = items[index - 1];
      const previousKind =
        previous && (previous.kind || (previous.src ? 'image' : 'text'));

      if (kind === 'image') {
        if (!item.src) return '';

        const img = `<img src="${escapeHtml(item.src)}" width="${iconWidth}" alt="${escapeHtml(item.alt || '')}" style="display:inline-block;width:${iconWidth}px;height:auto;border:0;vertical-align:middle;">`;

        return `<a href="${safeUrl(item.href)}" target="_blank" style="display:inline-block;margin:0 8px;text-decoration:none;">${img}</a>`;
      }

      if (!item.label) return '';

      // Separador solo entre dos textos seguidos
      const separator =
        previousKind === 'text'
          ? `<span style="color:${textColor};${FONT}font-size:12px;">&nbsp;|&nbsp;</span>`
          : '';

      return `${separator}<a href="${safeUrl(item.href)}" target="_blank" style="display:inline-block;margin:0 8px;${FONT}font-size:12px;color:${textColor};text-decoration:none;vertical-align:middle;">${escapeHtml(item.label)}</a>`;
    })
    .filter(Boolean)
    .join('');

  if (!cells) return '';

  return `<tr><td align="${align}" style="padding:${padding}px 32px;background-color:${background};">${cells}</td></tr>`;
}

// HTML propio: se exporta tal cual, sin escapar, para conservar las
// etiquetas del ESP (<% %>) y cualquier maquetación propia.
function htmlRow(block, background, padding) {
  const content = block.content || '';
  if (!content.trim()) return '';

  // El fondo del bloque siempre se aplica. Ojo: si el HTML pegado trae su
  // propio bgcolor en una tabla, ese gana porque se pinta encima.
  return `<tr><td style="padding:${padding}px;background-color:${background};">${content}</td></tr>`;
}

function blockToRow(block) {
  const s = block.styles || {};
  const color = safeColor(s.color, '#172033');
  const background = safeColor(s.backgroundColor, '#ffffff');
  // "justify" solo vale como text-align; para posicionar la caja se usa left
  const align = ['left', 'center', 'right', 'justify'].includes(s.textAlign)
    ? s.textAlign
    : 'left';
  const boxAlign = align === 'justify' ? 'left' : align;

  const defaultPadding =
    block.type === 'spacer'
      ? 40
      : block.type === 'image' || block.type === 'button' || block.type === 'html'
        ? 0
        : 20;

  const padding = Number(s.padding ?? defaultPadding);
  const fontSize = Number(s.fontSize ?? 16);
  const width = Math.min(100, Math.max(10, Number(s.width ?? 100)));
  const lineHeight = Number(
    s.lineHeight ?? (block.type === 'heading' ? 1.3 : 1.6)
  );

  // Justificado con la última línea centrada (textos legales)
  const alignLast =
    align === 'justify' && s.textAlignLast === 'center'
      ? 'text-align-last:center;-moz-text-align-last:center;'
      : '';

  switch (block.type) {
    case 'heading':
      return headingRow(block, { color, background, align, boxAlign, padding, fontSize, width, lineHeight, alignLast });
    case 'text':
      return textRow(block, { color, background, align, boxAlign, padding, fontSize, width, lineHeight, alignLast });
    case 'button':
      return buttonRow(block, s, boxAlign, padding, fontSize);
    case 'image':
      return imageRow(block, padding, background);
    case 'divider':
      return dividerRow(padding);
    case 'spacer':
      return spacerRow(padding, background);
    case 'columns':
      return columnsRow(block, background, padding);
    case 'social':
      return socialRow(block, background, padding, boxAlign);
    case 'footer':
      return footerRow(block, background, padding, boxAlign);
    case 'html':
      return htmlRow(block, background, padding);
    default:
      return '';
  }
}

export function buildEmailHtml({ subject = '', blocks = [], emailBackground = '#ffffff' }) {
  const pageBackground = safeColor(emailBackground, '#ffffff');
  const rows = blocks.map(blockToRow).filter(Boolean).join('\n');

  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${escapeHtml(subject)}</title>
<style type="text/css">
  body { margin: 0; padding: 0; }
  table { border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
  img { border: 0; outline: none; text-decoration: none; }
  @media only screen and (max-width: 480px) {
    .ms-container { width: 100% !important; }
    .ms-col {
      display: block !important;
      width: 100% !important;
      padding-right: 0 !important;
    }
    img { max-width: 100% !important; height: auto !important; }
  }
</style>
</head>
<body style="margin:0;padding:0;background-color:${pageBackground};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${pageBackground}" style="background-color:${pageBackground};">
<tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" class="ms-container" style="width:100%;max-width:600px;">
${rows}
</table>
</td></tr>
</table>
</body>
</html>`;
}

function slugify(text) {
  return (
    text
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'email-template'
  );
}

export function downloadHtml(name, html) {
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = `${slugify(name || '')}.html`;

  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 0);
}
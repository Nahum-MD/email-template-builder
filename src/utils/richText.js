// Formato de texto enriquecido con una sintaxis mínima y propia:
//   [[palabra]]                                  -> sin formato
//   [[palabra|bold]]                             -> negritas
//   [[palabra|#2563eb]]                          -> color
//   [[palabra|https://sitio.com]]                -> enlace
//   [[palabra|bold|#2563eb|https://sitio.com]]   -> los tres juntos
//
// Los modificadores van después del texto, separados por "|", en cualquier
// orden y en cualquier combinación. Usa corchetes dobles (no llaves) a
// propósito, para no chocar con las variables {{nombre}}.

const TOKEN_REGEX = /\[\[([^[\]]+)\]\]/g;
const COLOR_REGEX = /^#[0-9a-fA-F]{3,8}$/;

function parseTokenParts(inner) {
  const parts = inner.split('|');
  const text = parts.shift() ?? '';

  let bold = false;
  let color;
  let href;

  parts.forEach((raw) => {
    const part = raw.trim();
    if (!part) return;

    if (part.toLowerCase() === 'bold') bold = true;
    else if (COLOR_REGEX.test(part)) color = part;
    else href = part;
  });

  return { text, bold, color, href };
}

export function buildToken({ text, bold, color, href }) {
  const parts = [text];

  if (bold) parts.push('bold');
  if (color) parts.push(color);
  if (href) parts.push(href);

  return `[[${parts.join('|')}]]`;
}

export function parseRichSegments(text = '') {
  const segments = [];
  let lastIndex = 0;
  let match;

  const regex = new RegExp(TOKEN_REGEX);

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ text: text.slice(lastIndex, match.index) });
    }

    segments.push(parseTokenParts(match[1]));
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    segments.push({ text: text.slice(lastIndex) });
  }

  return segments.length ? segments : [{ text }];
}

// Busca un token que coincida con la selección, ya sea que el usuario haya
// seleccionado el token completo o solo el texto de adentro. Así se pueden
// combinar formatos (negritas + color + enlace) sin anidar corchetes.
function findTokenAt(text, start, end) {
  const regex = new RegExp(TOKEN_REGEX);
  let match;

  while ((match = regex.exec(text)) !== null) {
    const tokenStart = match.index;
    const tokenEnd = tokenStart + match[0].length;

    const parts = parseTokenParts(match[1]);
    const innerStart = tokenStart + 2;
    const innerEnd = innerStart + parts.text.length;

    const matchesToken = start === tokenStart && end === tokenEnd;
    const matchesInner = start === innerStart && end === innerEnd;

    if (matchesToken || matchesInner) {
      return { tokenStart, tokenEnd, ...parts };
    }
  }

  return null;
}

/**
 * Aplica formato a la selección. Si la selección ya es un token, combina el
 * formato nuevo con el que ya tenía en vez de anidar otro token.
 * `bold: true` funciona como interruptor: si ya estaba en negritas, la quita.
 *
 * Devuelve el texto nuevo y el rango del texto formateado, para dejarlo
 * seleccionado y poder encadenar otro formato encima.
 */
export function applyFormat(fullText, start, end, changes = {}) {
  if (start == null || end == null) return null;

  const existing = findTokenAt(fullText, start, end);

  let before;
  let after;
  let current;

  if (existing) {
    before = fullText.slice(0, existing.tokenStart);
    after = fullText.slice(existing.tokenEnd);
    current = {
      text: existing.text,
      bold: existing.bold,
      color: existing.color,
      href: existing.href,
    };
  } else {
    if (start === end) return null;

    before = fullText.slice(0, start);
    after = fullText.slice(end);
    current = { text: fullText.slice(start, end) };
  }

  const next = {
    text: current.text,
    bold: changes.bold ? !current.bold : current.bold,
    color: 'color' in changes ? changes.color : current.color,
    href: 'href' in changes ? changes.href : current.href,
  };

  // Sin ningún formato aplicado, se devuelve el texto plano (sin corchetes)
  const hasFormat = next.bold || next.color || next.href;
  const replacement = hasFormat ? buildToken(next) : next.text;

  const innerStart = before.length + (hasFormat ? 2 : 0);

  return {
    text: before + replacement + after,
    selectionStart: innerStart,
    selectionEnd: innerStart + next.text.length,
  };
}

// Inserta texto libre (ej. un salto de línea) en la posición del cursor.
export function insertAt(fullText, position, insertText) {
  const safePosition = position ?? fullText.length;

  return {
    text: fullText.slice(0, safePosition) + insertText + fullText.slice(safePosition),
    cursor: safePosition + insertText.length,
  };
}
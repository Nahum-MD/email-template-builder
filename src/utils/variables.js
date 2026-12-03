// Variables dinámicas disponibles en asuntos y bloques de contenido.
export const VARIABLES = [
  { key: 'nombre', label: 'Nombre', sample: 'Carlos Pérez' },
  { key: 'empresa', label: 'Empresa', sample: 'Innovación Digital S.A.' },
  { key: 'descuento', label: 'Descuento', sample: '25% de descuento' },
];

export function renderVariables(text = '') {
  return VARIABLES.reduce(
    (result, variable) =>
      result.replaceAll(`{{${variable.key}}}`, variable.sample),
    text
  );
}
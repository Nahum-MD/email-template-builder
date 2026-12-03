import demoEmailHtml from './demoEmailHtml';
// Plantillas de ejemplo con diseño inicial, para que el proyecto
// se vea completo desde la primera carga.

const block = (id, type, content, styles = {}) => ({
  id,
  type,
  content,
  src: '',
  alt: '',
  href: '',
  styles: {
    color: '#172033',
    backgroundColor: '#ffffff',
    fontSize: 16,
    textAlign: 'left',
    padding: 20,
    ...styles,
  },
});

const cta = (id, label) => ({
  ...block(id, 'button', label, {
    color: '#ffffff',
    backgroundColor: '#2563eb',
    textAlign: 'center',
  }),
  ctaType: 'text',
});

const templates = [
  {
    id: '1',
    name: 'Welcome Email',
    description: 'Plantilla de bienvenida para nuevos clientes.',
    subject: '¡Bienvenido a nuestra comunidad, {{nombre}}!',
    category: 'Welcome',
    status: 'Active',
    createdAt: '2026-01-10T10:00:00.000Z',
    updatedAt: '2026-01-10T10:00:00.000Z',
    design: {
      emailBackground: '#f1f5f9',
      blocks: [
        block('w1', 'text', '[[¡Bienvenido, {{nombre}}!|bold]]', { lineHeight: 1.3, fontSize: 28,
          textAlign: 'center',
          backgroundColor: '#eff6ff',
          color: '#1d4ed8',
          padding: 32,
        }),
        block(
          'w2',
          'text',
          'Gracias por unirte a {{empresa}}. Estamos felices de tenerte con nosotros y queremos que aproveches tu cuenta desde el primer día.'
        ),
        cta('w3', 'Comenzar ahora'),
        block('w4', 'spacer', '', { padding: 16 }),
        block('w5', 'text', 'Si tienes dudas, responde a este correo y te ayudaremos.', {
          fontSize: 13,
          color: '#64748b',
          textAlign: 'center',
        }),
        {
          id: 'w6',
          type: 'footer',
          items: [
            { id: 'w6a', kind: 'text', label: 'Twitter', href: '' },
            { id: 'w6b', kind: 'text', label: 'LinkedIn', href: '' },
          ],
          styles: { backgroundColor: '#f1f5f9', color: '#64748b', padding: 16, textAlign: 'center', iconWidth: 28 },
        },
      ],
    },
  },
  {
    id: '2',
    name: 'Promotional Email',
    description: 'Plantilla para campañas promocionales.',
    subject: '{{nombre}}, tenemos {{descuento}} para ti',
    category: 'Promotion',
    status: 'Draft',
    createdAt: '2026-01-12T10:00:00.000Z',
    updatedAt: '2026-01-12T10:00:00.000Z',
    design: {
      emailBackground: '#172033',
      blocks: [
        block('p1', 'text', '[[Solo por tiempo limitado|bold]]', { lineHeight: 1.3, fontSize: 30,
          textAlign: 'center',
          color: '#ffffff',
          backgroundColor: '#172033',
          padding: 36,
        }),
        block('p2', 'text', 'Aprovecha {{descuento}} en toda la tienda, {{nombre}}. La oferta termina este fin de semana.', {
          textAlign: 'center',
          color: '#e2e8f0',
          backgroundColor: '#172033',
        }),
        cta('p3', 'Ver ofertas'),
        block('p4', 'spacer', '', { padding: 24, backgroundColor: '#172033' }),
      ],
    },
  },
  {
    id: '3',
    name: 'Newsletter',
    description: 'Plantilla para boletines informativos.',
    subject: 'Las novedades de esta semana',
    category: 'Newsletter',
    status: 'Active',
    createdAt: '2026-01-15T10:00:00.000Z',
    updatedAt: '2026-01-15T10:00:00.000Z',
    design: {
      emailBackground: '#ffffff',
      blocks: [
        block('n1', 'text', '[[Resumen semanal|bold]]', { lineHeight: 1.3, fontSize: 26 }),
        block('n2', 'text', 'Estas son las novedades más importantes de {{empresa}} para ti, {{nombre}}.'),
        block('n3', 'spacer', '', { padding: 16 }),
        block('n4', 'text', '[[Nueva función disponible|bold]]', { lineHeight: 1.3, fontSize: 20 }),
        block('n5', 'text', 'Ahora puedes crear plantillas con bloques arrastrables y exportarlas como HTML listo para enviar.'),
        {
          id: 'n5b',
          type: 'columns',
          columns: 3,
          items: [
            { id: 'n5b1', icon: '🧩', title: 'Bloques', text: 'Arrastra elementos para armar tu email.' },
            { id: 'n5b2', icon: '👁️', title: 'Vista previa', text: 'Revisa cómo se ve antes de enviarlo.' },
            { id: 'n5b3', icon: '📤', title: 'Exportar', text: 'Descarga el HTML listo para tu ESP.' },
          ],
          styles: { backgroundColor: '#ffffff', color: '#172033', padding: 28, textAlign: 'left' },
        },
        cta('n6', 'Leer más'),
      ],
    },
  },
  {
    id: '4',
    name: 'Abandoned Cart',
    description: 'Recuperación de carritos abandonados.',
    subject: '{{nombre}}, olvidaste algo en tu carrito',
    category: 'Recovery',
    status: 'Active',
    createdAt: '2026-01-18T10:00:00.000Z',
    updatedAt: '2026-01-18T10:00:00.000Z',
    design: {
      emailBackground: '#fff7ed',
      blocks: [
        block('c1', 'text', '[[¡No olvides tus productos!|bold]]', { lineHeight: 1.3, fontSize: 26,
          textAlign: 'center',
          backgroundColor: '#fff7ed',
          color: '#c2410c',
        }),
        block('c2', 'text', 'Guardamos tu carrito para que puedas terminar tu compra cuando quieras. Hoy tienes {{descuento}} si lo completas.', {
          textAlign: 'center',
          backgroundColor: '#fff7ed',
        }),
        cta('c3', 'Volver a mi carrito'),
      ],
    },
  },
  {
    id: '5',
    name: 'Flowstack · Lanzamiento',
    description: 'Email de demostración maquetado a mano (tablas, VML para Outlook, responsive).',
    subject: 'Tus reportes de ventas, automáticos cada semana',
    category: 'Promotion',
    status: 'Active',
    createdAt: '2026-02-01T10:00:00.000Z',
    updatedAt: '2026-02-01T10:00:00.000Z',
    html: demoEmailHtml,
  },
];

export default templates;
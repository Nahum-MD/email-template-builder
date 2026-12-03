// Fragmentos pregrabados: bloques listos para insertar con un clic.
// Agrega aquí los que uses seguido en tus campañas.

const introHtml = `<table width="100%" align="center" cellpadding="0" cellspacing="0" border="0">
  <tr>
    <td align="center" style="padding: 10px 0">
      <p style="margin: 0; font-family: Arial, Helvetica, sans-serif; font-size: 9px; line-height: 12px; color: #000000; text-align: center">
        Escribe aquí tu frase de introducción.
        <br />
        <% if (document.mode !='mirror' && document.mode !='forward' ) { %> Si no puedes visualizarlo haz
        <a target="_blank" href="<%@ include view='MirrorPageUrl' %>" style="color: #0000ee; text-decoration: underline">clic aqu&iacute;</a>.
        <br />
        Asegura la recepci&oacute;n de nuestras comunicaciones, agrega
        <a href="mailto:hola@tudominio.com" style="color: #0000ee">hola@tudominio.com</a>
        a tus contactos.
        <br />
        <br />
        <% } %>
      </p>
    </td>
  </tr>
</table>`;

const legalHtml = `<table width="100%" align="center" cellpadding="0" cellspacing="0" border="0">
  <tr>
    <td align="center" style="padding: 10px 20px">
      <p style="margin: 0; font-family: Arial, Helvetica, sans-serif; font-size: 9px; line-height: 12px; color: #666666; text-align: justify; text-align-last: center; -moz-text-align-last: center">
        Escribe aqu&iacute; tu aviso legal. Promoci&oacute;n v&aacute;lida del 1 al 31 de enero de 2026.
        Im&aacute;genes de car&aacute;cter ilustrativo.
        <br />
        Consulta t&eacute;rminos y condiciones en
        <a target="_blank" href="https://tudominio.com/legales" style="color: #0000ee; text-decoration: underline">tudominio.com/legales</a>.
        <br />
        Precios sujetos a cambio sin previo aviso.
      </p>
    </td>
  </tr>
</table>`;

const snippets = [
  {
    id: 'intro-mirror',
    label: 'Intro / versión espejo',
    description: 'Encabezado legal con enlace a la versión espejo y alta de remitente.',
    createBlock: () => ({
      id: crypto.randomUUID(),
      type: 'html',
      content: introHtml,
      styles: { backgroundColor: '#ffffff', padding: 0 },
    }),
  },
  {
    id: 'legal',
    label: 'Aviso legal',
    description:
      'Texto chico justificado con la última línea centrada. Se edita como código.',
    createBlock: () => ({
      id: crypto.randomUUID(),
      type: 'html',
      content: legalHtml,
      styles: { backgroundColor: '#ffffff', padding: 0 },
    }),
  },
  {
    id: 'footer-redes',
    label: 'Footer con redes',
    description: 'Fila de íconos y enlaces de texto, lista para poner tus URLs.',
    createBlock: () => ({
      id: crypto.randomUUID(),
      type: 'footer',
      items: [
        { id: crypto.randomUUID(), kind: 'image', src: '', alt: 'Facebook', href: '' },
        { id: crypto.randomUUID(), kind: 'image', src: '', alt: 'Instagram', href: '' },
        { id: crypto.randomUUID(), kind: 'text', label: 'Aviso de privacidad', href: '' },
        { id: crypto.randomUUID(), kind: 'text', label: 'Cancelar suscripción', href: '' },
      ],
      styles: {
        backgroundColor: '#172033',
        color: '#c7ccd6',
        padding: 24,
        textAlign: 'center',
        iconWidth: 28,
      },
    }),
  },
];

export default snippets;
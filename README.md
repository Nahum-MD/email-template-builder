# MailStudio

**Constructor visual de emails que exporta HTML listo para producción.**

Diseña correos arrastrando bloques, importa tus HTML ya maquetados y exporta código con tablas y estilos en línea, compatible con Gmail, Outlook y Apple Mail.

🔗 **Demo:** [email-template-builder-lemon.vercel.app](https://email-template-builder-lemon.vercel.app)

![Vista general de MailStudio](docs/screenshot-editor.png)

---

## ¿Por qué existe?

Los constructores de emails genéricos producen HTML que se ve bien en el navegador y se rompe en Outlook. MailStudio nace de varios años maquetando campañas de email para marcas internacionales: el editor es visual, pero el HTML que exporta sigue las técnicas que realmente funcionan en los clientes de correo.

## Funciones principales

### Constructor visual

- **Bloques arrastrables:** texto, imagen o botón, espaciador, columnas, footer y HTML propio.
- **Texto enriquecido por palabra:** negritas, color y enlace combinables en una misma palabra.
- **Control fino del texto:** ancho del contenedor, interlineado, alineación y justificado con la última línea centrada (el formato habitual de los avisos legales).
- **Fragmentos pregrabados:** intro con versión espejo, aviso legal y footer con redes, listos con un clic.
- **Variables dinámicas:** `{{nombre}}`, `{{empresa}}` y `{{descuento}}`, con vista previa usando datos de prueba.

### HTML compatible con clientes de correo

- Maquetación con **tablas anidadas y estilos en línea**.
- **Botones con VML** para que conserven forma y color en Outlook.
- **Columnas que se apilan en móvil** mediante media queries.
- Imágenes sin espacios fantasma (`font-size:0`, `line-height:0`, `mso-line-height-rule`).
- Escapado de texto y validación de colores y URLs.

### Importación de emails existentes

- Carga un `.html` arrastrándolo o pegando el código.
- **Vista previa fiel** en un iframe aislado, en escritorio y móvil (375 px, para activar los media queries).
- **Simulación de etiquetas de Adobe Campaign** (`<% %>`): correo recibido y versión espejo. El código exportado conserva las etiquetas originales.

### Gestión de plantillas

- Crear, duplicar, eliminar y filtrar por categoría y estado.
- Panel con estadísticas de plantillas activas, borradores y archivadas.
- Guardado automático en el navegador.

![Bloque de columnas y propiedades](docs/screenshot-propiedades.png)

## Stack

| Área         | Tecnología                                              |
| ------------ | ------------------------------------------------------- |
| Interfaz     | React 19 + Vite                                         |
| Estado       | Hooks personalizados (`useTemplates`, `useEmailEditor`) |
| Persistencia | `localStorage`                                          |
| Estilos      | CSS propio, sin frameworks                              |
| Salida       | HTML para email: tablas, estilos en línea, VML          |

## Instalación

Requiere una versión LTS reciente de Node.js.

```bash
git clone https://github.com/Nahum-MD/email-template-builder.git
cd email-template-builder
npm install
npm run dev
```

| Comando           | Qué hace                              |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Servidor de desarrollo                |
| `npm run build`   | Compila para producción en `dist/`    |
| `npm run preview` | Sirve la versión compilada localmente |

## Arquitectura

```
src/
├── components/
│   ├── dashboard/    Estadísticas de plantillas
│   ├── editor/       Constructor visual: lienzo, bloques, propiedades, texto enriquecido
│   ├── preview/      Vista previa en iframe aislado
│   └── templates/    Galería, filtros, creación e importación
├── hooks/            Estado de plantillas y del editor
├── data/             Plantillas de ejemplo y fragmentos pregrabados
├── utils/            Exportación HTML, texto enriquecido, variables, almacenamiento
└── styles/           Estilos del editor y la vista previa
```

**Decisiones de diseño:**

- **La exportación es una función pura.** `utils/exportHtml.js` recibe bloques y devuelve una cadena de HTML, sin depender de React. Se puede probar de forma aislada y reutilizar en otro contexto.
- **El HTML importado nunca se modifica.** Las etiquetas del ESP se simulan solo para mostrarlas; lo que se exporta es el código original.
- **Aislamiento con iframes.** El HTML propio y los emails importados se renderizan en iframes con `sandbox`, para que sus estilos no afecten al editor y no puedan ejecutar scripts.
- **Formato de texto propio** (`[[palabra|bold|#color|url]]`), distinto de las variables (`{{nombre}}`) para que nunca choquen.

## Alcance

MailStudio **diseña y exporta**; no envía correos. En un flujo real, el HTML exportado se carga en una plataforma de envío como Adobe Campaign, Salesforce Marketing Cloud o Mailchimp, que gestiona listas, personalización y entregabilidad. Implementar envío requiere un backend para proteger las credenciales, y queda fuera del alcance de este proyecto.

Las plantillas se guardan en el navegador (`localStorage`, alrededor de 5 MB), así que no se sincronizan entre dispositivos.

## Mejoras futuras

- Deshacer y rehacer cambios en el editor.
- Notificaciones y modales propios en lugar de `alert` y `confirm`.
- Envío de pruebas mediante una función serverless.

## Autor

**Nahum Mendoza** · Desarrollador Web Senior especializado en email marketing y front-end.

---

## English summary

**MailStudio** is a visual email builder that exports production-ready HTML. Build emails with drag-and-drop blocks, import existing hand-coded HTML, and export table-based, inline-styled code that holds up in Gmail, Outlook and Apple Mail, including VML buttons for Outlook and responsive stacking columns.

It also previews imported emails in a sandboxed iframe and simulates Adobe Campaign tags (`<% %>`) without altering the exported code. Built with React 19 and Vite, with templates stored in `localStorage`.

**Scope:** MailStudio designs and exports; it does not send email. Exported HTML is meant to be loaded into an email service provider.

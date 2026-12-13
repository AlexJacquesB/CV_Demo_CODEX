# Correo y publicación

## Configurar Formspree

1. Crea un formulario en tu cuenta. En Account, agrega el correo receptor a Linked Emails y confirma el vínculo que llega a esa cuenta. Selecciona esa dirección en la acción Email del Workflow o en Target Email de los ajustes del formulario. Consulta la [guía de destinatarios](https://help.formspree.io/articles/form-and-project-settings/changing-a-form-email-address/).
2. Copia .env.example como .env.local. Asigna a VITE_CONTACT_ENDPOINT la URL HTTPS pública del formulario, con la forma `https://formspree.io/f/ID_DEL_FORMULARIO`. Deja el valor vacío para deshabilitarlo. Solo si deseas mostrar una dirección alternativa define contact.email.
3. Conserva el campo [email para responder](https://help.formspree.io/articles/building-your-form/email-reply-to-address) y la [trampa _gotcha](https://help.formspree.io/articles/building-your-form/honeypot-spam-filtering/). Revisa los filtros de spam y las restricciones de origen disponibles en tu cuenta. No añadas secretos, credenciales SMTP ni tokens privados. Todo valor VITE_ es público.
4. Reinicia Vite y vuelve a compilar después de cualquier cambio. En el alojamiento configura las mismas variables durante el build. Sin autorización usa únicamente npm test y el recorrido local.
5. Con autorización explícita utiliza dos buzones controlados. Envía un mensaje único desde el formulario, comprueba la aceptación HTTP, el registro del proveedor, la bandeja y el spam del receptor. Pulsa Responder y verifica el destino antes de enviar una respuesta autorizada y confirmar su llegada al buzón de prueba. Registra por separado aceptación, entrega y respuesta.

## Rutas y destino

Usa VITE_BASE=/ en raíz o /nombre-del-repositorio/ en una subcarpeta. Incluye ambas barras. En site.domain escribe solo el origen HTTPS real. Déjalo vacío hasta conocerlo. Los archivos de public se referencian sin barra inicial ni prefijo public. El idioma cambia en la misma URL, por lo que no se garantiza que cada traducción se indexe por separado.

Ejecuta npm ci, npm run check y npm run preview. Comprueba el HTML inicial, los fragmentos, el favicon, la imagen social y sitemap.xml cuando corresponda. Revisa todo dist antes de autorizar su publicación. Cualquier archivo de public es accesible por URL incluso si su botón está oculto.

| Destino          | Procedimiento tras obtener autorización                                                                                                                                                                                                                                                                                              |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Vercel           | Importa el repositorio, selecciona Vite y Node 24. Configura las variables, npm run build y dist como salida. Revisa la vista previa antes de promoverla.                                                                                                                                                                            |
| Netlify          | Vincula el repositorio, selecciona Node 24, comando npm run build y directorio de publicación dist. Configura las variables y revisa la vista previa.                                                                                                                                                                                |
| GitHub Pages     | En Settings → Pages elige GitHub Actions. En el flujo de Pages usa checkout, setup-node con 24, npm ci y npm run check con VITE_BASE y VITE_CONTACT_ENDPOINT. Sube dist con upload-pages-artifact y publica con deploy-pages y permisos pages: write e id-token: write. Para un sitio de proyecto usa la subcarpeta del repositorio. |
| Hosting estático | Copia el contenido de dist al directorio correspondiente a VITE_BASE. Activa HTTPS, sirve index.html por defecto, permite revalidar el HTML y usa caché larga solo en recursos con hash.                                                                                                                                             |

Los fragmentos funcionan sin reescritura del servidor. Si el hosting aplica CSP, permite la conexión al origen del formulario, los PDF del mismo origen y el script inicial de tema mediante su hash.

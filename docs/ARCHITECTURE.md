# Arquitectura

Vite procesa index.html e inyecta título, descripción, idioma, favicon, Open Graph y arranque del tema desde src/config/site.ts. Si hay dominio emite sitemap.xml, imagen social y URL canónica. La constante **CV** solo expone las rutas presentes al iniciar Vite. Reinicia después de copiar archivos o cambiar variables.

src/main.tsx importa las familias variables locales y Tailwind 4 con los tokens de src/styles/theme.css. App compone el marco y las secciones en el orden de config/sections.ts. hooks/navigation.ts mide el encabezado con ResizeObserver y calcula la sección activa según la posición de lectura. Los fragmentos son enlaces nativos, independientes del idioma. El historial pertenece al navegador.

Los contratos viven en src/types/index.ts. Las colecciones de src/content se relacionan por id. La ordenación de trabajos da prioridad a los puestos sin fin y luego al fin y al inicio descendentes. Cada proyecto posee una portada y al menos un render. Cada render contiene al menos una vista. Se pueden reutilizar objetos ImageAsset. Las fechas ISO conservan precisión de año, mes o día y se presentan en UTC.

ThemeProvider separa locale y theme en localStorage. Si falla, React conserva ambos durante la visita. La elección manual de tema prevalece sobre matchMedia. useText ofrece t para interfaz, show para contenido y translate para atributos. La traducción ausente se presenta en su lengua original con lang y aviso de desarrollo. Las pruebas detectan faltantes para corregirlos antes de publicar.

La cuadrícula conserva filtro e índices de render e imagen por proyecto. Experience puede abrir el mismo visor. Dialog usa showModal, que deja inerte el fondo. El cierre restablece el foco. Viewer combina desplazamiento nativo, zoom y gestos. Picture selecciona variantes de 640 px o el tamaño principal y prioriza el retrato. Solo se monta la imagen actual del visor. Las portadas de la demo usan variantes de 640 y 960 px. Los originales de 1440 px se solicitan al abrir cada vista. Los documentos se montan al abrirlos.

Contact valida y marca campos, conserva el borrador y protege la petición con una referencia síncrona. services/contact.ts envía FormData con Accept JSON y límite de 20 segundos. El adaptador distingue HTTP 2xx, 429, otros rechazos y fallos de transporte. Para cambiar de proveedor conserva ese contrato y revisa los nombres de campos y la protección contra spam.

Las pruebas de datos comprueban dimensiones, archivos, referencias, claves e identificadores. Las pruebas de interfaz simulan las API de diálogo de jsdom. El recorrido separado usa un navegador real y una segunda compilación en memoria con un curso adicional, otra paleta y el endpoint local interceptado.

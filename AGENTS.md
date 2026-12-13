# Reglas de desarrollo

Este CV de arquitectura sirve para evaluar trayectoria y explorar visualizaciones. Mantén una página por anclas, en primera persona, con modo claro y oscuro. El contacto usa un servicio externo. Quedan fuera autenticación, router, servidor propio y administración.

## Entorno y flujo

Se probaron Node 24.11.1, npm 11.6.2, React 19.3.1, TypeScript 5.9.3 estricto, Vite 7.3.8, Tailwind 4.3.5, Vitest 4.1.12 y Edge 159. Conserva package-lock.json. Instala con npm ci y arranca con npm run dev. npm run preview sirve dist. npm run format reescribe archivos, úsalo con cuidado. npm run check encadena npm run lint, npm run typecheck, npm test y npm run build.

1. Inspecciona git status y el diff. Preserva cambios ajenos y evita restauraciones masivas. Limita el formato a los archivos afectados.
2. Empieza por src/config y src/content. Los tipos de src/types alimentan App y components/{layout,sections,ui}. Contexto y hooks gestionan preferencias y navegación. El servicio de correo se aísla en src/services/contact.ts. Los estilos viven en src/styles/theme.css y los recursos públicos en public. Consulta docs/ para arquitectura y despliegue.
3. Escribe identificadores en inglés, comentarios de edición en español y componentes funcionales tipados sin any. Conserva claves, fragmentos e identificadores estables. Usa fechas ISO con la precisión confirmada. Mantén una fuente por dato compartido y ambas lenguas en contenido, i18n, atributos y SEO.
4. Mantén separados diseño y visualización. Preserva créditos, proporciones y archivos autorizados. Señala la ficción y elimina las muestras antes de presentar datos reales. Nunca incluyas secretos ni publiques documentos personales, despliegues el sitio o envíes mensajes reales sin autorización expresa. Todo public se copia a dist.

## Verificación antes de entregar

- [ ] Revisar tipos, lint, pruebas y compilación con npm run check.
- [ ] Verificar español e inglés en claro y oscuro, recarga, móvil desde 320 px y escritorio.
- [ ] Recorrer con teclado, comprobar el foco, menú, historial, enlaces y secciones ocultas.
- [ ] Revisar filtros, créditos, cambio de render, gestos, navegación, cierres y retorno del foco.
- [ ] Abrir miniaturas, originales y PDF. Comprobar cursos sin imágenes y privacidad.
- [ ] Comprobar formulario sin configurar y peticiones interceptadas, rechazo, reintento y doble envío.
- [ ] Revisar git diff y nuevos archivos. Informar archivos modificados, motivos, comprobaciones ejecutadas, resultados y tareas pendientes.

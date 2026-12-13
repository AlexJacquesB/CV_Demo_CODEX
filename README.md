# Elena Ríos · CV y portafolio bilingüe

Demo ficticia de arquitectura. El retrato y las seis vistas se generaron con IA para este proyecto. Los estudios, empleos, nombres, cursos y créditos forman parte del ejemplo. Las constancias se dibujaron localmente y carecen de validez. No hay correo, redes, dominio ni PDF de CV configurados.

## Inicio

Usa Node.js 24 LTS y npm 11. Se probó con Node 24.11.1 y npm 11.6.2. Desde la raíz del repositorio ejecuta

```sh
npm ci
npm run dev
```

Abre la URL local indicada por Vite. En PowerShell puedes usar `npm.cmd` si la política de ejecución bloquea npm.ps1. La demo funciona sin archivo de entorno.

| Comando           | Resultado                                                               |
| ----------------- | ----------------------------------------------------------------------- |
| npm run dev       | Servidor de desarrollo                                                  |
| npm run lint      | ESLint                                                                  |
| npm run typecheck | TypeScript estricto sin emitir archivos                                 |
| npm test          | Vitest y React Testing Library en una pasada                            |
| npm run build     | Genera dist/                                                            |
| npm run preview   | Sirve la última compilación local                                       |
| npm run check     | Ejecuta lint, tipos, pruebas y build en ese orden. Se detiene al fallar |
| npm run format    | Reescribe el formato con Prettier                                       |

Tras compilar la demo puedes ejecutar `node scripts/browser.mjs` con Chromium de Playwright instalado mediante `npx playwright install chromium`. En PowerShell con Edge instalado usa `$env:BROWSER_CHANNEL='msedge'; node scripts/browser.mjs`. El recorrido guarda capturas y una variante temporal en .tmp/. Las pruebas de interfaz usan textos y cantidades de la demo. Al personalizarla actualiza también esas expectativas.

## Verificación de la demo

El 13 de diciembre de 2026 pasaron npm run check y las 18 pruebas de Vitest. En Edge 159 sin interfaz se probaron las cuatro combinaciones de idioma y tema a 320, 375, 425, 768, 1024, 1280, 1440 y 1920 px, además de 844 × 390 y 640 × 360. Se comprobó la ampliación táctil simulada al 200 %, la navegación, las credenciales, los filtros, los gestos simulados y la persistencia. El recorrido probó un cambio temporal de acento y un curso adicional mediante transformaciones de Vite sin alterar la demo original.

| Indicador Lighthouse | Objetivo | Medición local |
| -------------------- | -------: | -------------: |
| Rendimiento          |       90 |             96 |
| Accesibilidad        |       95 |            100 |
| Buenas prácticas     |       95 |            100 |
| SEO                  |       95 |            100 |

Se midió una carga de producción local con Lighthouse 13.8.0 en Edge 159, perfil móvil de 412 × 823 y limitación simulada. axe no detectó infracciones en la página inicial en ambos temas. Los resultados pueden variar tras personalizar o alojar la página. Quedan pendientes la revisión manual con tecnologías de asistencia y dispositivos físicos y la entrega real de correo. Las pruebas de red se interceptaron. No se publicó el sitio.

## Guías

- [Personalización paso a paso](docs/CUSTOMIZATION.md)
- [Arquitectura y flujo de datos](docs/ARCHITECTURE.md)
- [Correo y despliegue](docs/DEPLOYMENT.md)
- [Reglas para agentes](AGENTS.md) y [procedimientos](CLAUDE.md)

Antes de publicar reemplaza la identidad y todas las muestras, revisa los créditos y permisos y verifica la recepción del formulario con autorización. Las familias Newsreader y Manrope se sirven localmente con licencias OFL incluidas en los paquetes de Fontsource.

// Cambia el orden de las filas o visible para personalizar el índice.
export const sections = [
  { id: 'sobre-mi', key: 'about', visible: true },
  { id: 'experiencia', key: 'experience', visible: true },
  { id: 'cursos', key: 'courses', visible: true },
  { id: 'mi-trabajo', key: 'work', visible: true },
  { id: 'contacto', key: 'contact', visible: true },
] as const satisfies readonly { id: string; key: string; visible: boolean }[]
export type Section = (typeof sections)[number]['key']

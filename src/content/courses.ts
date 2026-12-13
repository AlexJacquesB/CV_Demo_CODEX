import { pair as t, type Course } from '../types'
// Publica únicamente documentos previamente anonimizados.
export const courses: Course[] = [
  {
    id: 'light',
    title: t('Luz y atmósfera', 'Light and atmosphere'),
    institution: 'Aula Prisma',
    issuedAt: '2025-06',
    hours: 32,
    description: t(
      'Estudié cómo cambia la luz natural en interiores a lo largo del día.',
      'I studied how natural light shifts indoors throughout the day.',
    ),
    thumbnail: {
      src: 'images/light.webp',
      width: 250,
      height: 250,
      alt: t('Constancia de iluminación', 'Lighting certificate'),
    },
    credential: { kind: 'image', src: 'documents/light.webp' },
  },
  {
    id: 'bim',
    title: t('Coordinación BIM', 'BIM coordination'),
    institution: 'Campus Trazo',
    issuedAt: '2023-04',
    description: t(
      'Practiqué la detección de interferencias en modelos compartidos.',
      'I practiced clash detection in shared models.',
    ),
    credential: { kind: 'pdf', src: 'documents/bim.pdf' },
  },
  {
    id: 'wood',
    title: t('Construcción en madera', 'Timber construction'),
    institution: 'Aula Bosque',
    issuedAt: '2022-09',
    description: t('Ensayé uniones de madera a escala real.', 'I tested full-scale timber joints.'),
  },
]

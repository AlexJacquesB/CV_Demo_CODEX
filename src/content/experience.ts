import { pair as t, type Job } from '../types'
export const studios = { norte: 'Taller Norte', linea: 'Línea Estudio' }
// Omite end para puestos vigentes. Los proyectos se enlazan por id.
export const jobs: Job[] = [
  {
    id: 'norte',
    start: '2023-03',
    position: t('Arquitecta de proyecto', 'Project architect'),
    studio: studios.norte,
    location: 'Ciudad de México',
    mode: t('Híbrido', 'Hybrid'),
    description: t(
      'Desarrollo proyectos de vivienda desde los primeros esquemas hasta el detalle constructivo.',
      'I develop residential designs from early sketches to construction details.',
    ),
    tasks: [
      t(
        'Coordino planos de instalaciones y estructura.',
        'I coordinate services and structural drawings.',
      ),
      t('Preparo estudios de luz para los patios.', 'I prepare daylight studies for courtyards.'),
    ],
    software: ['Revit', 'Rhino', 'V-Ray'],
    projects: ['patio'],
  },
  {
    id: 'linea',
    start: '2021-01',
    end: '2023-02',
    position: t('Visualizadora 3D', '3D visualizer'),
    studio: studios.linea,
    location: 'Puebla',
    description: t(
      'Produje imágenes para concursos de arquitectura pública.',
      'I produced images for public architecture competitions.',
    ),
    tasks: [
      t(
        'Modelé fachadas y ajusté materiales a partir de muestras físicas.',
        'I modeled façades and matched materials to physical samples.',
      ),
    ],
    software: ['3ds Max', 'Corona'],
    projects: ['arcos'],
  },
  {
    id: 'sur',
    start: '2019-08',
    end: '2020-12',
    position: t('Practicante de arquitectura', 'Architectural intern'),
    studio: 'Oficina Sur',
    location: 'Oaxaca',
    description: t(
      'Apoyé al equipo de diseño de interiores.',
      'I assisted the interior design team.',
    ),
    tasks: [
      t(
        'Dibujé despieces de carpintería para locales comerciales.',
        'I drafted joinery details for retail spaces.',
      ),
    ],
    software: ['AutoCAD'],
  },
]
export const sortedJobs = [...jobs].sort(
  (a, b) => (b.end ?? 'z').localeCompare(a.end ?? 'z') || b.start.localeCompare(a.start),
)

import { pair as t, type Project, type ImageAsset, type Localized } from '../types'
import { studios } from './experience'
// La portada usa una variante independiente de 960 px. Los tamaños se generan con scripts/media.mjs.
export const categories: Record<string, Localized> = {
  home: t('Vivienda', 'Residential'),
  culture: t('Cultura', 'Cultural'),
  interior: t('Interiores', 'Interiors'),
}
function view(id: string, alt: Localized, caption: Localized): ImageAsset {
  return {
    src: 'images/' + id + '.webp',
    small: 'images/' + id + '-sm.webp',
    width: 1440,
    height: ['library', 'forest', 'cafe'].includes(id) ? 810 : 960,
    alt,
    caption,
  }
}
function cover(image: ImageAsset): ImageAsset {
  return {
    ...image,
    src: image.src.replace('.webp', '-cover.webp'),
    width: 960,
    height: Math.round((image.height * 960) / image.width),
  }
}
const patio = view(
  'patio',
  t('Casa de concreto con olivo en el patio', 'Concrete house with an olive tree in the courtyard'),
  t('Acceso desde el jardín', 'Garden approach'),
)
const room = view(
  'room',
  t('Sala de estar con vistas al patio', 'Living room facing the courtyard'),
  t('Continuidad interior y exterior', 'Indoor and outdoor continuity'),
)
const stair = view(
  'stair',
  t('Escalera de concreto iluminada desde arriba', 'Concrete stairs lit from above'),
  t('Detalle de la escalera', 'Stair detail'),
)
const library = view(
  'library',
  t('Arcos terracota frente a una plaza', 'Terracotta arches facing a square'),
  t('Fachada principal', 'Main façade'),
)
const cafe = view(
  'cafe',
  t('Barra de piedra y bancos de madera', 'Stone counter and timber stools'),
  t('Zona de servicio', 'Service area'),
)
const forest = view(
  'forest',
  t('Refugio oscuro entre pinos y niebla', 'Dark cabin surrounded by pines and fog'),
  t('Llegada al amanecer', 'Approach at dawn'),
)
const credit = (id: keyof typeof studios) => {
  const studio = studios[id]
  return t(
    'Diseño de ' + studio + ' · Visualización propia',
    'Design by ' + studio + ' · Visualization by me',
  )
}
const own = t('Diseño y visualización propios', 'Design and visualization by me')
export const projects: Project[] = [
  {
    id: 'patio',
    title: t('Casa Patio', 'Courtyard House'),
    categoryId: 'home',
    date: '2025',
    location: 'Querétaro',
    description: t(
      'Propuesta conceptual de vivienda alrededor de un olivo.',
      'Concept for a home centered on an olive tree.',
    ),
    role: t(
      'Estudié el asoleamiento y modelé los acabados.',
      'I studied sunlight and modeled the finishes.',
    ),
    credits: credit('norte'),
    software: ['Rhino', 'V-Ray'],
    cover: cover(patio),
    renders: [
      {
        id: 'garden',
        date: '2025-02',
        title: t('Patio central', 'Central courtyard'),
        description: t(
          'Comparé la sombra del voladizo desde ambos lados del vidrio.',
          'I compared the overhang’s shade from both sides of the glass.',
        ),
        images: [patio, room],
      },
      {
        id: 'steps',
        date: '2025-05',
        title: t('Escalera', 'Staircase'),
        description: t(
          'Aislé el encuentro de la huella con la luz rasante.',
          'I isolated the edge of the tread in raking light.',
        ),
        images: [stair],
      },
    ],
  },
  {
    id: 'arcos',
    title: t('Biblioteca Arcos', 'Arcos Library'),
    categoryId: 'culture',
    date: '2022',
    location: 'Oaxaca',
    description: t(
      'Encargo de visualización para un concurso.',
      'Visualization commission for a competition.',
    ),
    role: t('Definí el encuadre desde la plaza.', 'I framed the approach from the square.'),
    credits: credit('linea'),
    software: ['Corona'],
    cover: cover(library),
    renders: [
      {
        id: 'square',
        date: '2022-11',
        title: t('Plaza', 'Square'),
        description: t(
          'Usé el contraste para acentuar la profundidad del pórtico.',
          'I used contrast to emphasize the depth of the arcade.',
        ),
        images: [library],
      },
    ],
  },
  {
    id: 'bar',
    title: t('Café Nube', 'Nube Café'),
    categoryId: 'interior',
    date: '2024',
    description: t(
      'Propuesta conceptual de cafetería de barrio.',
      'Concept for a neighborhood café.',
    ),
    role: t(
      'Diseñé la barra y elegí la iluminación.',
      'I designed the counter and selected the lighting.',
    ),
    credits: own,
    software: ['Blender'],
    cover: cover(cafe),
    renders: [
      {
        id: 'oak',
        date: '2024-03',
        title: t('Roble', 'Oak'),
        description: t(
          'Equilibré las texturas de la madera y la piedra.',
          'I balanced wood and stone textures.',
        ),
        images: [cafe],
      },
    ],
  },
  {
    id: 'pine',
    title: t('Refugio Pino', 'Pine Retreat'),
    categoryId: 'home',
    date: '2026',
    description: t(
      'Estudio conceptual de un refugio de montaña.',
      'Concept study for a mountain retreat.',
    ),
    role: t(
      'Diseñé la envolvente y compuse el paisaje.',
      'I designed the building envelope and composed the landscape.',
    ),
    credits: own,
    software: ['Blender'],
    cover: cover(forest),
    renders: [
      {
        id: 'mist',
        date: '2026-01',
        title: t('Niebla', 'Fog'),
        description: t(
          'Contrasté el bosque frío con la luz cálida del interior.',
          'I contrasted the cool forest with warm interior light.',
        ),
        images: [forest],
      },
    ],
  },
]

import { pair as t } from '../types'
// Ajusta el recorte con porcentajes horizontales y verticales.
export const profile = {
  city: 'Ciudad de México',
  position: '50% 40%',
  portrait: {
    src: 'images/portrait.webp',
    small: 'images/portrait-sm.webp',
    width: 1024,
    height: 1024,
    alt: t(
      'Retrato en blanco y negro junto a un muro de concreto',
      'Black and white portrait by a concrete wall',
    ),
  },
  specialty: t('Arquitecta y visualizadora 3D', 'Architect and 3D visualizer'),
  bio: t(
    'Diseño espacios y creo imágenes que exploran la relación entre la luz, los materiales y la vida cotidiana.',
    'I design spaces and create images that explore the relationship between light, materials and everyday life.',
  ),
}

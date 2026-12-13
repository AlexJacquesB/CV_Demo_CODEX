# Cambiar el contenido

Abre el proyecto con npm run dev. Modifica una copia y guarda cada cambio para verlo en el navegador. El ayudante t recibe primero español y después inglés. Conserva los identificadores cuando solo cambies el texto. Los ejemplos siguen siendo ficticios.

## Perfil

En src/config/site.ts sustituye el nombre y las iniciales. En src/content/profile.ts conserva la estructura y ajusta la biografía.

```ts
// Antes
const before = { name: 'Elena Ríos', monogram: 'ER' }
// Después, distribuye los campos entre site y profile
const identity = { name: 'Ana Sol', monogram: 'AS' }
const introduction = {
  city: 'Puebla',
  specialty: t('Arquitecta', 'Architect'),
  bio: t('Diseño espacios de lectura.', 'I design reading spaces.'),
  position: '50% 35%',
}
```

Copia el retrato autorizado a public/images. Edita portrait.src, small, width, height y alt con las dimensiones del original y una descripción del nuevo retrato en ambos idiomas. Comprueba el rostro a 320 px. Sustituye public/mark.svg por tu marca. Para reemplazar cv: {} coloca el PDF público en public/documents y escribe cv: { es: 'documents/cv-es.pdf', en: 'documents/cv-en.pdf' }. Omite la clave que falte y reinicia Vite.

## Experiencia

Antes hay tres objetos en jobs, dentro de src/content/experience.ts. Para añadir una colaboración, inserta otro objeto antes del corchete final separado por coma. Después tendrás cuatro fichas ordenadas automáticamente.

```ts
const entry = {
  id: 'lectura',
  position: t('Colaboradora', 'Collaborator'),
  studio: 'Taller Lectura',
  location: 'Puebla',
  start: '2024-04',
  end: '2024-08',
  description: t('Diseñé la sala infantil.', 'I designed the children’s room.'),
  tasks: [t('Dibujé los libreros.', 'I drafted the bookcases.')],
  software: ['Rhino'],
  projects: ['arcos'],
}
```

Usa solo relaciones comprobadas. Si el empleo sigue vigente elimina end. Si retiras un proyecto quita también su identificador de jobs. Puedes compartir nombres en studios.

## Licencia o curso

Todo lo que se encuentre en public es accesible directamente. Trabaja con copias autorizadas. Retira identificadores privados, firmas, códigos sensibles, capas ocultas y metadatos antes de copiar. Verifica que el texto oculto tampoco se pueda seleccionar. Revisa cada idioma por separado.

En src/content/courses.ts el curso wood empieza sin archivos. Para convertir una entrada equivalente en una licencia con visor, añade a ese objeto las propiedades del siguiente ejemplo después de preparar sus archivos.

```ts
const attachments = {
  thumbnail: {
    src: 'images/licencia.webp',
    width: 250,
    height: 250,
    alt: t('Licencia de ejemplo', 'Sample license'),
  },
  credential: {
    kind: 'pdf',
    src: 'documents/licencia.pdf',
    versions: { en: 'documents/license.pdf' },
  },
}
```

Exporta la miniatura sobre un lienzo cuadrado de 250 × 250 px conservando todo el documento y dejando margen si es rectangular. Para una imagen cambia kind a 'image'. Sin miniatura basta credential. Para una sola imagen basta thumbnail. Puedes incluir hours, folio público, expires y verificationUrl. Pulsa la miniatura, confirma el documento y usa Escape.

## Proyecto con dos renders

Antes, el café de src/content/projects.ts usa un render de una sola imagen. Para añadir otra ficha, pega esta constante **antes** de export const projects e incluye lectura en el arreglo projects. El ejemplo reutiliza vistas disponibles para poder probarlo inmediatamente.

```ts
const lectura: Project = {
  id: 'lectura',
  title: t('Sala de lectura', 'Reading room'),
  categoryId: 'interior',
  date: '2025',
  cover: cover(patio),
  description: t('Ejercicio conceptual.', 'Concept study.'),
  role: t('Modelé el mobiliario.', 'I modeled the furniture.'),
  credits: t('Diseño y visualización propios.', 'Design and visualization by me.'),
  renders: [
    {
      id: 'day',
      title: t('Día', 'Day'),
      date: '2025-03',
      description: t('Comparé dos encuadres.', 'I compared two viewpoints.'),
      images: [room, patio],
    },
    {
      id: 'detail',
      title: t('Detalle', 'Detail'),
      date: '2025-04',
      description: t('Estudié la escalera.', 'I studied the stairs.'),
      images: [stair],
    },
  ],
}
```

Para usar cover(sala) crea también sala-cover.webp de 960 px con las mismas proporciones. Otra opción es asignar a cover un ImageAsset independiente. Para cambiar las imágenes exporta WebP a tamaño completo y una variante de 640 px de ancho, por ejemplo sala.webp y sala-sm.webp. Copia ambos a public/images. Define una constante y reutilízala en cover e images. Especifica las dimensiones reales y el texto de cada vista.

```ts
const sala: ImageAsset = {
  src: 'images/sala.webp',
  small: 'images/sala-sm.webp',
  width: 1600,
  height: 1200,
  alt: t('Librero bajo una ventana alta', 'Bookshelf below a high window'),
  caption: t('Muro norte', 'North wall'),
}
```

Agrega categorías en categories con nombres bilingües. Los filtros se derivan de las categorías utilizadas. Verifica la fecha de cada render y sus flechas. Si otras personas diseñaron el edificio o produjeron imágenes, conserva sus nombres y responsabilidades. scripts/media.mjs es un generador exclusivo de la demo y sobrescribe sus imágenes y constancias. Para contenido personal usa nombres propios de archivo.

## Antes de publicar

Sustituye todas las muestras, elimina recursos sobrantes y revisa site.demo. Actualiza las pruebas que dependen de los ejemplos. Añade contact.links solo con URL reales, por ejemplo un objeto con propiedades name y url. Sigue [la guía de correo](DEPLOYMENT.md). Ejecuta npm run check y revisa dist con npm run preview. Comprueba cada idioma, PDF, crédito y enlace en una ventana privada.

export type Locale = 'es' | 'en'
export type Localized = Partial<Record<Locale, string>> & ({ es: string } | { en: string })
export const pair = (es: string, en: string) => ({ es, en })
export type ImageAsset = {
  src: string
  small?: string
  alt: Localized
  caption?: Localized
  width: number
  height: number
}
export type RenderEntry = {
  id: string
  title: Localized
  date: string
  description: Localized
  images: [ImageAsset, ...ImageAsset[]]
}
export type Project = {
  id: string
  title: Localized
  categoryId: string
  date: string
  description: Localized
  role: Localized
  cover: ImageAsset
  renders: [RenderEntry, ...RenderEntry[]]
  credits?: Localized
  location?: string
  software?: string[]
}
export type DocumentAsset = {
  kind: 'image' | 'pdf'
  src: string
  versions?: Partial<Record<Locale, string>>
}
export type Course = {
  id: string
  title: Localized
  institution: string
  issuedAt: string
  description: Localized
  thumbnail?: ImageAsset
  credential?: DocumentAsset
  verificationUrl?: string
  hours?: number
  expires?: string
  folio?: string
}
export type Job = {
  id: string
  position: Localized
  studio: string
  location?: string
  mode?: Localized
  start: string
  end?: string
  description: Localized
  tasks: Localized[]
  software?: string[]
  projects?: string[]
}

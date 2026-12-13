import type { Locale } from '../types'
// Rutas relativas a public. Usa un dominio completo con https solo al publicar.
export const site = {
  name: 'Elena Ríos',
  monogram: 'ER',
  icon: 'mark.svg',
  initial: 'es' as Locale,
  theme: 'light' as 'light' | 'dark',
  demo: true,
  domain: '' as string,
  cv: {} as Partial<Record<Locale, string>>,
}

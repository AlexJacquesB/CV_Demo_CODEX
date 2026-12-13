import { useLayoutEffect, useState } from 'react'
import { sections, type Section } from '../config/sections'
export const visible = sections.filter((s: { visible: boolean }) => s.visible)
export const link = (key: Section) => {
  const row = visible.find((s) => s.key === key)
  return row ? '#' + row.id : undefined
}
export function useNavigation() {
  const [active, setActive] = useState<string>(visible[0]?.id)
  useLayoutEffect(() => {
    const header = document.querySelector('header')!
    const items = Array.from(document.querySelectorAll('main>section'))
    const update = () => {
      const edge = header.getBoundingClientRect().bottom + 60
      const current = items.filter((s) => s.getBoundingClientRect().top <= edge).pop()
      const bottom =
        window.scrollY > 0 &&
        window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2
      setActive((bottom ? items.at(-1) : current)?.id ?? visible[0]?.id)
    }
    const size = () => {
      document.documentElement.style.setProperty('--header', header.offsetHeight + 'px')
      update()
    }
    const observer = new ResizeObserver(size)
    observer.observe(header)
    size()
    items.find((s) => '#' + s.id === location.hash)?.scrollIntoView({ behavior: 'instant' })
    window.addEventListener('scroll', update)
    window.addEventListener('resize', update)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  return active
}

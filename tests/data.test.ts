import { expect, it } from 'vitest'
import { existsSync } from 'node:fs'
import sharp from 'sharp'
import { sections } from '../src/config/sections'
import { site } from '../src/config/site'
import { courses } from '../src/content/courses'
import { jobs } from '../src/content/experience'
import { projects, categories } from '../src/content/projects'
import { profile } from '../src/content/profile'
import { en } from '../src/i18n/en'
import { es } from '../src/i18n/es'
import { formatDate } from '../src/context/preferences'
it('validates resources, ids, references and translations', async () => {
  function unique(rows: { id: string }[]) {
    expect(new Set(rows.map((r) => r.id)).size).toBe(rows.length)
  }
  function check(v: unknown) {
    if (!v || typeof v !== 'object') return
    if ('es' in v || 'en' in v)
      expect(v).toMatchObject({ es: expect.stringMatching(/\S/), en: expect.stringMatching(/\S/) })
    if ('src' in v) expect(existsSync('public/' + v.src), String(v.src)).toBe(true)
    Object.values(v).forEach(check)
  }
  expect(Object.keys(es).sort()).toEqual(Object.keys(en).sort())
  check({ profile, jobs, projects, courses, categories })
  expect(existsSync('public/' + site.icon)).toBe(true)
  unique(sections.slice())
  unique(courses)
  unique(jobs)
  unique(projects)
  for (const j of jobs)
    for (const id of j.projects ?? []) expect(projects.some((p) => p.id === id)).toBe(true)
  for (const p of projects) {
    unique(p.renders)
    expect(categories[p.categoryId]).toBeTruthy()
  }
  for (const c of courses)
    for (const path of Object.values(c.credential?.versions ?? {}))
      expect(existsSync('public/' + path)).toBe(true)
  for (const img of [
    profile.portrait,
    ...projects.flatMap((p) => [p.cover, ...p.renders.flatMap((r) => r.images)]),
    ...courses.flatMap((c) => (c.thumbnail ? [c.thumbnail] : [])),
  ]) {
    expect(await sharp('public/' + img.src).metadata()).toMatchObject({
      width: img.width,
      height: img.height,
    })
    if (img.small) expect(existsSync('public/' + img.small)).toBe(true)
  }
})
it('respects ISO precision and UTC', () => {
  expect(formatDate('2025', 'es')).toBe('2025')
  expect(formatDate('2025-01', 'en')).toBe('Jan 2025')
  expect(formatDate('2024-02-29', 'en')).toBe('Feb 29, 2024')
})

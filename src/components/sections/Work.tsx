import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { projects, categories } from '../../content/projects'
import { site } from '../../config/site'
import { useText } from '../../context/preferences'
import { Dialog, Viewer } from '../ui/Viewer'
import { Picture } from '../ui/Picture'
const filters = ['', ...new Set(projects.map((p) => p.categoryId))]
export function Work({ selected, open }: { selected: string; open: (id: string) => void }) {
  const { show, date, t } = useText()
  const [filter, setFilter] = useState('')
  const [views, set] = useState<Record<string, [number, number]>>({})
  const project = projects.find((p) => p.id === selected)
  const [r, i] = views[selected] ?? [0, 0]
  const render = project?.renders[r]
  const current = render?.images[i]
  const count = render?.images.length ?? 0
  const move =
    count > 1
      ? (n: number) => set({ ...views, [selected]: [r, (i + n + count) % count] })
      : undefined
  return (
    <>
      <div className="filters flex flex-wrap gap-5">
        {filters.map((k) => (
          <button key={k} aria-pressed={filter === k} onClick={() => setFilter(k)}>
            {k ? show(categories[k]) : t.all}
          </button>
        ))}
      </div>
      {site.demo && <p className="muted mb-5">{t.sample}</p>}
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((p, n) => {
          const total = p.renders.reduce((a, v) => a + v.images.length, 0)
          return (
            (!filter || p.categoryId === filter) && (
              <button className="project text-left" key={p.id} onClick={() => open(p.id)}>
                <Picture image={p.cover} />
                <span className="project-name">
                  <small>{String(n + 1).padStart(2, '0')}</small>
                  {show(p.title)}
                  <ArrowUpRight className="ml-auto" />
                </span>
                <span className="muted">
                  {date(p.date)} · {show(categories[p.categoryId])} · {total}{' '}
                  {total === 1 ? t.image : t.images}
                </span>
              </button>
            )
          )
        })}
      </div>
      {project && render && current && (
        <Dialog title={show(project.title)} close={() => open('')} move={move}>
          <div className="spread">
            <div>
              <Viewer src={current.src} alt={current.alt} index={i} count={count} move={move} />
              {current.caption && <p>{show(current.caption)}</p>}
            </div>
            <div className="notes">
              {project.renders.length > 1 && (
                <div className="filters flex flex-wrap gap-4">
                  {project.renders.map((v, n) => (
                    <button
                      key={v.id}
                      aria-pressed={r === n}
                      onClick={() => {
                        if (n !== r) set({ ...views, [selected]: [n, 0] })
                      }}
                    >
                      {show(v.title)}
                    </button>
                  ))}
                </div>
              )}
              <h3>{show(render.title)}</h3>
              <small>{date(render.date)}</small>
              <p>{show(render.description)}</p>
              <hr />
              <strong>
                {project.location && project.location + ' · '}
                {date(project.date)}
              </strong>
              <p>{show(project.description)}</p>
              <strong>{t.role}</strong>
              <p>{show(project.role)}</p>
              {project.credits && (
                <>
                  <strong>{t.credits}</strong>
                  <p>{show(project.credits)}</p>
                </>
              )}
              <small>{project.software?.join(' / ')}</small>
              {site.demo && <p>{t.sample}</p>}
            </div>
          </div>
        </Dialog>
      )}
    </>
  )
}

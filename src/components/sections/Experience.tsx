import { ArrowUpRight } from 'lucide-react'
import { sortedJobs } from '../../content/experience'
import { projects } from '../../content/projects'
import { useText } from '../../context/preferences'
import { link } from '../../hooks/navigation'
export function Experience({ open }: { open: (id: string) => void }) {
  const { t, show, date } = useText()
  return sortedJobs.map((job) => (
    <article className="job" key={job.id}>
      <p className="period">
        {date(job.start)} — {job.end ? date(job.end) : t.present}
      </p>
      <div>
        <h3>{show(job.position)}</h3>
        <strong>{job.studio}</strong>
        <p className="muted">
          {job.location}
          {job.mode && <> · {show(job.mode)}</>}
        </p>
      </div>
      <div>
        <p>{show(job.description)}</p>
        <ul>
          {job.tasks.map((item, i) => (
            <li key={i}>{show(item)}</li>
          ))}
        </ul>
        <small>{job.software?.join('  /  ')}</small>
        {link('work') &&
          projects
            .filter((p) => job.projects?.includes(p.id))
            .map((p) => (
              <button className="text-link block" key={p.id} onClick={() => open(p.id)}>
                {show(p.title)} <ArrowUpRight />
              </button>
            ))}
      </div>
    </article>
  ))
}

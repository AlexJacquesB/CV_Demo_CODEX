import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { courses } from '../../content/courses'
import { useText } from '../../context/preferences'
import { Picture, asset } from '../ui/Picture'
import { Dialog, Viewer } from '../ui/Viewer'
export function Courses() {
  const { show, t, date, locale, translate } = useText()
  const [id, set] = useState('')
  const course = courses.find((c) => c.id === id)
  const doc = course?.credential
  const src = doc?.versions?.[locale] || doc?.src || course?.thumbnail?.src
  return (
    <>
      {courses.map((c) => (
        <article className="course" key={c.id}>
          {c.thumbnail && (
            <button className="thumb" onClick={() => set(c.id)}>
              <Picture image={c.thumbnail} />
            </button>
          )}
          <div>
            <small>
              {date(c.issuedAt)} {c.hours && ' · ' + c.hours + ' h'}
            </small>
            <h3>{show(c.title)}</h3>
            <strong>{c.institution}</strong>
            <p>{show(c.description)}</p>
            {c.expires && (
              <p>
                {t.expires} {date(c.expires)}
              </p>
            )}
            {c.folio && (
              <p>
                {t.folio} {c.folio}
              </p>
            )}
            {(c.thumbnail || c.credential) && (
              <button className="text-link mr-5" onClick={() => set(c.id)}>
                {t.credential} <ArrowUpRight />
              </button>
            )}
            {c.verificationUrl && <a href={c.verificationUrl}>{t.verify}</a>}
          </div>
        </article>
      ))}
      {course && src && (
        <Dialog title={show(course.title)} close={() => set('')}>
          {doc?.kind === 'pdf' ? (
            <>
              <a className="text-link" href={asset(src)} target="_blank" rel="noreferrer">
                {t.open} <ArrowUpRight />
              </a>
              <iframe className="pdf" title={translate(course.title).text} src={asset(src)} />
            </>
          ) : (
            <Viewer src={src} alt={course.title} />
          )}
        </Dialog>
      )}
    </>
  )
}

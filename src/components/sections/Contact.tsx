import { useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { contact } from '../../config/contact'
import { fields, limits, validate, send, type Field } from '../../services/contact'
import { useText } from '../../context/preferences'
import { Social } from '../layout/Frame'
export function Contact() {
  const { t } = useText()
  const [status, set] = useState<'' | 'sending' | Awaited<ReturnType<typeof send>>>('')
  const [errors, mark] = useState<Partial<Record<Field, ReturnType<typeof validate>>>>({})
  const busy = useRef(false)
  const endpoint = contact.endpoint
  return (
    <div className="contact grid gap-8 md:grid-cols-[1fr_2fr]">
      <div>
        {!endpoint && <p role="status">{t.pending}</p>}
        {contact.email && <a href={'mailto:' + contact.email}>{contact.email}</a>}
        <Social />
      </div>
      <form
        noValidate
        onSubmit={async (e) => {
          e.preventDefault()
          if (busy.current || !endpoint) return
          const form = e.currentTarget
          const data = new FormData(form)
          if (data.get('_gotcha')) return
          const issues = Object.fromEntries(
            fields.map((k) => [k, validate(k, String(data.get(k)))]),
          )
          mark(issues)
          const first = fields.find((k) => issues[k])
          if (first) {
            set('')
            form.querySelector<HTMLElement>('#' + first)?.focus()
            return
          }
          busy.current = true
          set('sending')
          const result = await send(endpoint, data)
          set(result)
          busy.current = false
          if (result === 'accepted') form.reset()
        }}
      >
        <input hidden tabIndex={-1} autoComplete="off" name="_gotcha" />
        {fields.map((k) => {
          const Tag = k === 'message' ? 'textarea' : 'input'
          const issue = errors[k]
          return (
            <div key={k}>
              <label htmlFor={k}>{t[k]}</label>
              <Tag
                id={k}
                required
                name={k}
                autoComplete={k === 'name' || k === 'email' ? k : undefined}
                type={k === 'message' ? undefined : k === 'email' ? 'email' : 'text'}
                readOnly={status === 'sending'}
                aria-invalid={!!issue}
                aria-describedby={issue ? k + '-error' : undefined}
                onChange={() => {
                  if (issue) mark({ ...errors, [k]: undefined })
                  if (status === 'accepted') set('')
                }}
              />
              {issue && (
                <p className="error" id={k + '-error'}>
                  {t[issue]} {issue === 'length' && limits[k]}
                </p>
              )}
            </div>
          )
        })}
        <button className="btn solid" disabled={!endpoint || status === 'sending'}>
          {status === 'sending' ? t.sending : status && status !== 'accepted' ? t.retry : t.send}
          <ArrowUpRight />
        </button>
        {status && status !== 'sending' && (
          <p role="status" className={status === 'accepted' ? 'success' : 'error'}>
            {t[status]}
          </p>
        )}
      </form>
    </div>
  )
}

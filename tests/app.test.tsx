import { it, expect, vi, afterEach } from 'vitest'
import { act, render, screen, fireEvent, within, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { App } from '../src/App'
import { visible } from '../src/hooks/navigation'
import { contact } from '../src/config/contact'
import { site } from '../src/config/site'
import { courses } from '../src/content/courses'
import { ThemeProvider, useText } from '../src/context/preferences'
const button = (name: string | RegExp) => screen.getByRole('button', { name })
const click = (name: string | RegExp) => fireEvent.click(button(name))
const mount = () => render(<App />)
const original = contact.endpoint
afterEach(() => {
  contact.endpoint = original
})
it('follows system changes until a manual preference overrides them', () => {
  const media = Object.assign(new EventTarget(), { matches: true })
  vi.stubGlobal('matchMedia', () => media)
  mount()
  expect(document.documentElement.dataset.theme).toBe('dark')
  media.matches = false
  act(() => {
    media.dispatchEvent(new Event('change'))
  })
  expect(document.documentElement.dataset.theme).toBe('light')
  click('Activar modo oscuro')
  media.matches = true
  act(() => {
    media.dispatchEvent(new Event('change'))
  })
  media.matches = false
  act(() => {
    media.dispatchEvent(new Event('change'))
  })
  expect(document.documentElement.dataset.theme).toBe('dark')
})
it('links all visible sections and navigates', async () => {
  mount()
  const nav = screen.getByRole('navigation')
  expect(screen.getAllByRole('region')).toHaveLength(visible.length)
  for (const s of visible) expect(nav.querySelector('[href="#' + s.id + '"]')).toBeTruthy()
  await userEvent.click(within(nav).getByText('Cursos'))
  await waitFor(() => expect(location.hash).toBe('#cursos'))
  expect(document.activeElement?.id).toBe('cursos')
})
it('removes hidden destinations and keeps one name', () => {
  const rows = visible.splice(0, visible.length, ...visible.filter((s) => s.key === 'experience'))
  try {
    mount()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(site.name)
    for (const a of document.links) if (a.hash) expect(document.querySelector(a.hash)).toBeTruthy()
    expect(screen.queryByText('Casa Patio')).toBeNull()
  } finally {
    visible.splice(0, visible.length, ...rows)
  }
})
it.each(['es', 'en'].flatMap((l) => ['dark', 'light'].map((m) => [l, m])))(
  'persists %s %s',
  (l, m) => {
    const app = mount()
    click(l === 'es' ? 'Español' : 'English')
    click(/Activar|Enable/)
    if (m === 'light') click(/Activar|Enable/)
    app.unmount()
    mount()
    expect(document.documentElement.lang).toBe(l)
    expect(document.documentElement.dataset.theme).toBe(m)
    expect(localStorage.getItem('theme')).toBe(m)
    expect(localStorage.getItem('locale')).toBe(l)
  },
)
it('translates without storage and marks fallback language', () => {
  vi.stubGlobal('localStorage', {
    getItem() {
      throw Error()
    },
    setItem() {
      throw Error()
    },
  })
  function Item() {
    const { show } = useText()
    return <div>{show({ en: 'Original' })}</div>
  }
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
  render(
    <ThemeProvider>
      <Item />
    </ThemeProvider>,
  )
  expect(screen.getByText('Original')).toHaveAttribute('lang', 'en')
  expect(warn).toHaveBeenCalled()
  warn.mockRestore()
  mount()
  click('English')
  expect(document.documentElement.lang).toBe('en')
})
it('opens originals, PDF and image-only course, restores focus', () => {
  const first = courses[0]
  courses.push({ ...first, id: 'test', credential: undefined })
  try {
    mount()
    expect(screen.getAllByText('Ver credencial')).toHaveLength(3)
    const [a, b, c] = screen.getAllByText('Ver credencial')
    for (const [trigger, path] of [
      [a, first.credential!.src],
      [b, courses[1].credential!.src],
      [c, first.thumbnail!.src],
    ] as const) {
      trigger.focus()
      fireEvent.click(trigger)
      const dialog = screen.getByRole('dialog')
      expect(dialog.querySelector('img,iframe')?.getAttribute('src')).toContain(path)
      fireEvent(dialog, new Event('cancel', { cancelable: true }))
      expect(trigger).toHaveFocus()
    }
  } finally {
    courses.pop()
  }
})
it('filters, cycles renders, recovers from failed images and retains selection', () => {
  mount()
  click('Vivienda')
  expect(document.querySelectorAll('.project')).toHaveLength(2)
  click(/Casa Patio.*3 imágenes/)
  const dialog = screen.getByRole('dialog')
  fireEvent.error(within(dialog).getByRole('img'))
  expect(within(dialog).getByRole('alert')).toBeVisible()
  fireEvent.keyDown(dialog, { key: 'ArrowRight' })
  expect(dialog).toHaveTextContent('2 de 2')
  click('Escalera')
  expect(dialog).toHaveTextContent('may')
  expect(within(dialog).queryByText('2 de 2')).toBeNull()
  click('Patio central')
  expect(dialog).toHaveTextContent('1 de 2')
  click('Siguiente')
  click('Cerrar')
  click('English')
  expect(button('Residential')).toHaveAttribute('aria-pressed', 'true')
  click(/Courtyard House.*3 images/)
  expect(screen.getByRole('dialog')).toHaveTextContent('2 of 2')
})
it('disables an unconfigured form and preserves drafts', () => {
  contact.endpoint = ''
  mount()
  expect(button('Enviar mensaje')).toBeDisabled()
  fireEvent.change(screen.getByLabelText('Mensaje'), { target: { value: 'draft' } })
  click('English')
  expect(screen.getByLabelText('Message')).toHaveValue('draft')
})
function form() {
  contact.endpoint = '/mock'
  mount()
  for (const input of screen.getAllByRole('textbox'))
    fireEvent.change(input, {
      target: { value: input.id === 'email' ? 'visitor@example.org' : 'draft' },
    })
  return document.querySelector('form')!
}
it('validates fields before posting', () => {
  form()
  const fetch = vi.fn()
  vi.stubGlobal('fetch', fetch)
  for (const [label, value] of [
    ['Correo electrónico', 'a'],
    ['Nombre', ' '],
    ['Asunto', 'a'.repeat(165)],
  ])
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  click('Enviar mensaje')
  expect(document.querySelectorAll('[aria-invalid=true]')).toHaveLength(3)
  expect(fetch).not.toHaveBeenCalled()
})
it.each([0, 429, 422, 200])(
  'intercepts status %s and blocks duplicate requests',
  async (status) => {
    const post = vi.fn(async () => {
      if (!status) throw Error()
      return new Response(null, { status })
    })
    vi.stubGlobal('fetch', post)
    const el = form()
    fireEvent.submit(el)
    fireEvent.submit(el)
    expect(post).toHaveBeenCalledTimes(1)
    expect(await screen.findByRole('status')).toHaveTextContent(
      (
        { 0: 'conexión', 429: 'Demasiadas', 422: 'rechazó', 200: 'aceptó' } as Record<
          number,
          string
        >
      )[status],
    )
    expect(screen.getByLabelText('Mensaje')).toHaveValue(status === 200 ? '' : 'draft')
  },
)

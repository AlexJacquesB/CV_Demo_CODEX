import { useState } from 'react'
import { site } from './config/site'
import { ThemeProvider, useText } from './context/preferences'
import { Header, Footer } from './components/layout/Frame'
import { About } from './components/sections/About'
import { Experience } from './components/sections/Experience'
import { Courses } from './components/sections/Courses'
import { Work } from './components/sections/Work'
import { Contact } from './components/sections/Contact'
import { link, visible } from './hooks/navigation'
function Page() {
  const { t } = useText()
  const [project, open] = useState('')
  const content = {
    about: <About />,
    experience: <Experience open={open} />,
    courses: <Courses />,
    work: <Work selected={project} open={open} />,
    contact: <Contact />,
  }
  return (
    <>
      <Header />
      <main id="main" className="wrap" tabIndex={-1}>
        {!link('about') && <h1>{site.name}</h1>}
        {visible.map((s, i) => (
          <section key={s.id} id={s.id} tabIndex={-1} aria-labelledby={s.key + '-label'}>
            {s.key !== 'about' && (
              <h2 id={s.key + '-label'}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                {t[s.key]}
              </h2>
            )}
            {content[s.key]}
          </section>
        ))}
      </main>
      <Footer />
    </>
  )
}
export function App() {
  return (
    <ThemeProvider>
      <Page />
    </ThemeProvider>
  )
}

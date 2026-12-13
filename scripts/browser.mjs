/* global window, document, innerWidth, scrollTo, location, getComputedStyle */
import { preview, build } from 'vite'
import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import process from 'node:process'
import console from 'node:console'
import { mkdirSync } from 'node:fs'
mkdirSync('.tmp', { recursive: true })
const browser = await chromium.launch(
  process.env.BROWSER_CHANNEL ? { channel: process.env.BROWSER_CHANNEL } : {},
)
const p = await browser.newPage({
  viewport: { width: 375, height: 812 },
  reducedMotion: 'reduce',
  colorScheme: 'light',
  hasTouch: true,
})
p.setDefaultTimeout(4000)
const errors = []
p.on('pageerror', (err) => errors.push(err.message))
const find = (s) => p.locator(s)
const click = (s) => find(s).first().click()
const key = (k) => p.keyboard.press(k)
const fit = async () =>
  assert(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    JSON.stringify(p.viewportSize()),
  )
async function visit(outDir) {
  const server = await preview({ build: { outDir }, preview: { host: '127.0.0.1' } })
  try {
    const url = server.resolvedUrls.local[0]
    await p.goto(url)
    await p.evaluate(() => document.fonts.ready)
    if (outDir === 'dist') {
      await click('[lang=en][aria-label]')
      await click('.theme')
      await p.reload()
      assert.equal(await find('html').getAttribute('data-theme'), 'dark')
      assert.equal(await find('html').getAttribute('lang'), 'en')
      const session = await p.context().newCDPSession(p)
      await session.send('Emulation.setPageScaleFactor', { pageScaleFactor: 2 })
      assert.equal(await p.evaluate(() => window.visualViewport.scale), 2)
      await fit()
      await session.send('Emulation.setPageScaleFactor', { pageScaleFactor: 1 })
      await click('.menu')
      await key('Escape')
      assert(await find('.menu').evaluate((e) => document.activeElement === e))
      await click('.menu')
      await click('nav a[href="#cursos"]')
      await click('.thumb')
      await find('.stage img').evaluate((e) => e.decode())
      assert.equal(await find('.stage img').evaluate((e) => e.naturalWidth), 1600)
      await click('[aria-label="Zoom in"]')
      await key('Escape')
      assert(await find('.thumb').evaluate((e) => document.activeElement === e))
      await find('.course .text-link').nth(1).click()
      assert(await find('dialog a').isVisible())
      await click('.dialog-head button')
      await click('#mi-trabajo .filters button:nth-child(2)')
      assert.equal(await find('.project').count(), 2)
      await click('.project')
      await key('ArrowRight')
      assert.match(await find('.controls').innerText(), /2 of 2/)
      await click('.notes button:nth-child(2)')
      assert.match(await find('.notes').innerText(), /MAY 2025/i)
      assert.match(await find('.notes').innerText(), /raking light/)
      await click('.notes button')
      assert.match(await find('.controls').innerText(), /1 of 2/)
      await find('.stage').dispatchEvent('touchstart', {
        touches: [{ identifier: 1, clientX: 200, clientY: 20 }],
      })
      await find('.stage').dispatchEvent('touchend', {
        changedTouches: [{ identifier: 1, clientX: 30, clientY: 22 }],
      })
      assert.match(await find('.controls').innerText(), /2 of 2/)
      await key('Escape')
      await find('#message').fill('draft')
      await click('[aria-label=Español]')
      assert.equal(await find('#message').inputValue(), 'draft')
      await click('.project')
      assert.match(await find('.controls').innerText(), /2 de 2/)
      await key('Escape')
      for (const width of [320, 375, 425, 768, 1024, 1280, 1440, 1920, 844, 640]) {
        await p.setViewportSize({ width, height: width === 844 ? 390 : width === 640 ? 360 : 850 })
        for (const lang of ['en', 'es'])
          for (const theme of ['dark', 'light']) {
            await click('.prefs [lang=' + lang + ']')
            if ((await find('html').getAttribute('data-theme')) !== theme) await click('.theme')
            await fit()
            if (width < 940) {
              await click('.menu')
              await fit()
              await key('Escape')
            }
            await click('.project')
            await fit()
            await key('Escape')
            await click('.thumb')
            await fit()
            await key('Escape')
            await find('#message').scrollIntoViewIfNeeded()
            await fit()
            if ([375, 1440].includes(width)) {
              await p.evaluate(() => scrollTo(0, 0))
              await p.screenshot({ path: '.tmp/' + width + lang + theme + '.png', fullPage: true })
            }
          }
        console.log('OK', width)
      }
      await p.goto(url + '#experiencia')
      await p.reload()
      await p.waitForFunction(
        () => document.querySelector('nav [aria-current]')?.hash === '#experiencia',
      )
      await click('.menu')
      await click('[href="#cursos"]')
      await p.goBack()
      await p.waitForFunction(() => location.hash === '#experiencia')
      await p.goForward()
      await p.waitForFunction(() => location.hash === '#cursos')
    } else {
      assert.equal(await find('.course').count(), 4)
      await p.setViewportSize({ width: 320, height: 640 })
      for (const lang of ['en', 'es']) {
        await click('.prefs [lang=' + lang + ']')
        await fit()
      }
      for (let i = 0; i < 2; i++) {
        await fit()
        assert.equal(
          await find('html').evaluate((e) =>
            getComputedStyle(e).getPropertyValue('--accent').trim(),
          ),
          '#967140',
        )
        await click('.theme')
      }
      let calls = 0
      await p.route('**/mock', (route) =>
        ++calls === 1 ? route.abort() : route.fulfill({ status: 200, json: { ok: true } }),
      )
      for (const field of ['name', 'email', 'subject', 'message'])
        await find('#' + field).fill(field === 'email' ? 'test@example.org' : 'demo')
      await click('form button')
      await find('form .error').waitFor()
      assert.equal(await find('#message').inputValue(), 'demo')
      await click('form button')
      await find('form .success').waitFor()
      assert.equal(calls, 2)
    }
  } finally {
    server.httpServer.close()
  }
}
try {
  await visit('dist')
  process.env.VITE_CONTACT_ENDPOINT = '/mock'
  const outDir = '.tmp/variant'
  await build({
    logLevel: 'error',
    build: { outDir },
    plugins: [
      {
        name: 'sample-edit',
        enforce: 'pre',
        transform(code, id) {
          if (id.endsWith('/content/courses.ts'))
            return (
              code +
              "\ncourses.push({...courses[2],id:'additional',title:t('Estudio de representación arquitectónica y de expresión gráfica avanzada','Advanced architectural representation and visual communication studies')})"
            )
          if (id.endsWith('/styles/theme.css'))
            return code + '\n:root,:root[data-theme=dark]{--accent:#967140}'
        },
      },
    ],
  })
  await visit(outDir)
  assert.deepEqual(errors, [])
  console.log('Browser checks passed')
} finally {
  await browser.close()
}

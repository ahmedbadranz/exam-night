/**
 * Online-only / fresh-load test.
 *
 * The site must not keep a service worker or offline caches, so every visit
 * fetches the latest deployed build. Also verifies the self-destructing
 * public/sw.js is present to clean up returning visitors.
 *
 * Run with the preview server on port 4173:
 *   node tools/pwa-test.mjs
 */
import puppeteer from 'puppeteer-core'

const URL = 'http://localhost:4173/'
const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu'],
})
const page = await browser.newPage()
await page.setViewport({ width: 1280, height: 900 })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const errors = []
const documentRequests = []
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message))
page.on('console', (m) => m.type() === 'error' && errors.push('CONSOLE: ' + m.text()))
page.on('request', (req) => {
  if (req.resourceType() === 'document') documentRequests.push(req.url())
})

let failures = 0
function check(name, ok, detail = '') {
  if (!ok) failures++
  console.log(`${ok ? 'PASS' : 'FAIL'}: ${name}${detail ? ` — ${detail}` : ''}`)
}

await page.goto(URL, { waitUntil: 'networkidle0' })
await sleep(700)

const state = await page.evaluate(async () => ({
  controller: Boolean(navigator.serviceWorker.controller),
  registration: Boolean(await navigator.serviceWorker.getRegistration()),
  cacheNames: await caches.keys(),
  hasRegisterScript: [...document.scripts].some((s) => /registerSW/.test(s.src)),
  manifest: Boolean(document.querySelector('link[rel="manifest"]')),
  cacheMeta: document.querySelector('meta[http-equiv="Cache-Control"]')?.getAttribute('content') ?? null,
}))
console.log('STATE:', JSON.stringify(state))

check('page is not controlled by a service worker', state.controller === false)
check('no service worker registration is created', state.registration === false)
check('no Cache Storage buckets are created', state.cacheNames.length === 0, JSON.stringify(state.cacheNames))
check('no registerSW script is loaded', state.hasRegisterScript === false)
check('no installable manifest/offline bundle is advertised', state.manifest === false)
check('cache-control meta tag is present', Boolean(state.cacheMeta), state.cacheMeta ?? 'missing')

const selfDestruct = await page.evaluate(async () => {
  const res = await fetch('./sw.js')
  return { ok: res.ok, text: await res.text() }
})
console.log('SW.JS:', JSON.stringify({ ok: selfDestruct.ok, hasUnregister: selfDestruct.text.includes('unregister') }))
check('self-destructing sw.js is deployed', selfDestruct.ok && selfDestruct.text.includes('unregister'))

// A normal refresh must go to the network for the document again.
const beforeReload = documentRequests.length
await page.reload({ waitUntil: 'networkidle0' })
await sleep(400)
check('reload fetches the document from the network', documentRequests.length > beforeReload)

console.log('ERRORS:', errors.length ? errors : 'none')
await browser.close()
process.exit(failures === 0 && errors.length === 0 ? 0 : 1)

/**
 * End-to-end analytics test.
 *
 * Verifies the GTM initial page_view + the hidden same-origin gtag bridge:
 * SPA page views, custom events, shared client/session ids, no duplicate
 * automatic hits, and that the app still works when analytics is blocked.
 *
 * GA collect requests are intercepted and answered with 204 locally so the
 * test never sends fake traffic to the real GA4 property.
 *
 * Run with the preview server on port 4173:
 *   node tools/analytics-test.mjs
 */
import puppeteer from 'puppeteer-core'

const BASE = 'http://localhost:4173/#'
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

let failures = 0
function check(name, ok, detail = '') {
  if (!ok) failures++
  console.log(`${ok ? 'PASS' : 'FAIL'}: ${name}${detail ? ` — ${detail}` : ''}`)
}

function parseCollect(url, postData) {
  const q = new URL(url).searchParams
  const base = {
    dl: q.get('dl'),
    dt: q.get('dt'),
    cid: q.get('cid'),
    sid: q.get('sid'),
    s: q.get('_s'),
    tid: q.get('tid'),
  }
  const extract = (p) => {
    const params = {}
    for (const [k, v] of p) {
      if (k.startsWith('ep.')) params[k.slice(3)] = v
      else if (k.startsWith('epn.')) params[k.slice(4)] = Number(v)
    }
    return params
  }
  if (postData) {
    const rows = []
    for (const line of postData.split(/\r?\n/)) {
      if (!line.trim()) continue
      const p = new URLSearchParams(line)
      const en = p.get('en')
      if (!en) continue
      rows.push({
        method: 'POST',
        ...base,
        dl: p.get('dl') ?? base.dl,
        dt: p.get('dt') ?? base.dt,
        cid: p.get('cid') ?? base.cid,
        sid: p.get('sid') ?? base.sid,
        s: p.get('_s') ?? base.s,
        event: en,
        params: extract(p),
      })
    }
    return rows
  }
  const en = q.get('en')
  return en ? [{ method: 'GET', ...base, event: en, params: extract(q) }] : []
}

function makeCollector() {
  const hits = []
  const t0 = Date.now()
  return {
    hits,
    record(url, postData) {
      for (const row of parseCollect(url, postData)) {
        const hit = { t: Date.now() - t0, ...row }
        hits.push(hit)
      }
    },
  }
}

const TRACKED_EVENTS = new Set([
  'page_view',
  'chapter_tab_view',
  'explanation_language_change',
  'chapter_complete',
  'chapter_uncomplete',
  'quiz_start',
  'quiz_resume',
  'quiz_answer',
  'quiz_complete',
  'quiz_hint_shown',
  'essay_model_answer_reveal',
  'essay_self_mark',
  'flashcards_shuffle',
  'flashcard_flip',
  'flashcard_mark',
  'flashcards_complete',
  'flashcards_restart',
  'search',
  'search_result_click',
  'tool_open',
  'matrix_size_change',
  'base_converter_base_change',
  'truth_gate_change',
  'pomodoro_preset_select',
  'pomodoro_start',
  'pomodoro_resume',
  'pomodoro_pause',
  'pomodoro_reset',
  'pomodoro_complete',
  'schedule_download',
  'schedule_pdf_open',
  'progress_reset',
  'language_change',
  'theme_change',
])

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu'],
})

/* ============================================================
   Page 1 — normal analytics path
   ============================================================ */
const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 1000 })
const errors = []
const pageErrors = []
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message))
page.on('console', (m) => {
  if (m.type() !== 'error') return
  const text = m.text()
  if (/google-analytics|googletagmanager|ERR_FAILED|Failed to load resource/.test(text)) return
  errors.push('CONSOLE: ' + text)
})

const collector = makeCollector()
const hits = collector.hits

await page.setRequestInterception(true)
page.on('request', (req) => {
  const url = req.url()
  if (/google-analytics\.com\/g\/collect/.test(url)) {
    collector.record(url, req.postData())
    req
      .respond({
        status: 204,
        contentType: 'text/plain',
        headers: { 'access-control-allow-origin': '*' },
        body: '',
      })
      .catch(() => {})
    return
  }
  req.continue().catch(() => {})
})

await page.evaluateOnNewDocument(() => {
  try {
    if (window.top !== window) return
    localStorage.clear()
    localStorage.setItem('exam-night:lang', 'en')
    localStorage.setItem('exam-night:theme', 'light')
  } catch {
    // ignore
  }
})

async function waitForEntity(predicate, timeout = 12000) {
  const start = Date.now()
  while (Date.now() - start < timeout) {
    const found = hits.find(predicate)
    if (found) return found
    await sleep(100)
  }
  return null
}

async function waitFor(predicate, timeout = 12000) {
  const start = Date.now()
  while (Date.now() - start < timeout) {
    if (predicate()) return true
    await sleep(100)
  }
  return false
}

async function waitForText(text, timeout = 8000) {
  try {
    await page.waitForFunction(
      (t) => (document.body?.innerText ?? '').includes(t),
      { timeout },
      text,
    )
    return true
  } catch {
    return false
  }
}

async function setHash(hash) {
  await page.evaluate((h) => {
    location.hash = h
  }, hash)
  await sleep(180)
}

async function clickButton(text, { exact = true, scope = 'main', timeout = 3000 } = {}) {
  const start = Date.now()
  while (Date.now() - start < timeout) {
    const res = await page.evaluate(
      (text, exact, scope) => {
        const root = scope === 'main' ? document.querySelector('main') : document
        const norm = (s) => (s || '').replace(/\s+/g, ' ').trim()
        const btn = [...(root?.querySelectorAll('button') ?? [])].find((b) =>
          exact ? norm(b.textContent) === text : norm(b.textContent).includes(text),
        )
        if (!btn) return false
        btn.click()
        return true
      },
      text,
      exact,
      scope,
    )
    if (res) {
      await sleep(90)
      return true
    }
    await sleep(100)
  }
  check(`button "${text}" found`, false)
  return false
}

async function answerCurrentQuizQuestion(tryHint) {
  return page.evaluate(async (tryHint) => {
    const tick = () => new Promise((r) => setTimeout(r, 25))
    const norm = (s) => (s || '').replace(/\s+/g, ' ').trim()
    const buttons = () => [...document.querySelectorAll('main button')]
    const find = (label) => buttons().find((b) => norm(b.textContent) === label)
    let hintClicked = false
    if (tryHint) {
      const hint = find('Show Arabic hint')
      if (hint) {
        hint.click()
        hintClicked = true
        await tick()
      }
    }
    const opt = document.querySelector('main section.surface-raised div[dir="ltr"].grid > button')
    if (opt) {
      opt.click()
      await tick()
    } else {
      const reveal = find('Show model answer')
      if (!reveal) return { ok: false, hintClicked, reason: 'no option or essay reveal' }
      reveal.click()
      await tick()
      const self = find('I answered it correctly')
      if (!self) return { ok: false, hintClicked, reason: 'no essay self-mark button' }
      self.click()
      await tick()
    }
    const checkBtn = find('Check answer')
    if (!checkBtn || checkBtn.disabled) return { ok: false, hintClicked, reason: 'no enabled check button' }
    checkBtn.click()
    await tick()
    return { ok: true, hintClicked }
  }, tryHint)
}

async function advanceQuiz() {
  return page.evaluate(async () => {
    const tick = () => new Promise((r) => setTimeout(r, 30))
    const norm = (s) => (s || '').replace(/\s+/g, ' ').trim()
    const next = [...document.querySelectorAll('main button')].find((b) =>
      ['Next', 'Finish'].includes(norm(b.textContent)),
    )
    if (!next) return { ok: false, reason: 'no next/finish button' }
    next.click()
    await tick()
    return { ok: true, finished: (document.body.innerText ?? '').includes('Quiz complete') }
  })
}

async function preventDefaultClick(selector) {
  return page.evaluate((sel) => {
    const el = document.querySelector(sel)
    if (!el) return false
    el.addEventListener('click', (e) => e.preventDefault(), { once: true, capture: true })
    el.click()
    return true
  }, selector)
}

/* ---------- 1. Initial load: GTM only, no bridge duplicates ---------- */
await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' })
const initialPv = await waitForEntity((h) => h.event === 'page_view', 12000)
check('initial GTM page_view arrives', !!initialPv, initialPv ? `${initialPv.dl} / ${initialPv.dt}` : 'none')

const bridgeInfo = await page.evaluate(() => {
  const f = document.querySelector('iframe[data-ga-bridge]')
  return f
    ? {
        src: f.src,
        display: getComputedStyle(f).display,
        ariaHidden: f.getAttribute('aria-hidden'),
        tabIndex: f.tabIndex,
      }
    : null
})
check('hidden analytics bridge iframe exists', !!bridgeInfo && bridgeInfo.display === 'none', JSON.stringify(bridgeInfo))
check('bridge iframe points at analytics-bridge.html', !!bridgeInfo?.src.endsWith('/analytics-bridge.html'), bridgeInfo?.src ?? '')

let gaDisabled = null
for (let i = 0; i < 40; i++) {
  gaDisabled = await page.evaluate(() => {
    const f = document.querySelector('iframe[data-ga-bridge]')
    try {
      return f?.contentWindow?.['ga-disable-G-7BHNW4WKES'] ?? null
    } catch {
      return 'cross-origin'
    }
  })
  if (gaDisabled === false) break
  await sleep(250)
}
check('bridge disabled GA during boot, then enabled it', gaDisabled === false, String(gaDisabled))

// Diagnostic only: log what the parent actually relays into the bridge iframe
// so missing GA collect hits can be traced to the bridge vs gtag batching.
const bridgeFrame = page.frames().find((f) => f.url().includes('analytics-bridge'))
if (bridgeFrame) {
  await bridgeFrame.evaluate(() => {
    window.__gaBridgeLog = []
    window.addEventListener('message', (e) => {
      if (e.data && e.data.type === 'exam-night:ga-event') {
        window.__gaBridgeLog.push({ name: e.data.name, params: e.data.params })
      }
    })
  })
}

// Give the bridge plenty of time after enabling; it must not emit its own hits.
await sleep(2800)
check('initial load sends exactly one page_view', hits.filter((h) => h.event === 'page_view').length === 1, String(hits.length))
check(
  'bridge never sends hits identified as the helper page',
  !hits.some((h) => (h.dt ?? '').includes('Analytics bridge') || (h.dl ?? '').includes('analytics-bridge.html')),
)
check('home document title is set', (await page.title()) === 'Exam Night — Study Hub', await page.title())
const cookieStr = await page.evaluate(() => document.cookie)
check('GA cookies are present', cookieStr.includes('_ga=') && cookieStr.includes('_ga_7BHNW4WKES='))

/* ---------- 2. Chapter page + interactions ---------- */
await setHash('#/subject/data-structure/chapter/bst')
check('chapter page renders', await waitForText('Binary Search Trees'))
await page.waitForFunction(() => document.title.includes('Binary Search Trees'), { timeout: 4000 }).catch(() => {})
check(
  'chapter page title is meaningful',
  (await page.title()) === 'Binary Search Trees · Data Structures — Exam Night',
  await page.title(),
)

const langSwitchClicked = await page.evaluate(() => {
  const group = document.querySelector('[role="group"][aria-label="Explanation language"]')
  const btn = [...(group?.querySelectorAll('button') ?? [])].find((b) => b.textContent?.trim() === 'Arabic')
  if (!btn) return false
  btn.click()
  return true
})
check('explanation language button clicked', langSwitchClicked)
await sleep(120)
await clickButton('Key terms', { exact: false })
await clickButton('Mark as complete')
await waitForText('Completed')

/* ---------- 3. Quiz: start, hint, answer, resume, finish ---------- */
await setHash('#/subject/data-structure/chapter/bst/quiz')
check('quiz start screen renders', await waitForText('Practice mode'))
await clickButton('Practice mode', { exact: false })
check('practice quiz starts', await waitForText('Question 1 of 9'))
let hintClicks = 0

const firstAnswer = await answerCurrentQuizQuestion(true)
if (firstAnswer.hintClicked) hintClicks++
check('quiz Q1 answered', firstAnswer.ok, JSON.stringify(firstAnswer))
const firstAdvance = await advanceQuiz()
check('quiz advances to Q2', firstAdvance.ok && !firstAdvance.finished && (await waitForText('Question 2 of 9')), JSON.stringify(firstAdvance))

// Leave mid-quiz and come back: resume must be tracked separately from start.
await setHash('#/subject/data-structure/chapter/bst')
await waitForText('Binary Search Trees')
await setHash('#/subject/data-structure/chapter/bst/quiz')
check('resume card is shown', await waitForText('Resume practice'))
await clickButton('Resume practice', { exact: false })
check('resume continues at Q2', await waitForText('Question 2 of 9'))

let quizFinished = false
for (let i = 0; i < 10 && !quizFinished; i++) {
  const ans = await answerCurrentQuizQuestion(true)
  if (ans.hintClicked) hintClicks++
  if (!ans.ok) {
    check(`quiz solve step ${i + 2}`, false, JSON.stringify(ans))
    break
  }
  const adv = await advanceQuiz()
  if (!adv.ok) {
    check(`quiz advance step ${i + 2}`, false, JSON.stringify(adv))
    break
  }
  quizFinished = adv.finished
  await sleep(25)
}
check('quiz reaches results screen', quizFinished && (await waitForText('Quiz complete')))

/* ---------- 4. Flashcards: shuffle, flip, mark, complete, restart ---------- */
await setHash('#/subject/data-structure/chapter/overview/flashcards')
check('flashcards page renders', await waitForText('Card 1 of 4'))
await clickButton('Shuffle')
const cardResults = ['known', 'review', 'known', 'review']
let cardsDone = true
for (const result of cardResults) {
  const flipped = await page.evaluate(() => {
    const card = document.querySelector('.flashcard')
    if (!card) return false
    card.click()
    return true
  })
  if (!flipped) {
    cardsDone = false
    break
  }
  await sleep(80)
  const marked = await clickButton(result === 'known' ? 'I knew it' : 'Review again')
  if (!marked) {
    cardsDone = false
    break
  }
}
check('all flashcards reviewed', cardsDone && (await waitForText('You reviewed every card.')))
await clickButton('Try again')
check('flashcards restart to first card', await waitForText('Card 1 of 4'))

/* ---------- 5. Search + result click ---------- */
await setHash('#/search')
const searchInputReady = await page
  .waitForSelector('main form input', { timeout: 4000 })
  .then(() => true)
  .catch(() => false)
check('search page renders', searchInputReady)
await page.click('main form input')
await page.type('main form input', 'stack')
await clickButton('Search')
const hasResults = await page
  .waitForFunction(
    () => [...document.querySelectorAll('main a.surface')].some((a) => a.getAttribute('href')?.includes('/subject/')),
    { timeout: 5000 },
  )
  .then(() => true)
  .catch(() => false)
check('search returns results', hasResults)
const firstResult = await page.evaluate(() => {
  const a = [...document.querySelectorAll('main a.surface')].find((x) => x.getAttribute('href')?.includes('/subject/'))
  if (!a) return null
  const href = a.getAttribute('href') ?? ''
  const text = (a.textContent ?? '').replace(/\s+/g, ' ').trim().slice(0, 80)
  a.click()
  return { href, text }
})
check('first search result clicked', !!firstResult, firstResult?.href ?? '')
await page.waitForFunction(() => !location.hash.startsWith('#/search'), { timeout: 4000 }).catch(() => {})
await sleep(200)

/* ---------- 6. Tools + Pomodoro ---------- */
await setHash('#/tools')
check('tools page renders', await waitForText('Matrix calculator'))
await clickButton('3×3')
await clickButton('Focus timer')
check('pomodoro tool opens', await waitForText('Open-ended'))
await clickButton('Open-ended')
await clickButton('Start')
await sleep(1150)
await clickButton('Pause')
await clickButton('Reset')
await clickButton('50 min')
await clickButton('Start')
await sleep(160)
await clickButton('Pause')

/* ---------- 7. Schedule download / open ---------- */
await setHash('#/')
await page.waitForSelector('main a[download]', { timeout: 4000 })
const homeDl = await preventDefaultClick('main a[download]')
check('home schedule download clicked', homeDl)
await sleep(120)

await setHash('#/schedule')
check('schedule page renders', await waitForText('Download PDF'))
await page.waitForSelector('main a[download]', { timeout: 4000 })
const scheduleDl = await preventDefaultClick('main a[download]')
await sleep(120)
const scheduleOpen = await preventDefaultClick('main a[target="_blank"]')
check('schedule download and open clicked', scheduleDl && scheduleOpen)

/* ---------- 8. Progress reset (dialog auto-accepted) ---------- */
const dialogs = []
page.on('dialog', async (d) => {
  dialogs.push(d.message())
  await d.accept()
})
await setHash('#/progress')
check('progress page renders', await waitForText('Reset progress'))
await clickButton('Reset progress')
check('reset confirmation shown and accepted', dialogs.length === 1, JSON.stringify(dialogs))
await sleep(150)

/* ---------- 9. Topbar language + theme toggles ---------- */
const clickedLangAr = await page.evaluate(() => {
  const btn = [...document.querySelectorAll('header button')].find(
    (b) => b.offsetParent !== null && b.getAttribute('aria-label') === 'Language',
  )
  if (!btn) return false
  btn.click()
  return true
})
await page.waitForFunction(() => document.documentElement.dir === 'rtl', { timeout: 3000 }).catch(() => {})
const clickedTheme = await page.evaluate(() => {
  const btn = [...document.querySelectorAll('header button')].find(
    (b) =>
      b.offsetParent !== null &&
      !(b.textContent ?? '').trim() &&
      b.getAttribute('aria-label') !== 'Open menu',
  )
  if (!btn) return false
  btn.click()
  return true
})
await sleep(150)
const clickedLangEn = await page.evaluate(() => {
  const btn = [...document.querySelectorAll('header button')].find(
    (b) => b.offsetParent !== null && (b.textContent ?? '').trim() === 'EN',
  )
  if (!btn) return false
  btn.click()
  return true
})
await page.waitForFunction(() => document.documentElement.dir === 'ltr', { timeout: 3000 }).catch(() => {})
check('topbar language/theme toggles clicked', clickedLangAr && clickedTheme && clickedLangEn, `${clickedLangAr}/${clickedTheme}/${clickedLangEn}`)

/* ---------- 10. Wait for batched GA4 requests and assert ---------- */
// Expected hits per event name. The bridge throttles bursts so gtag.js never
// drops events at its 20-events-per-batch limit, so late events may arrive a
// few seconds after they were triggered.
const expectedCounts = {
  page_view: 13,
  explanation_language_change: 1,
  chapter_tab_view: 1,
  chapter_complete: 1,
  quiz_start: 1,
  quiz_resume: 1,
  quiz_answer: 9,
  quiz_hint_shown: hintClicks,
  quiz_complete: 1,
  flashcards_shuffle: 1,
  flashcard_flip: 4,
  flashcard_mark: 4,
  flashcards_complete: 1,
  flashcards_restart: 1,
  search: 1,
  search_result_click: 1,
  tool_open: 2,
  matrix_size_change: 1,
  pomodoro_preset_select: 2,
  pomodoro_start: 2,
  pomodoro_pause: 2,
  pomodoro_reset: 1,
  schedule_download: 2,
  schedule_pdf_open: 1,
  progress_reset: 1,
  language_change: 2,
  theme_change: 1,
}
const expectedTotal = Object.values(expectedCounts).reduce((a, b) => a + b, 0)
function receivedCounts() {
  const counts = {}
  for (const h of hits) counts[h.event] = (counts[h.event] ?? 0) + 1
  return counts
}
const finalArrived = await waitFor(
  () => Object.entries(expectedCounts).every(([name, n]) => (receivedCounts()[name] ?? 0) >= n),
  45000,
)
check(
  'all expected analytics hits delivered',
  finalArrived,
  `hits: ${hits.length} (expected tracked events: ${expectedTotal})`,
)
if (!finalArrived) {
  const counts = receivedCounts()
  const missing = Object.entries(expectedCounts)
    .filter(([name, n]) => (counts[name] ?? 0) < n)
    .map(([name, n]) => `${name} ${counts[name] ?? 0}/${n}`)
  console.log('DIAG: missing expected events:', JSON.stringify(missing))
}
await sleep(500)

const bridgeLog = bridgeFrame ? await bridgeFrame.evaluate(() => window.__gaBridgeLog ?? []) : []
function countBy(list, pick) {
  const map = {}
  for (const item of list) {
    const key = pick(item)
    map[key] = (map[key] ?? 0) + 1
  }
  return map
}
const sentCounts = countBy(bridgeLog, (m) => `${m.name}|${m.params?.page_location ?? ''}|${m.params?.preset ?? ''}|${m.params?.tool ?? ''}`)
const hitCounts = countBy(pageViewsToCount(), (h) => `${h.event}|${h.dl ?? ''}|${h.params?.preset ?? ''}|${h.params?.tool ?? ''}`)
function pageViewsToCount() {
  // Exclude the initial GTM page_view, every other hit came through the bridge.
  return hits.slice(1)
}
if (bridgeLog.length) {
  const missing = []
  for (const [key, n] of Object.entries(sentCounts)) {
    const got = hitCounts[key] ?? 0
    for (let i = got; i < n; i++) missing.push(key)
  }
  if (missing.length) console.log('DIAG: relayed to bridge but missing from GA collect:', JSON.stringify(missing))
}

const named = (name) => hits.filter((h) => h.event === name)
const str = (v) => (v === undefined || v === null ? '' : String(v))
const num = (v) => (typeof v === 'number' ? v : Number(v))
const bool = (v) => v === true || v === 'true' || v === '1' || v === 1
function param(h, key) {
  if (key === 'page_title') return h?.dt ?? h?.params?.page_title
  if (key === 'page_location') return h?.dl ?? h?.params?.page_location
  return h?.params?.[key]
}
function hasParams(h, expected) {
  if (!h) return false
  return Object.entries(expected).every(([k, v]) => {
    const actual = param(h, k)
    if (typeof v === 'boolean') return bool(actual) === v
    if (typeof v === 'number') return num(actual) === v
    return str(actual) === v
  })
}

const pageViews = named('page_view')
check('exactly 13 page_views (1 GTM initial + 12 SPA routes)', pageViews.length === 13, `got ${pageViews.length}: ${pageViews.map((h) => h.dl).join(', ')}`)

const chapterPvs = pageViews.filter((h) => param(h, 'route_path') === '/subject/data-structure/chapter/bst')
check('chapter page_view sent twice with metadata', chapterPvs.length === 2 && chapterPvs.every((h) => hasParams(h, {
  page_title: 'Binary Search Trees · Data Structures — Exam Night',
  content_group: 'chapter',
  subject_id: 'data-structure',
  chapter_id: 'bst',
  ui_language: 'en',
}) && str(h.dl).includes('#/subject/data-structure/chapter/bst')), JSON.stringify(chapterPvs.map((h) => ({ dl: h.dl, dt: h.dt, params: h.params }))))

const quizPvs = pageViews.filter((h) => param(h, 'route_path') === '/subject/data-structure/chapter/bst/quiz')
check('quiz page_views sent twice with metadata', quizPvs.length === 2 && quizPvs.every((h) => hasParams(h, {
  page_title: 'Quiz · Binary Search Trees — Exam Night',
  content_group: 'quiz',
  subject_id: 'data-structure',
  chapter_id: 'bst',
})), JSON.stringify(quizPvs.map((h) => ({ dl: h.dl, dt: h.dt, params: h.params }))))

const flashPv = pageViews.find((h) => param(h, 'route_path') === '/subject/data-structure/chapter/overview/flashcards')
check('flashcards page_view has metadata', hasParams(flashPv, {
  page_title: 'Flashcards · Overview in Data Structures — Exam Night',
  content_group: 'flashcards',
  subject_id: 'data-structure',
  chapter_id: 'overview',
}), JSON.stringify(flashPv?.params ?? {}))

const searchPvs = pageViews.filter((h) => param(h, 'route_path') === '/search')
check(
  'search page_views for clean page and query',
  searchPvs.length === 2 &&
    searchPvs.some((h) => str(h.dl).endsWith('#/search') && hasParams(h, { content_group: 'search' })) &&
    searchPvs.some((h) => str(h.dl).includes('#/search?q=stack') && hasParams(h, { content_group: 'search' })),
  JSON.stringify(searchPvs.map((h) => h.dl)),
)

const toolsPv = pageViews.find((h) => param(h, 'route_path') === '/tools')
check('tools page_view has metadata', hasParams(toolsPv, { content_group: 'tools', page_title: 'Study Tools — Exam Night' }), JSON.stringify(toolsPv?.params ?? {}))
const homePv = pageViews.find((h) => param(h, 'route_path') === '/')
check('SPA home page_view has metadata', hasParams(homePv, { content_group: 'home', page_title: 'Exam Night — Study Hub' }), JSON.stringify(homePv?.params ?? {}))
const schedulePv = pageViews.find((h) => param(h, 'route_path') === '/schedule')
check('schedule page_view has metadata', hasParams(schedulePv, { content_group: 'schedule' }), JSON.stringify(schedulePv?.params ?? {}))
const progressPv = pageViews.find((h) => param(h, 'route_path') === '/progress')
check('progress page_view has metadata', hasParams(progressPv, { content_group: 'progress' }), JSON.stringify(progressPv?.params ?? {}))

// Chapter events
check('chapter_tab_view tracked', named('chapter_tab_view').length === 1 && hasParams(named('chapter_tab_view')[0], {
  subject_id: 'data-structure',
  chapter_id: 'bst',
  tab: 'terms',
}), JSON.stringify(named('chapter_tab_view').map((h) => h.params)))
check('explanation_language_change tracked', named('explanation_language_change').length === 1 && hasParams(named('explanation_language_change')[0], {
  subject_id: 'data-structure',
  chapter_id: 'bst',
  explanation_language: 'ar',
}))
check('chapter_complete tracked, uncomplete not', named('chapter_complete').length === 1 && hasParams(named('chapter_complete')[0], {
  subject_id: 'data-structure',
  chapter_id: 'bst',
}) && named('chapter_uncomplete').length === 0)

// Quiz events
const quizStarts = named('quiz_start')
const quizResumes = named('quiz_resume')
const quizAnswers = named('quiz_answer')
const quizCompletes = named('quiz_complete')
check('quiz_start tracked once with practice metadata', quizStarts.length === 1 && hasParams(quizStarts[0], {
  subject_id: 'data-structure',
  chapter_id: 'bst',
  mode: 'practice',
  question_count: 9,
  start_source: 'start',
}), JSON.stringify(quizStarts.map((h) => h.params)))
check('quiz_resume tracked separately', quizResumes.length === 1 && hasParams(quizResumes[0], {
  subject_id: 'data-structure',
  chapter_id: 'bst',
  question_index: 2,
  question_count: 9,
  answered_count: 1,
}), JSON.stringify(quizResumes.map((h) => h.params)))
const answerIndexes = quizAnswers.map((h) => num(param(h, 'question_index'))).sort((a, b) => a - b)
check(
  'quiz_answer tracked for all 9 questions',
  quizAnswers.length === 9 &&
    answerIndexes.join(',') === '1,2,3,4,5,6,7,8,9' &&
    quizAnswers.every((h) => hasParams(h, { subject_id: 'data-structure', chapter_id: 'bst', mode: 'practice', total_questions: 9 }) && ['mcq', 'tf', 'essay'].includes(str(param(h, 'question_type'))) && ['easy', 'medium', 'hard'].includes(str(param(h, 'difficulty'))) && typeof param(h, 'question_id') === 'string' && ['true', 'false'].includes(str(param(h, 'correct')))),
  JSON.stringify(quizAnswers.slice(0, 2).map((h) => h.params)),
)
const correctAnswers = quizAnswers.filter((h) => bool(param(h, 'correct'))).length
check('quiz_complete tracked once with computed stats', quizCompletes.length === 1 && hasParams(quizCompletes[0], {
  subject_id: 'data-structure',
  chapter_id: 'bst',
  mode: 'practice',
  score: correctAnswers,
  total_questions: 9,
  answered: 9,
  accuracy_percent: Math.round((correctAnswers / 9) * 100),
  completion_reason: 'finished',
}) && num(param(quizCompletes[0], 'duration_seconds')) >= 0, JSON.stringify(quizCompletes.map((h) => h.params)))
const hintEvents = named('quiz_hint_shown')
if (hintClicks > 0) {
  check('quiz_hint_shown tracked whenever hint opened', hintEvents.length === hintClicks && hintEvents.every((h) => hasParams(h, {
    subject_id: 'data-structure',
    chapter_id: 'bst',
    mode: 'practice',
  })), `${hintEvents.length}/${hintClicks}`)
} else {
  console.log('INFO: no hint button appeared in the BST quiz; quiz_hint_shown not exercised')
}

// Flashcards
const flips = named('flashcard_flip')
const marks = named('flashcard_mark')
const flComplete = named('flashcards_complete')
check('flashcards_shuffle tracked', named('flashcards_shuffle').length === 1 && hasParams(named('flashcards_shuffle')[0], {
  subject_id: 'data-structure',
  chapter_id: 'overview',
  total_cards: 4,
}))
check('flashcard_flip tracked for all 4 cards', flips.length === 4 && flips.every((h) => hasParams(h, {
  subject_id: 'data-structure',
  chapter_id: 'overview',
  total_cards: 4,
}) && num(param(h, 'card_index')) >= 1 && num(param(h, 'card_index')) <= 4), `${flips.length}`)
check('flashcard_mark tracked with results', marks.length === 4 && marks.filter((h) => str(param(h, 'result')) === 'known').length === 2 && marks.filter((h) => str(param(h, 'result')) === 'review').length === 2 && marks.every((h) => hasParams(h, {
  subject_id: 'data-structure',
  chapter_id: 'overview',
})), JSON.stringify(marks.map((h) => h.params.result)))
check('flashcards_complete tracked once with counts', flComplete.length === 1 && hasParams(flComplete[0], {
  subject_id: 'data-structure',
  chapter_id: 'overview',
  total_cards: 4,
  known_count: 2,
  review_count: 2,
}), JSON.stringify(flComplete.map((h) => h.params)))
check('flashcards_restart tracked', named('flashcards_restart').length === 1 && hasParams(named('flashcards_restart')[0], {
  subject_id: 'data-structure',
  chapter_id: 'overview',
  total_cards: 4,
}))

// Search
const searches = named('search')
check('search event tracked', searches.length === 1 && hasParams(searches[0], { search_term: 'stack' }) && num(param(searches[0], 'results_count')) > 0, JSON.stringify(searches.map((h) => h.params)))
const clicks = named('search_result_click')
check(
  'search_result_click tracked with destination',
  clicks.length === 1 &&
    hasParams(clicks[0], { search_term: 'stack', result_position: 1 }) &&
    ['subject', 'chapter', 'term', 'question', 'card'].includes(str(param(clicks[0], 'result_type'))) &&
    !!firstResult &&
    firstResult.href.replace(/^#/, '') === str(param(clicks[0], 'destination')),
  JSON.stringify(clicks.map((h) => h.params)),
)
if (firstResult) {
  const dest = firstResult.href.replace(/^#/, '')
  const destPv = pageViews.find((h) => str(h.dl).includes('#' + dest))
  check('navigation after search result sends page_view', !!destPv && destPv.dl.includes('#/search') === false, dest)
}

// Tools / Pomodoro
const toolOpens = named('tool_open')
check('tool_open tracked for matrix and pomodoro', toolOpens.length === 2 && str(param(toolOpens[0], 'tool')) === 'matrix' && str(param(toolOpens[1], 'tool')) === 'pomodoro', JSON.stringify(toolOpens.map((h) => h.params)))
check('matrix_size_change tracked', named('matrix_size_change').length === 1 && hasParams(named('matrix_size_change')[0], { size: 3 }))
const presets = named('pomodoro_preset_select')
check('pomodoro presets tracked', presets.length === 2 && hasParams(presets[0], {
  preset: 'open',
  focus_minutes: 0,
  break_minutes: 0,
}) && hasParams(presets[1], {
  preset: '50',
  focus_minutes: 50,
  break_minutes: 10,
}), JSON.stringify(presets.map((h) => h.params)))
const starts = named('pomodoro_start')
check('pomodoro_start tracked for open and 50 presets', starts.length === 2 && hasParams(starts[0], {
  preset: 'open',
  mode: 'open',
  focus_minutes: 0,
  break_minutes: 0,
  elapsed_seconds: 0,
}) && hasParams(starts[1], {
  preset: '50',
  mode: 'focus',
  focus_minutes: 50,
  break_minutes: 10,
  elapsed_seconds: 0,
}) && !hits.some((h) => h.event === 'pomodoro_resume'), JSON.stringify(starts.map((h) => h.params)))
const pauses = named('pomodoro_pause')
check('pomodoro_pause tracked with elapsed time', pauses.length === 2 && hasParams(pauses[0], { preset: 'open', mode: 'open' }) && num(param(pauses[0], 'elapsed_seconds')) >= 1 && hasParams(pauses[1], { preset: '50', mode: 'focus' }), JSON.stringify(pauses.map((h) => h.params)))
check('pomodoro_reset tracked', named('pomodoro_reset').length === 1 && hasParams(named('pomodoro_reset')[0], { preset: 'open', mode: 'open' }) && num(param(named('pomodoro_reset')[0], 'elapsed_seconds')) >= 0)
check('pomodoro_complete only fires on real completion', named('pomodoro_complete').length === 0, String(named('pomodoro_complete').length))

// Schedule
const downloads = named('schedule_download')
check('schedule_download tracked from home and schedule', downloads.length === 2 && downloads.some((h) => hasParams(h, { source: 'home', format: 'pdf', ui_language: 'en' })) && downloads.some((h) => hasParams(h, { source: 'schedule', format: 'pdf', ui_language: 'en' })), JSON.stringify(downloads.map((h) => h.params)))
const pdfOpens = named('schedule_pdf_open')
check('schedule_pdf_open tracked', pdfOpens.length === 1 && ['schedule_doc', 'schedule_hero'].includes(str(param(pdfOpens[0], 'source'))), JSON.stringify(pdfOpens.map((h) => h.params)))

// Progress / layout
check('progress_reset tracked', named('progress_reset').length === 1)
const langChanges = named('language_change')
check('language_change tracked for both toggles', langChanges.length === 2 && hasParams(langChanges[0], { ui_language: 'ar', source: 'topbar' }) && hasParams(langChanges[1], { ui_language: 'en', source: 'topbar' }), JSON.stringify(langChanges.map((h) => h.params)))
check('theme_change tracked', named('theme_change').length === 1 && hasParams(named('theme_change')[0], { theme: 'dark', source: 'topbar' }), JSON.stringify(named('theme_change').map((h) => h.params)))

// Session / identity / page metadata integrity on every bridge hit
const bridgeHits = hits.filter((h, i) => i > 0 && TRACKED_EVENTS.has(h.event))
check('GA4 page_title / page_location never leak the bridge page', bridgeHits.every((h) => !(h.dt ?? '').includes('Analytics bridge') && !(h.dl ?? '').includes('analytics-bridge.html')))
check('every bridge hit carries the parent hash URL and app title', bridgeHits.every((h) => str(h.dl).includes('#/') && str(h.dt).includes('Exam Night')), JSON.stringify(bridgeHits.filter((h) => !(str(h.dl).includes('#/') && str(h.dt).includes('Exam Night'))).slice(0, 3)))
check('bridge hits reuse GTM client id and session id', !!initialPv && bridgeHits.every((h) => h.cid === initialPv.cid && h.sid === initialPv.sid), `initial ${initialPv?.cid}/${initialPv?.sid}; bridge ${bridgeHits.slice(0, 3).map((h) => `${h.cid}/${h.sid}`).join(', ')}`)
check('no unexpected event names', hits.every((h) => TRACKED_EVENTS.has(h.event) || ['user_engagement', 'scroll', 'session_start', 'first_visit'].includes(h.event)), JSON.stringify([...new Set(hits.map((h) => h.event))]))

check('no page errors or unexpected console errors', errors.length === 0, errors.slice(0, 5).join(' | '))
if (pageErrors.length) console.log('PAGE ERRORS:', pageErrors)

/* ---------- 11. App must keep working with analytics blocked ---------- */
const page2 = await browser.newPage()
await page2.setViewport({ width: 1440, height: 1000 })
const errors2 = []
page2.on('pageerror', (e) => errors2.push(e.message))
await page2.setRequestInterception(true)
page2.on('request', (req) => {
  const url = req.url()
  if (/googletagmanager\.com|google-analytics\.com|analytics-bridge\.html/.test(url)) {
    req.abort().catch(() => {})
    return
  }
  req.continue().catch(() => {})
})
await page2.evaluateOnNewDocument(() => {
  try {
    if (window.top !== window) return
    localStorage.setItem('exam-night:lang', 'en')
    localStorage.setItem('exam-night:theme', 'light')
  } catch {
    // ignore
  }
})
await page2.goto(BASE + '/', { waitUntil: 'domcontentloaded' })
await sleep(700)
const blockedHome = await page2.evaluate(() => document.body.innerText.includes('1207'))
check('home renders with analytics blocked', blockedHome)
await page2.evaluate(() => {
  location.hash = '#/subject/data-structure/chapter/bst/quiz'
})
await sleep(500)
const blockedStart = await page2.evaluate(async () => {
  const btn = [...document.querySelectorAll('main button')].find((b) => b.textContent?.includes('Practice mode'))
  if (!btn) return false
  btn.click()
  await new Promise((r) => setTimeout(r, 300))
  return (document.body.innerText ?? '').includes('Question 1 of 9')
})
check('quiz works with analytics blocked', blockedStart)
check('no page errors with analytics blocked', errors2.length === 0, errors2.join(' | '))

await browser.close()

if (failures) {
  console.log('\n--- Collected GA4 hits for debugging ---')
  for (const h of hits) {
    console.log(`${h.t}ms ${h.method} ${h.event} ${JSON.stringify({ dl: h.dl, dt: h.dt, cid: h.cid, sid: h.sid, params: h.params })}`)
  }
}
console.log(failures ? `\n${failures} check(s) failed` : '\nAll analytics checks passed')
process.exitCode = failures ? 1 : 0

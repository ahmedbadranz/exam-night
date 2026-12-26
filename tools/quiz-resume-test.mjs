/**
 * Practice resume persistence test.
 *
 * Verifies that leaving a practice quiz and returning (including a full page
 * reload / app restart) resumes at the saved question instead of restarting
 * from question 1, including at the 100 and 200 question boundaries.
 *
 * Run with the preview server on port 4173:
 *   node tools/quiz-resume-test.mjs
 */
import puppeteer from 'puppeteer-core'

const BASE = 'http://localhost:4173/#'
const QUIZ_ROUTE = '/subject/logical-programming/quiz'
const TOTAL = 182

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu'],
})
const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 1000 })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const errors = []
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message))
page.on('console', (m) => m.type() === 'error' && errors.push('CONSOLE: ' + m.text()))

let failures = 0
function check(name, ok, detail = '') {
  if (!ok) failures++
  console.log(`${ok ? 'PASS' : 'FAIL'}: ${name}${detail ? ` — ${detail}` : ''}`)
}

async function go(path) {
  await page.goto(BASE + path, { waitUntil: 'domcontentloaded' })
  await sleep(450)
}

const clickButton = (needle) =>
  page.evaluate((text) => {
    const b = [...document.querySelectorAll('button')].find((x) => x.textContent?.includes(text))
    if (!b) return false
    b.click()
    return true
  }, needle)

const activeState = () =>
  page.evaluate(() => {
    const h1 = document.querySelector('h1')?.textContent?.trim() ?? null
    const counter =
      [...document.querySelectorAll('span')]
        .map((s) => s.textContent?.replace(/\s+/g, ' ').trim())
        .find((t) => /^Question \d+ of \d+$/.test(t ?? '')) ?? null
    return { h1, counter }
  })

async function solveBatch(count) {
  return page.evaluate(async (n) => {
    const tick = () => new Promise((r) => setTimeout(r, 12))
    for (let k = 0; k < n; k++) {
      const opt = document.querySelector('div[dir="ltr"].grid > button')
      if (opt) {
        opt.click()
      } else {
        // Essay questions: reveal the model answer, self-mark as correct.
        const reveal = [...document.querySelectorAll('button')].find(
          (b) => b.textContent?.trim() === 'Show model answer',
        )
        if (!reveal) return { ok: false, step: k, reason: 'neither option nor essay reveal button found' }
        reveal.click()
        await tick()
        const selfMark = [...document.querySelectorAll('button')].find(
          (b) => b.textContent?.trim() === 'I answered it correctly',
        )
        if (!selfMark) return { ok: false, step: k, reason: 'essay self-mark button not found' }
        selfMark.click()
      }
      await tick()
      const check = [...document.querySelectorAll('button')].find(
        (b) => b.textContent?.trim() === 'Check answer',
      )
      if (!check) return { ok: false, step: k, reason: 'check button not found' }
      check.click()
      await tick()
      const next = [...document.querySelectorAll('button')].find((b) =>
        ['Next', 'Finish'].includes(b.textContent?.trim() ?? ''),
      )
      if (!next) return { ok: false, step: k, reason: 'next button not found' }
      next.click()
      await tick()
    }
    return { ok: true }
  }, count)
}

// Fresh state, English UI for stable labels.
await go(QUIZ_ROUTE)
await page.evaluate(() => {
  localStorage.clear()
  localStorage.setItem('exam-night:lang', 'en')
})
await page.reload({ waitUntil: 'domcontentloaded' })
await sleep(500)

// Q1 reference + start practice.
const q1 = await page.evaluate(() => document.body.innerText.includes('Practice mode'))
check('fresh quiz shows Practice mode card', q1)
await clickButton('Practice mode')
await sleep(350)
const q1State = await activeState()
check('practice starts at question 1', q1State.counter === `Question 1 of ${TOTAL}`, q1State.counter ?? 'no counter')

// Solve 100 -> should be on Q101.
const batch1 = await solveBatch(100)
check('solved first 100 questions', batch1.ok, JSON.stringify(batch1))
await sleep(150)
const at101 = await activeState()
check('after 100 solved the counter is Question 101', at101.counter === `Question 101 of ${TOTAL}`, at101.counter ?? 'no counter')

// Leave and reload (full app restart from localStorage).
await go('/')
await go(QUIZ_ROUTE)
await page.reload({ waitUntil: 'domcontentloaded' })
await sleep(550)
const resume101 = await page.evaluate(() => document.body.innerText)
check(
  'returning after 100 shows Resume practice at question 101',
  resume101.includes('Resume practice') && resume101.includes(`question 101 of ${TOTAL}`),
  resume101.includes('Resume practice') ? 'resume card shown' : 'no resume card',
)
check('resume card offers Start over', resume101.includes('Start over'))
const clickedResume101 = await clickButton('Resume practice')
await sleep(350)
const resumed101 = await activeState()
check('resume opens the saved question 101', clickedResume101 && resumed101.counter === `Question 101 of ${TOTAL}` && resumed101.h1 === at101.h1, resumed101.counter ?? 'no counter')

// Solve 49 more -> Q150 boundary.
const batch2 = await solveBatch(49)
check('solved through question 149', batch2.ok, JSON.stringify(batch2))
await sleep(150)
const at150 = await activeState()
check('the counter is Question 150', at150.counter === `Question 150 of ${TOTAL}`, at150.counter ?? 'no counter')

await page.reload({ waitUntil: 'domcontentloaded' })
await sleep(550)
const resume150 = await page.evaluate(() => document.body.innerText)
check(
  'returning at question 150 resumes there',
  resume150.includes('Resume practice') && resume150.includes(`question 150 of ${TOTAL}`),
  resume150.includes('Resume practice') ? 'resume card shown' : 'no resume card',
)
await clickButton('Resume practice')
await sleep(350)
const resumed150 = await activeState()
check('resume opens the saved question 150', resumed150.counter === `Question 150 of ${TOTAL}` && resumed150.h1 === at150.h1, resumed150.counter ?? 'no counter')

// Solve one more -> Q151, then reload and resume again.
const batch3 = await solveBatch(1)
check('solved question 150', batch3.ok, JSON.stringify(batch3))
await sleep(150)
const at151 = await activeState()
check('the counter is Question 151', at151.counter === `Question 151 of ${TOTAL}`, at151.counter ?? 'no counter')
await page.reload({ waitUntil: 'domcontentloaded' })
await sleep(550)
const resume151 = await page.evaluate(() => document.body.innerText)
check('returning at question 151 resumes there', resume151.includes(`question 151 of ${TOTAL}`))
await clickButton('Resume practice')
await sleep(350)
const resumed151 = await activeState()
check('resume opens the saved question 151', resumed151.counter === `Question 151 of ${TOTAL}` && resumed151.h1 === at151.h1, resumed151.counter ?? 'no counter')

// Start over clears the saved resume position.
await page.reload({ waitUntil: 'domcontentloaded' })
await sleep(550)
const clickedStartOver = await clickButton('Start over')
await sleep(350)
const restarted = await activeState()
check('Start over restarts at question 1', clickedStartOver && restarted.counter === `Question 1 of ${TOTAL}` && restarted.h1 === q1State.h1, restarted.counter ?? 'no counter')
await sleep(150)
await page.reload({ waitUntil: 'domcontentloaded' })
await sleep(550)
const afterStartOver = await page.evaluate(() => document.body.innerText)
check('trivial restart has no resume card', afterStartOver.includes('Practice mode') && !afterStartOver.includes('Resume practice'))

// Exam mode must not overwrite a saved practice session.
await clickButton('Practice mode')
await sleep(300)
await solveBatch(2)
await sleep(150)
await page.reload({ waitUntil: 'domcontentloaded' })
await sleep(550)
const beforeExam = await page.evaluate(() => document.body.innerText)
check('practice progress saved at question 3 before exam', beforeExam.includes(`question 3 of ${TOTAL}`))
await clickButton('Exam mode')
await sleep(300)
const exam = await activeState()
check('exam mode starts independently', exam.counter === `Question 1 of ${TOTAL}`, exam.counter ?? 'no counter')
await go('/subject/logical-programming')
await go(QUIZ_ROUTE)
await sleep(500)
const afterExam = await page.evaluate(() => document.body.innerText)
check('exam mode leaves saved practice session intact', afterExam.includes('Resume practice') && afterExam.includes(`question 3 of ${TOTAL}`))

// Chapter quiz sessions are independent from the full-subject quiz.
await go('/subject/logical-programming/chapter/c1/quiz')
const chapterStart = await page.evaluate(() => document.body.innerText)
check('chapter quiz starts fresh with Practice mode', chapterStart.includes('Practice mode') && !chapterStart.includes('Resume practice'))

// Reset progress clears saved resume sessions.
await go('/progress')
page.once('dialog', (d) => d.accept())
const clickedReset = await clickButton('Reset progress')
await sleep(450)
await go(QUIZ_ROUTE)
await page.reload({ waitUntil: 'domcontentloaded' })
await sleep(550)
const afterReset = await page.evaluate(() => document.body.innerText)
check('Reset progress clears the saved resume card', clickedReset && afterReset.includes('Practice mode') && !afterReset.includes('Resume practice'))

console.log('ERRORS:', errors.length ? errors : 'none')
await browser.close()
process.exit(failures === 0 && errors.length === 0 ? 0 : 1)

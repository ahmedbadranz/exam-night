export const ARABIC_RE = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/
const RTL_RUN_SPLIT =
  /([\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF،؛؟]+)/
const LTR_STRONG_RE = /[A-Za-z0-9\u00C0-\u024F\u0370-\u03FF\u1E00-\u1EFF]/
const BIDI_MARKS_RE = /[\u200E\u200F\u202A-\u202E\u2066-\u2069]/g

const OPEN_TO_CLOSE: Record<string, string> = { '(': ')', '[': ']', '{': '}' }
const CLOSE_TO_OPEN: Record<string, string> = { ')': '(', ']': '[', '}': '{' }
const NEUTRAL_PUNCT = new Set([':', ';', ',', '.', '!', '?'])

function countChars(value: string, char: string): number {
  let total = 0
  for (const c of value) if (c === char) total++
  return total
}

function trimOutsidePunctuation(value: string): { leading: string; core: string; trailing: string } {
  let core = value
  let leading = ''
  let trailing = ''

  // Leading punctuation/whitespace belongs to the surrounding RTL prose, e.g.
  // "تحقق: A(1, 1) = ..." keeps ":" next to "تحقق" instead of inside the formula.
  for (;;) {
    if (!core) break
    const c = core[0]
    if (/\s/.test(c) || NEUTRAL_PUNCT.has(c) || c in CLOSE_TO_OPEN) {
      leading += c
      core = core.slice(1)
      continue
    }
    const close = OPEN_TO_CLOSE[c]
    if (close && countChars(core, c) > countChars(core, close)) {
      leading += c
      core = core.slice(1)
      continue
    }
    break
  }

  // Trailing punctuation/whitespace likewise stays out of the isolate, e.g.
  // "λ = 2." keeps the final period at the end of the RTL sentence.
  for (;;) {
    if (!core) break
    const c = core[core.length - 1]
    if (/\s/.test(c) || NEUTRAL_PUNCT.has(c) || c in OPEN_TO_CLOSE) {
      trailing = c + trailing
      core = core.slice(0, -1)
      continue
    }
    const open = CLOSE_TO_OPEN[c]
    if (open && countChars(core, c) > countChars(core, open)) {
      trailing = c + trailing
      core = core.slice(0, -1)
      continue
    }
    break
  }

  return { leading, core, trailing }
}

/**
 * Isolate Latin/math runs inside Arabic prose so arrows, signs, parentheses
 * and minus numbers keep their left-to-right order in an RTL paragraph.
 */
export function isolateLtrRuns(value: string): string {
  const cleaned = value.replace(BIDI_MARKS_RE, '')
  if (!ARABIC_RE.test(cleaned)) return cleaned
  return cleaned
    .split(RTL_RUN_SPLIT)
    .map((part) => {
      if (!part || ARABIC_RE.test(part) || !LTR_STRONG_RE.test(part)) return part
      const { leading, core, trailing } = trimOutsidePunctuation(part)
      if (!core || !LTR_STRONG_RE.test(core)) return part
      return `${leading}\u2066${core}\u2069${trailing}`
    })
    .join('')
}

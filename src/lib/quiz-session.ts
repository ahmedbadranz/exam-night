import type { Question } from '../types'

/** Persisted state for an in-progress practice quiz. */
export interface QuizSession {
  mode: 'practice'
  /** Question IDs in the exact order of the active queue. */
  questionIds: string[]
  index: number
  selected: number | null
  checked: boolean
  answers: Record<string, number>
  showHint: boolean
  updatedAt: number
}

export interface ResolvedQuizSession extends Omit<QuizSession, 'questionIds'> {
  questions: Question[]
}

/**
 * Rehydrate a saved session against the current question pool.
 * Drops removed question IDs and clamps the index if the pool changed.
 */
export function resolveQuizSession(raw: unknown, baseQuestions: Question[]): ResolvedQuizSession | null {
  if (!raw || typeof raw !== 'object') return null
  const session = raw as Partial<QuizSession>
  if (session.mode !== 'practice') return null
  if (!Array.isArray(session.questionIds) || session.questionIds.length === 0) return null

  const byId = new Map(baseQuestions.map((q) => [q.id, q]))
  const questions: Question[] = []
  const seen = new Set<string>()
  for (const id of session.questionIds) {
    if (typeof id !== 'string' || seen.has(id)) continue
    const question = byId.get(id)
    if (!question) continue
    seen.add(id)
    questions.push(question)
  }
  if (questions.length === 0) return null

  const rawIndex =
    typeof session.index === 'number' && Number.isFinite(session.index)
      ? Math.max(0, Math.trunc(session.index))
      : 0
  const currentId = session.questionIds[Math.min(rawIndex, session.questionIds.length - 1)]
  let index = typeof currentId === 'string' ? questions.findIndex((q) => q.id === currentId) : -1
  if (index < 0) index = Math.min(rawIndex, questions.length - 1)

  const answers: Record<string, number> = {}
  if (session.answers && typeof session.answers === 'object') {
    for (const [id, choice] of Object.entries(session.answers)) {
      if (seen.has(id) && typeof choice === 'number' && Number.isInteger(choice)) {
        answers[id] = choice
      }
    }
  }

  const current = questions[index]
  const selectionCount = current.type === 'essay' ? 2 : current.options.length
  const selected =
    typeof session.selected === 'number' &&
    Number.isInteger(session.selected) &&
    session.selected >= 0 &&
    session.selected < selectionCount
      ? session.selected
      : null
  const checked = session.checked === true && selected !== null

  return {
    mode: 'practice',
    questions,
    index,
    selected,
    checked,
    answers,
    showHint: session.showHint === true,
    updatedAt: typeof session.updatedAt === 'number' ? session.updatedAt : 0,
  }
}

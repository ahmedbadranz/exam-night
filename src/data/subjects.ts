import type { Subject } from '../types'
import { database } from './database'
import { dataStructureLectures } from './data-structure-lectures'
import { linearAlgebra } from './linear-algebra'
import { linearAlgebraSectionQuestions } from './linear-algebra-sections'
import { logicalProgramming } from './logical-programming'
import { microprocessor } from './microprocessor'
import { qaAc } from './qa-ac'
import { web } from './web'
import { extraQuestions } from './extra-questions'
import { bankQuestions } from './bank-questions'
import { examSchedule } from './exam-schedule'

/** Append questions that were scanned from the extra lecture banks. */
function withExtras(subject: Subject): Subject {
  return {
    ...subject,
    chapters: subject.chapters.map((chapter) => {
      const key = `${subject.id}/${chapter.id}`
      const extra = extraQuestions[key]
      const bank = bankQuestions[key]
      const sections = linearAlgebraSectionQuestions[key]
      const added = [...(extra ?? []), ...(bank ?? []), ...(sections ?? [])]
      return added.length ? { ...chapter, questions: [...chapter.questions, ...added] } : chapter
    }),
  }
}

const allSubjects: Subject[] = [
  database,
  dataStructureLectures,
  linearAlgebra,
  logicalProgramming,
  microprocessor,
  qaAc,
  web,
].map(withExtras)

// Keep every subject list across the app (home, subjects page, sidebar,
// search, progress, continue-studying) in the official exam timetable order.
// Any subject missing from the timetable is appended after the scheduled ones.
export const subjects: Subject[] = [
  ...examSchedule.flatMap((exam) => {
    const subject = allSubjects.find((s) => s.id === exam.subjectId)
    return subject ? [subject] : []
  }),
  ...allSubjects.filter((s) => !examSchedule.some((exam) => exam.subjectId === s.id)),
]

export const readySubjects = subjects.filter((s) => s.status === 'ready')

export function getSubject(id: string | undefined): Subject | undefined {
  return subjects.find((s) => s.id === id)
}

export function getChapter(subjectId: string | undefined, chapterId: string | undefined) {
  const subject = getSubject(subjectId)
  if (!subject) return undefined
  return subject.chapters.find((c) => c.id === chapterId)
}

export function chapterKey(subjectId: string, chapterId: string) {
  return `${subjectId}/${chapterId}`
}

export const allQuestions = subjects.flatMap((s) =>
  s.chapters.flatMap((c) =>
    c.questions.map((q) => ({ ...q, subjectId: s.id, chapterId: c.id, subjectName: s.name })),
  ),
)

export const totalQuestions = subjects.reduce(
  (n, s) => n + s.chapters.reduce((m, c) => m + c.questions.length, 0),
  0,
)

export const totalChapters = subjects.reduce((n, s) => n + s.chapters.length, 0)

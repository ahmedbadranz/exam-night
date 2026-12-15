import { useEffect, useState } from 'react'
import {
  examSchedule,
  type ExamEntry,
  type ExamPeriod,
} from '../data/exam-schedule'

export function pad(n: number) {
  return String(n).padStart(2, '0')
}

const dateFormatters = {
  en: new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Cairo',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }),
  ar: new Intl.DateTimeFormat('ar-EG-u-nu-latn', {
    timeZone: 'Africa/Cairo',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }),
}

const rangeFormatters = {
  en: new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Cairo',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }),
  ar: new Intl.DateTimeFormat('ar-EG-u-nu-latn', {
    timeZone: 'Africa/Cairo',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }),
}

const weekdayFormatters = {
  en: new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Cairo', weekday: 'long' }),
  ar: new Intl.DateTimeFormat('ar-EG-u-nu-latn', { timeZone: 'Africa/Cairo', weekday: 'long' }),
}

const dayFormatters = {
  en: new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Cairo', day: 'numeric' }),
  ar: new Intl.DateTimeFormat('ar-EG-u-nu-latn', { timeZone: 'Africa/Cairo', day: 'numeric' }),
}

const monthFormatters = {
  en: new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Cairo', month: 'short' }),
  ar: new Intl.DateTimeFormat('ar-EG-u-nu-latn', { timeZone: 'Africa/Cairo', month: 'short' }),
}

function localeKey(isAr: boolean) {
  return (isAr ? 'ar' : 'en') as 'ar' | 'en'
}

export function examName(exam: ExamEntry, isAr: boolean) {
  return isAr ? exam.courseNameAr : exam.courseNameEn
}

export function examDate(exam: ExamEntry, isAr: boolean) {
  return dateFormatters[localeKey(isAr)].format(new Date(exam.startsAt))
}

export function examDateTile(exam: ExamEntry, isAr: boolean) {
  const key = localeKey(isAr)
  const date = new Date(exam.startsAt)
  return {
    weekday: weekdayFormatters[key].format(date),
    day: dayFormatters[key].format(date),
    month: monthFormatters[key].format(date),
  }
}

export function formatDateRange(isAr: boolean) {
  const key = localeKey(isAr)
  const first = new Date(examSchedule[0].startsAt)
  const last = new Date(examSchedule[examSchedule.length - 1].startsAt)
  return `${rangeFormatters[key].format(first)} – ${rangeFormatters[key].format(last)}`
}

export function examPeriod(period: ExamPeriod, t: (key: string) => string) {
  return period === 'morning' ? t('examMorning') : t('examEvening')
}

export type ExamStatus = 'past' | 'now' | 'next' | 'upcoming'

export function getExamStatus(
  exam: ExamEntry,
  now: number,
  nextExam: ExamEntry | null,
): ExamStatus {
  const startsAt = new Date(exam.startsAt).getTime()
  const endsAt = new Date(exam.endsAt).getTime()
  if (endsAt <= now) return 'past'
  if (startsAt <= now && now < endsAt) return 'now'
  if (exam === nextExam) return 'next'
  return 'upcoming'
}

export function examStatusLabel(status: ExamStatus, t: (key: string) => string) {
  if (status === 'now') return t('examNow')
  if (status === 'next') return t('examNext')
  if (status === 'past') return t('examDone')
  return t('examUpcoming')
}

export function useExamClock() {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const nextExam = examSchedule.find((e) => new Date(e.endsAt).getTime() > now) ?? null
  const target = nextExam ? new Date(nextExam.startsAt).getTime() : 0
  const inProgress = nextExam !== null && target <= now
  const diff = Math.max(0, target - now)

  const parts = {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff % 86_400_000) / 3_600_000),
    minutes: Math.floor((diff % 3_600_000) / 60_000),
    seconds: Math.floor((diff % 60_000) / 1000),
  }

  return { now, nextExam, inProgress, parts }
}

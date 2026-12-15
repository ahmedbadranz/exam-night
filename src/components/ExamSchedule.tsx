import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, CalendarDays, Check, Clock } from 'lucide-react'
import { useI18n } from '../i18n'
import { examSchedule, type ExamEntry } from '../data/exam-schedule'
import { SectionTitle } from './ui'

function pad(n: number) {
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

export function ExamSchedule() {
  const { t, lang } = useI18n()
  const isAr = lang === 'ar'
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

  const name = (exam: ExamEntry) => (isAr ? exam.courseNameAr : exam.courseNameEn)
  const dateLabel = (exam: ExamEntry) => dateFormatters[isAr ? 'ar' : 'en'].format(new Date(exam.startsAt))
  const periodLabel = (exam: ExamEntry) =>
    exam.period === 'morning' ? t('examMorning') : t('examEvening')

  return (
    <section>
      <SectionTitle title={t('examSchedule')} subtitle={t('examScheduleDesc')} />

      <div className="surface-raised relative overflow-hidden p-5 sm:p-6">
        <div className="pointer-events-none absolute -end-10 -top-10 h-36 w-36 rounded-full bg-[var(--primary-soft)]" />
        {nextExam ? (
          <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-sm font-bold">
                <Clock size={16} className="text-[var(--primary)]" />
                {inProgress ? t('examInProgress') : t('countdownLabel')}
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <Link
                  to={`/subject/${nextExam.subjectId}`}
                  className="text-lg font-extrabold tracking-tight hover:text-[var(--primary)]"
                >
                  {name(nextExam)}
                </Link>
                <span className="chip">{nextExam.courseCode}</span>
              </div>
              <div className="mt-1 text-xs text-[var(--muted)]">
                {dateLabel(nextExam)} ·{' '}
                <span dir="ltr">
                  {nextExam.startTime}–{nextExam.endTime}
                </span>{' '}
                · {periodLabel(nextExam)}
              </div>
            </div>

            {!inProgress && (
              <div className="grid shrink-0 grid-cols-4 gap-2 text-center">
                {[
                  { v: parts.days, l: t('days') },
                  { v: parts.hours, l: t('hours') },
                  { v: parts.minutes, l: t('minutes') },
                  { v: parts.seconds, l: t('seconds') },
                ].map((p) => (
                  <div
                    key={p.l}
                    className="min-w-[64px] rounded-xl bg-[var(--surface-2)] px-2 py-2.5 sm:min-w-[76px]"
                  >
                    <div className="font-mono text-2xl font-extrabold tabular-nums text-[var(--text)]">
                      {pad(p.v)}
                    </div>
                    <div className="mt-0.5 text-[0.62rem] font-semibold uppercase tracking-wide text-[var(--muted)]">
                      {p.l}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="relative flex items-center gap-2 text-lg font-extrabold text-[var(--primary)]">
            <Check size={20} />
            {t('examAllDone')}
          </div>
        )}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {examSchedule.map((exam) => {
          const startsAt = new Date(exam.startsAt).getTime()
          const endsAt = new Date(exam.endsAt).getTime()
          const isPast = endsAt <= now
          const isNow = startsAt <= now && now < endsAt
          const isNext = exam === nextExam && !isNow
          const statusLabel = isNow
            ? t('examNow')
            : isNext
              ? t('examNext')
              : isPast
                ? t('examDone')
                : t('examUpcoming')

          return (
            <Link
              key={exam.subjectId}
              to={`/subject/${exam.subjectId}`}
              className={`surface card-hover group flex flex-col p-4 ${
                isNext || isNow ? 'border-[var(--primary)] ring-1 ring-[var(--primary)]' : ''
              } ${isPast ? 'opacity-60' : ''}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[0.68rem] font-bold uppercase tracking-wide text-[var(--muted)]">
                  {exam.courseCode}
                </span>
                <span className={`chip ${isNext || isNow ? 'chip-primary' : ''}`}>{statusLabel}</span>
              </div>
              <div className="mt-2 text-sm font-bold leading-snug">{name(exam)}</div>
              <div className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--muted)]">
                <CalendarDays size={13} className="shrink-0" />
                {dateLabel(exam)}
              </div>
              <div className="mt-auto flex items-center gap-1.5 pt-3 text-xs font-semibold">
                <Clock size={13} className="shrink-0 text-[var(--primary)]" />
                <span dir="ltr">
                  {exam.startTime} – {exam.endTime}
                </span>
                <span className="ms-auto text-[var(--muted)]">{periodLabel(exam)}</span>
                <ArrowUpRight
                  size={14}
                  className="shrink-0 text-[var(--muted)] transition-transform group-hover:-translate-y-0.5"
                />
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}

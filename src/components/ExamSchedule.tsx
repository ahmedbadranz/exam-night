import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, CalendarDays, Check, Clock, Download } from 'lucide-react'
import { useI18n } from '../i18n'
import { trackEvent } from '../lib/analytics'
import { examSchedule, schedulePdfName, schedulePdfUrl } from '../data/exam-schedule'
import {
  examDate,
  examName,
  examPeriod,
  examStatusLabel,
  getExamStatus,
  pad,
  useExamClock,
} from '../lib/exam-schedule'
import { SectionTitle } from './ui'

export function DownloadScheduleButton({
  className = 'btn btn-soft',
  label,
  source = 'schedule',
}: {
  className?: string
  label?: string
  source?: 'home' | 'schedule'
}) {
  const { t, lang } = useI18n()
  return (
    <a
      href={schedulePdfUrl}
      download={schedulePdfName(lang === 'ar')}
      onClick={() => trackEvent('schedule_download', { format: 'pdf', source, ui_language: lang })}
      className={className}
    >
      <Download size={15} />
      {label ?? t('downloadSchedule')}
    </a>
  )
}

export function ExamSchedule() {
  const { t, lang } = useI18n()
  const isAr = lang === 'ar'
  const { now, nextExam, inProgress, parts } = useExamClock()

  return (
    <section>
      <SectionTitle
        title={t('examSchedule')}
        subtitle={t('examScheduleDesc')}
        action={
          <div className="flex flex-wrap items-center gap-2">
            <DownloadScheduleButton source="home" />
            <Link to="/schedule" className="btn btn-ghost">
              {t('viewSchedule')}
              <ArrowRight size={14} className="flip-x" />
            </Link>
          </div>
        }
      />

      <div className="surface-raised relative overflow-hidden p-5 sm:p-6">
        <div className="accent-line absolute inset-x-0 top-0" />
        {nextExam ? (
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0">
              <div className="flex items-center gap-2.5 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[var(--muted)]">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-[var(--primary-soft)] text-[var(--primary)]">
                  <Clock size={15} />
                </span>
                {inProgress ? t('examInProgress') : t('countdownLabel')}
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                <span className="text-xl font-extrabold tracking-tight sm:text-2xl">
                  {examName(nextExam, isAr)}
                </span>
                <span className="chip">{nextExam.courseCode}</span>
              </div>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[var(--muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays size={13} className="text-[var(--primary)]" />
                  {examDate(nextExam, isAr)}
                </span>
                <span className="hidden h-1 w-1 rounded-full bg-[var(--border-strong)] sm:block" />
                <span dir="ltr">
                  {nextExam.startTime} – {nextExam.endTime}
                </span>
                <span className="hidden h-1 w-1 rounded-full bg-[var(--border-strong)] sm:block" />
                <span>{examPeriod(nextExam.period, t)}</span>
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
                    className="min-w-[68px] rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] px-2 py-3 sm:min-w-[82px]"
                  >
                    <div className="font-mono text-2xl font-extrabold leading-none tabular-nums text-[var(--text)] sm:text-3xl">
                      {pad(p.v)}
                    </div>
                    <div className="mt-1.5 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-[var(--muted)]">
                      {p.l}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-2 text-lg font-extrabold text-[var(--primary)]">
            <Check size={20} />
            {t('examAllDone')}
          </div>
        )}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {examSchedule.map((exam) => {
          const status = getExamStatus(exam, now, nextExam)
          const isPast = status === 'past'
          const isHot = status === 'next' || status === 'now'

          return (
            <Link
              key={exam.subjectId}
              to={`/subject/${exam.subjectId}`}
              className={`surface card-hover group relative flex flex-col overflow-hidden p-4 ${
                isHot ? 'border-[var(--primary)] ring-1 ring-[var(--primary)]' : ''
              } ${isPast ? 'opacity-60' : ''}`}
            >
              {isHot && (
                <span className="absolute inset-x-0 top-0 h-[3px] bg-[linear-gradient(90deg,var(--primary),var(--amber))]" />
              )}
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[0.66rem] font-bold uppercase tracking-[0.14em] text-[var(--muted)]">
                    {exam.courseCode}
                  </div>
                  <div className="mt-1 text-sm font-bold leading-snug">
                    {examName(exam, isAr)}
                  </div>
                </div>
                <span className={`chip shrink-0 ${isHot ? 'chip-primary' : ''}`}>
                  {examStatusLabel(status, t)}
                </span>
              </div>

              <div className="mt-auto space-y-1.5 pt-4 text-xs font-medium text-[var(--muted)]">
                <div className="flex items-center gap-1.5">
                  <CalendarDays size={13} className="shrink-0" />
                  {examDate(exam, isAr)}
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock size={13} className="shrink-0 text-[var(--primary)]" />
                  <span dir="ltr">
                    {exam.startTime} – {exam.endTime}
                  </span>
                  <span className="ms-auto font-semibold">{examPeriod(exam.period, t)}</span>
                  <ArrowUpRight
                    size={14}
                    className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:text-[var(--primary)]"
                  />
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}

import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock,
  ExternalLink,
  FileText,
  Info,
  Sparkles,
} from 'lucide-react'
import { useI18n } from '../i18n'
import { trackEvent } from '../lib/analytics'
import {
  examSchedule,
  schedulePdfName,
  schedulePdfUrl,
} from '../data/exam-schedule'
import { DownloadScheduleButton } from '../components/ExamSchedule'
import {
  examDate,
  examDateTile,
  examName,
  examPeriod,
  examStatusLabel,
  formatDateRange,
  getExamStatus,
  pad,
  useExamClock,
} from '../lib/exam-schedule'

export function SchedulePage() {
  const { t, lang } = useI18n()
  const isAr = lang === 'ar'
  const { now, nextExam, inProgress, parts } = useExamClock()

  const notes = [
    t('scheduleNote1'),
    t('scheduleNote2'),
    t('scheduleNote3'),
    t('scheduleNote4'),
  ]

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="hero-panel p-6 sm:p-8 lg:p-10">
        <div className="relative grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:items-center">
          <div className="animate-rise">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[0.7rem] font-bold text-white/90 backdrop-blur">
              <Sparkles size={12} />
              {t('scheduleKicker')}
            </span>
            <h1 className="mt-4 max-w-2xl text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-[2.85rem]">
              {t('examSchedule')}
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-7 text-white/75 sm:text-[0.98rem]">
              {t('scheduleHeroDesc')}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <DownloadScheduleButton className="btn border-transparent bg-[#fff9f0] text-[#171410] hover:bg-white" />
              <a
                href={schedulePdfUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackEvent('schedule_pdf_open', { source: 'schedule_hero' })}
                className="btn border-white/30 bg-white/10 text-white hover:bg-white/20"
              >
                <ExternalLink size={15} />
                {t('openPdf')}
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-2 text-xs font-semibold text-white/80">
              <span className="glass-tile px-3 py-1.5">
                {examSchedule.length} {t('scheduleExamsUnit')}
              </span>
              <span className="glass-tile inline-flex items-center gap-1.5 px-3 py-1.5">
                <CalendarDays size={13} className="text-white/70" />
                {formatDateRange(isAr)}
              </span>
            </div>
          </div>

          <div className="animate-rise glass-tile p-5" style={{ animationDelay: '80ms' }}>
            {nextExam ? (
              <>
                <div className="flex items-center gap-2 text-[0.66rem] font-bold uppercase tracking-[0.14em] text-white/65">
                  <Clock size={13} />
                  {inProgress ? t('examInProgress') : t('countdownLabel')}
                </div>
                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  <span className="text-lg font-extrabold text-white">
                    {examName(nextExam, isAr)}
                  </span>
                  <span className="rounded-full border border-white/25 bg-white/10 px-2 py-0.5 text-[0.66rem] font-bold text-white/85">
                    {nextExam.courseCode}
                  </span>
                </div>
                <div className="mt-1 text-xs text-white/65">
                  {examDate(nextExam, isAr)} ·{' '}
                  <span dir="ltr">
                    {nextExam.startTime} – {nextExam.endTime}
                  </span>{' '}
                  · {examPeriod(nextExam.period, t)}
                </div>

                {!inProgress && (
                  <div className="mt-4 grid grid-cols-4 gap-2 text-center">
                    {[
                      { v: parts.days, l: t('days') },
                      { v: parts.hours, l: t('hours') },
                      { v: parts.minutes, l: t('minutes') },
                      { v: parts.seconds, l: t('seconds') },
                    ].map((p) => (
                      <div
                        key={p.l}
                        className="rounded-xl border border-white/10 bg-white/5 px-1 py-2.5"
                      >
                        <div className="font-mono text-2xl font-extrabold leading-none tabular-nums text-white">
                          {pad(p.v)}
                        </div>
                        <div className="mt-1.5 text-[0.58rem] font-bold uppercase tracking-[0.12em] text-white/60">
                          {p.l}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="flex items-center gap-2 text-lg font-extrabold text-white">
                <Check size={20} />
                {t('examAllDone')}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Official PDF + notes */}
      <section className="grid gap-4 lg:grid-cols-[1fr_1.05fr]">
        <div className="surface-raised relative overflow-hidden p-5 sm:p-6">
          <div className="flex items-start gap-4">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[var(--primary-soft)] text-[var(--primary)]">
              <FileText size={26} />
            </span>
            <div className="min-w-0">
              <div className="text-[0.66rem] font-bold uppercase tracking-[0.14em] text-[var(--muted)]">
                {t('scheduleOfficialDoc')}
              </div>
              <h2 className="mt-1 break-words text-lg font-extrabold">
                {schedulePdfName(isAr)}
              </h2>
              <div className="mt-1 text-xs text-[var(--muted)]">{t('schedulePdfMeta')}</div>
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-[var(--text-2)]">
            {t('scheduleOfficialDocDesc')}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <DownloadScheduleButton className="btn btn-primary" />
            <a
              href={schedulePdfUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackEvent('schedule_pdf_open', { source: 'schedule_doc' })}
              className="btn btn-ghost"
            >
              <ExternalLink size={15} />
              {t('openPdf')}
            </a>
          </div>
        </div>

        <div className="surface p-5 sm:p-6">
          <div className="flex items-center gap-2.5 text-sm font-extrabold">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[var(--amber-soft)] text-[var(--amber)]">
              <Info size={16} />
            </span>
            {t('scheduleNotesTitle')}
          </div>
          <ul className="mt-4 space-y-3">
            {notes.map((note, i) => (
              <li key={i} className="flex gap-3 text-sm leading-6 text-[var(--text-2)]">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[var(--surface-2)] text-[0.66rem] font-bold text-[var(--muted)]">
                  {i + 1}
                </span>
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* All exams */}
      <section>
        <div className="mb-4">
          <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
            {t('scheduleAllExams')}
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">{t('scheduleAllExamsDesc')}</p>
        </div>

        <div className="surface-raised overflow-hidden">
          <div className="divide-y divide-[var(--border)]">
            {examSchedule.map((exam) => {
              const status = getExamStatus(exam, now, nextExam)
              const isHot = status === 'next' || status === 'now'
              const tile = examDateTile(exam, isAr)

              return (
                <Link
                  key={exam.subjectId}
                  to={`/subject/${exam.subjectId}`}
                  className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-2 px-4 py-4 transition-colors hover:bg-[var(--surface-2)] sm:px-5 md:grid-cols-[auto_1.55fr_1fr_auto]"
                  style={
                    isHot
                      ? {
                          background:
                            'color-mix(in srgb, var(--primary-soft) 42%, var(--surface))',
                        }
                      : undefined
                  }
                >
                  <span className="row-span-2 grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-center md:row-span-1">
                    <span className="block text-[0.58rem] font-bold uppercase tracking-[0.08em] text-[var(--muted)]">
                      {tile.month}
                    </span>
                    <span className="-mt-1 block font-mono text-xl font-extrabold leading-none tabular-nums text-[var(--text)]">
                      {tile.day}
                    </span>
                  </span>

                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.66rem] font-bold uppercase tracking-[0.12em] text-[var(--muted)]">
                      <span>{exam.courseCode}</span>
                      <span className="h-1 w-1 rounded-full bg-[var(--border-strong)]" />
                      <span className="normal-case tracking-normal">{tile.weekday}</span>
                    </span>
                    <span className="mt-1 block text-sm font-extrabold leading-snug sm:text-base">
                      {examName(exam, isAr)}
                    </span>
                  </span>

                  <span className="col-start-2 flex flex-wrap items-center gap-x-2 gap-y-1 md:col-start-auto md:flex-col md:items-start md:gap-0.5">
                    <span dir="ltr" className="text-sm font-bold tabular-nums">
                      {exam.startTime} – {exam.endTime}
                    </span>
                    <span className="text-[0.68rem] font-semibold text-[var(--muted)]">
                      {examPeriod(exam.period, t)}
                    </span>
                  </span>

                  <span className="col-start-3 flex items-center gap-2 justify-self-end md:col-start-auto">
                    <span
                      className={`chip ${
                        isHot
                          ? 'chip-primary'
                          : status === 'past'
                            ? 'opacity-60'
                            : ''
                      }`}
                    >
                      {examStatusLabel(status, t)}
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="text-[var(--muted)] transition-transform group-hover:-translate-y-0.5 group-hover:text-[var(--primary)]"
                    />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}

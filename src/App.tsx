import { useEffect, useMemo, useRef } from 'react'
import { HashRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import { ThemeProvider } from './lib/theme'
import { I18nProvider, useI18n } from './i18n'
import { ProgressProvider } from './lib/progress'
import { initAnalytics, trackPageView } from './lib/analytics'
import { getChapter, getSubject } from './data/subjects'
import { Layout } from './components/Layout'
import { EmptyState } from './components/ui'
import { Home } from './pages/Home'
import { SchedulePage } from './pages/SchedulePage'
import { SubjectsPage } from './pages/SubjectsPage'
import { SubjectPage } from './pages/SubjectPage'
import { ChapterPage } from './pages/ChapterPage'
import { QuizPage } from './pages/QuizPage'
import { FlashcardsPage } from './pages/FlashcardsPage'
import { ToolsPage } from './pages/ToolsPage'
import { SearchPage } from './pages/SearchPage'
import { ProgressPage } from './pages/ProgressPage'

interface RouteInfo {
  title: string
  contentGroup: string
  subjectId?: string
  chapterId?: string
}

function decodeSegment(segment: string) {
  try {
    return decodeURIComponent(segment)
  } catch {
    return segment
  }
}

function getRouteInfo(pathname: string): RouteInfo {
  const parts = pathname.split('/').filter(Boolean).map(decodeSegment)
  const [first, second, third, fourth, fifth] = parts

  if (!first) return { title: 'Exam Night — Study Hub', contentGroup: 'home' }
  if (first === 'schedule' && parts.length === 1) return { title: 'Exam Schedule — Exam Night', contentGroup: 'schedule' }
  if (first === 'subjects' && parts.length === 1) return { title: 'Subjects — Exam Night', contentGroup: 'subjects' }
  if (first === 'tools' && parts.length === 1) return { title: 'Study Tools — Exam Night', contentGroup: 'tools' }
  if (first === 'search' && parts.length === 1) return { title: 'Search — Exam Night', contentGroup: 'search' }
  if (first === 'progress' && parts.length === 1) return { title: 'Progress — Exam Night', contentGroup: 'progress' }

  if (first === 'subject' && second) {
    const subject = getSubject(second)
    const subjectName = subject?.name ?? second
    if (parts.length === 2) {
      return { title: `${subjectName} — Exam Night`, contentGroup: 'subject', subjectId: second }
    }
    if (parts.length === 3 && third === 'quiz') {
      return { title: `Quiz · ${subjectName} — Exam Night`, contentGroup: 'quiz', subjectId: second }
    }
    if (parts.length === 3 && third === 'flashcards') {
      return { title: `Flashcards · ${subjectName} — Exam Night`, contentGroup: 'flashcards', subjectId: second }
    }
    if (parts.length >= 4 && third === 'chapter' && fourth) {
      const chapter = getChapter(second, fourth)
      const chapterTitle = chapter?.title ?? fourth
      if (parts.length === 4) {
        return {
          title: `${chapterTitle} · ${subjectName} — Exam Night`,
          contentGroup: 'chapter',
          subjectId: second,
          chapterId: fourth,
        }
      }
      if (parts.length === 5 && fifth === 'quiz') {
        return {
          title: `Quiz · ${chapterTitle} — Exam Night`,
          contentGroup: 'quiz',
          subjectId: second,
          chapterId: fourth,
        }
      }
      if (parts.length === 5 && fifth === 'flashcards') {
        return {
          title: `Flashcards · ${chapterTitle} — Exam Night`,
          contentGroup: 'flashcards',
          subjectId: second,
          chapterId: fourth,
        }
      }
    }
  }

  return { title: 'Page Not Found — Exam Night', contentGroup: 'not_found' }
}

/**
 * HashRouter changes do not trigger a page load, so GTM only sends the initial
 * page_view. Route changes are sent through the analytics bridge (see
 * src/lib/analytics.ts), while the document title is kept meaningful for both
 * the initial GTM hit and GA4 page reports.
 */
function RouteAnalytics() {
  const location = useLocation()
  const { lang } = useI18n()
  const route = useMemo(() => getRouteInfo(location.pathname), [location.pathname])
  const lastTrackedRef = useRef<string | null>(null)

  useEffect(() => {
    initAnalytics()
  }, [])

  useEffect(() => {
    document.title = route.title
  }, [route.title])

  useEffect(() => {
    const routeKey = `${location.pathname}${location.search}`
    // The first page_view is sent by GTM on document load.
    if (lastTrackedRef.current === null) {
      lastTrackedRef.current = routeKey
      return
    }
    if (lastTrackedRef.current === routeKey) return
    lastTrackedRef.current = routeKey
    trackPageView({
      page_title: route.title,
      route_path: location.pathname,
      content_group: route.contentGroup,
      subject_id: route.subjectId,
      chapter_id: route.chapterId,
      ui_language: lang,
    })
  }, [location.pathname, location.search, route, lang])

  return null
}

function NotFound() {
  const { t } = useI18n()
  return (
    <EmptyState
      title={t('notFound')}
      body={t('notFoundDesc')}
      action={
        <Link to="/" className="btn btn-primary">
          {t('backHome')}
        </Link>
      }
    />
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <I18nProvider>
        <ProgressProvider>
          <HashRouter>
            <RouteAnalytics />
            <Routes>
              <Route element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="schedule" element={<SchedulePage />} />
                <Route path="subjects" element={<SubjectsPage />} />
                <Route path="subject/:subjectId" element={<SubjectPage />} />
                <Route path="subject/:subjectId/chapter/:chapterId" element={<ChapterPage />} />
                <Route path="subject/:subjectId/quiz" element={<QuizPage />} />
                <Route path="subject/:subjectId/chapter/:chapterId/quiz" element={<QuizPage />} />
                <Route path="subject/:subjectId/flashcards" element={<FlashcardsPage />} />
                <Route path="subject/:subjectId/chapter/:chapterId/flashcards" element={<FlashcardsPage />} />
                <Route path="tools" element={<ToolsPage />} />
                <Route path="search" element={<SearchPage />} />
                <Route path="progress" element={<ProgressPage />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </HashRouter>
        </ProgressProvider>
      </I18nProvider>
    </ThemeProvider>
  )
}

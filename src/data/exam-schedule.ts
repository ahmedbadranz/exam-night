export type ExamPeriod = 'morning' | 'evening'

export interface ExamEntry {
  subjectId: string
  courseCode: string
  courseNameEn: string
  courseNameAr: string
  /** ISO 8601 start/end in Egypt local time (UTC+2), used for the countdown. */
  startsAt: string
  endsAt: string
  /** Official timetable times, kept as text for display. */
  startTime: string
  endTime: string
  period: ExamPeriod
}

/** Public URL of the original PDF stored in `public/exam-timetable.pdf`. */
export const schedulePdfUrl = `${import.meta.env.BASE_URL}exam-timetable.pdf`

/** Localized filename suggested when the user downloads the timetable. */
export function schedulePdfName(isAr: boolean) {
  return isAr ? 'جدول الامتحانات.pdf' : 'Exam-Timetable-2026-2027.pdf'
}

/** Official Level 2 first-semester exam timetable, sorted chronologically. */
export const examSchedule: ExamEntry[] = [
  {
    subjectId: 'logical-programming',
    courseCode: 'CS 312',
    courseNameEn: 'Logical Programming',
    courseNameAr: 'البرمجة المنطقية',
    startsAt: '2026-12-27T10:00:00+02:00',
    endsAt: '2026-12-27T12:00:00+02:00',
    startTime: '10:00',
    endTime: '12:00',
    period: 'morning',
  },
  {
    subjectId: 'linear-algebra',
    courseCode: 'BS 201',
    courseNameEn: 'Linear Algebra',
    courseNameAr: 'الجبر الخطي',
    startsAt: '2026-12-31T13:00:00+02:00',
    endsAt: '2026-12-31T15:00:00+02:00',
    startTime: '1:00',
    endTime: '3:00',
    period: 'evening',
  },
  {
    subjectId: 'web',
    courseCode: 'IS 207',
    courseNameEn: 'Web Technology',
    courseNameAr: 'تكنولوجيا الويب',
    startsAt: '2027-01-04T13:00:00+02:00',
    endsAt: '2027-01-04T15:00:00+02:00',
    startTime: '1:00',
    endTime: '3:00',
    period: 'evening',
  },
  {
    subjectId: 'database',
    courseCode: 'IS 206',
    courseNameEn: 'Introduction to Database Systems',
    courseNameAr: 'مقدمة في قواعد البيانات',
    startsAt: '2027-01-10T10:00:00+02:00',
    endsAt: '2027-01-10T12:00:00+02:00',
    startTime: '10:00',
    endTime: '12:00',
    period: 'morning',
  },
  {
    subjectId: 'qa-ac',
    courseCode: 'H 201',
    courseNameEn: 'Quality Assurance & Control',
    courseNameAr: 'ضبط وتوكيد الجودة',
    startsAt: '2027-01-11T10:00:00+02:00',
    endsAt: '2027-01-11T12:00:00+02:00',
    startTime: '10:00',
    endTime: '12:00',
    period: 'morning',
  },
  {
    subjectId: 'data-structure',
    courseCode: 'CS 201',
    courseNameEn: 'Data Structures',
    courseNameAr: 'هياكل البيانات',
    startsAt: '2027-01-14T10:00:00+02:00',
    endsAt: '2027-01-14T12:00:00+02:00',
    startTime: '10:00',
    endTime: '12:00',
    period: 'morning',
  },
  {
    subjectId: 'microprocessor',
    courseCode: 'CS 309',
    courseNameEn: 'Introduction to Microprocessors and Assembly Language',
    courseNameAr: 'مقدمة في المعالجات الدقيقة ولغة التجميع',
    startsAt: '2027-01-18T10:00:00+02:00',
    endsAt: '2027-01-18T12:00:00+02:00',
    startTime: '10:00',
    endTime: '12:00',
    period: 'morning',
  },
]

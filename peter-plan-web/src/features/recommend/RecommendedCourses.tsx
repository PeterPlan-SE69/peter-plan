import RecommendationCard from './RecommendationCard.tsx'
import type { RecommendedCourse } from '../../types/recommendation.ts'

interface RecommendedCoursesProps {
  courses: RecommendedCourse[]
  dismissedCodes: string[]
  savedCodes: string[]
  onToggleSaved: (code: string) => void
  onDismiss: (code: string) => void
  onReset: () => void
}

export default function RecommendedCourses({ courses, dismissedCodes, savedCodes, onToggleSaved, onDismiss, onReset }: RecommendedCoursesProps) {
  const visibleCourses = courses.map((course, index) => ({ course, rank: index + 1 })).filter(({ course }) => !dismissedCodes.includes(course.code))

  return (
    <section aria-labelledby="recommended-heading" className="rounded-[28px] bg-primary p-4 shadow-[0_18px_30px_#c2410c30] lg:rounded-[32px] lg:p-10 lg:shadow-[0_16px_48px_#00000024]">
      <div className="px-1 pt-3 lg:p-0">
        <h2 id="recommended-heading" className="text-[26px] font-bold text-white lg:text-[38px]">แนะนำสำหรับคุณ</h2>
        <p className="mt-1 text-sm text-[#fff1e6] lg:text-base">จัดอันดับจากความสนใจ หมวดที่ยังขาด และรีวิว</p>
      </div>
      {visibleCourses.length > 0 ? (
        <div className={`mt-6 grid gap-3.5 ${visibleCourses.some(({ rank }) => rank === 1) ? 'lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]' : 'lg:grid-cols-1'}`}>
          {visibleCourses.map(({ course, rank }) => (
            <RecommendationCard key={course.code} course={course} rank={rank} saved={savedCodes.includes(course.code)} onToggleSaved={onToggleSaved} onDismiss={onDismiss} />
          ))}
        </div>
      ) : <p className="mt-6 rounded-2xl bg-white p-5 text-ink">ไม่มีรายการแนะนำที่เหลืออยู่</p>}
      {dismissedCodes.length > 0 && <button type="button" onClick={onReset} className="mt-4 cursor-pointer rounded-lg px-2 py-1 text-sm font-bold text-white underline focus-visible:outline-2 focus-visible:outline-offset-2">แสดงรายการที่ซ่อนอีกครั้ง</button>}
    </section>
  )
}

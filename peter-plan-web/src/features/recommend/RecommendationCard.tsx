import CourseRating from './CourseRating.tsx'
import SaveCourseButton from './SaveCourseButton.tsx'
import type { RecommendedCourse } from '../../types/recommendation.ts'

interface RecommendationCardProps {
  course: RecommendedCourse
  rank: number
  saved: boolean
  onToggleSaved: (code: string) => void
  onDismiss: (code: string) => void
}

// การ์ดอันดับหนึ่งและอันดับถัดไปใช้ข้อมูลและปุ่มชุดเดียวกัน
export default function RecommendationCard({ course, rank, saved, onToggleSaved, onDismiss }: RecommendationCardProps) {
  const featured = rank === 1
  return (
    <article className={`overflow-hidden rounded-[20px] bg-white text-[#1f1b16] shadow-[0_5px_12px_#3c14001f] ${featured ? 'lg:row-span-3 lg:h-full' : 'lg:flex lg:items-center lg:gap-4 lg:p-5'}`}>
      <div className={`flex items-center gap-3 ${featured ? 'justify-between bg-[#fdefe0] px-5 py-3 lg:px-7' : 'px-5 pt-4 lg:p-0'}`}>
        <div className="flex items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#cc4a12] text-base font-bold text-white">{rank}</span>
          {featured && <span className="text-sm font-bold">อันดับ 1 สำหรับคุณ</span>}
        </div>
        {featured && <span className="shrink-0 whitespace-nowrap text-sm font-bold text-[#c2410c]">{course.code}</span>}
      </div>
      <div className={`min-w-0 flex-1 px-5 pb-5 ${featured ? 'pt-5 lg:px-7 lg:py-7' : 'pt-2 lg:p-0'}`}>
        {!featured && <p className="text-sm font-bold text-[#c2410c]">{course.code} <span className="font-normal text-[#5f5a54]"> · {course.credits} หน่วยกิต · {course.category} · {course.subject}</span></p>}
        <h3 className={`font-bold ${featured ? 'text-xl lg:text-[30px] lg:leading-tight' : 'mt-1 text-lg'}`}>{course.name}</h3>
        {featured && <p className="mt-1 text-sm text-[#5f5a54]">{course.credits} หน่วยกิต · {course.category} · {course.subject}</p>}
        <p className={`mt-3 text-sm leading-6 text-[#4f4943] ${featured ? 'rounded-[14px] bg-[#fdf5ec] p-4' : ''}`}>{course.reason}</p>
        <ul className="mt-3 hidden flex-wrap gap-2 lg:flex">
          {course.tags.map((tag) => <li key={tag} className="rounded-full bg-[#e3f3e7] px-3 py-1 text-xs text-[#1f6b3a]">✓ {tag}</li>)}
        </ul>
        <div className="mt-3"><CourseRating course={course} /></div>
        <div className={`mt-4 flex gap-2 ${featured ? '' : 'lg:hidden'}`}>
          <ActionButtons course={course} saved={saved} onToggleSaved={onToggleSaved} onDismiss={onDismiss} />
        </div>
      </div>
      {!featured && <div className="hidden w-32 shrink-0 flex-col gap-2 lg:flex"><ActionButtons course={course} saved={saved} onToggleSaved={onToggleSaved} onDismiss={onDismiss} /></div>}
    </article>
  )
}

function ActionButtons({ course, saved, onToggleSaved, onDismiss }: Omit<RecommendationCardProps, 'rank'>) {
  return (
    <>
      <SaveCourseButton code={course.code} saved={saved} onToggleSaved={onToggleSaved} className="flex-1 px-3 lg:px-2" />
      <button type="button" onClick={() => onDismiss(course.code)} className="min-h-11 flex-1 cursor-pointer whitespace-nowrap rounded-full border border-[#c9c1b7] bg-white px-3 text-sm font-bold text-[#1f1b16] motion-safe:transition-colors hover:bg-[#fdf5ec] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:rounded-[10px]">ไม่สนใจ</button>
    </>
  )
}

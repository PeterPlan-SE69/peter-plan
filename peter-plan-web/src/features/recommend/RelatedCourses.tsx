import bookmarkIcon from '../../assets/icons/profile/bookmark.svg'
import Icon from './Icon.tsx'
import CourseRating from './CourseRating.tsx'
import SaveCourseButton from './SaveCourseButton.tsx'
import type { RecommendedCourse } from '../../types/recommendation.ts'

interface RelatedCoursesProps {
  courses: RecommendedCourse[]
  source: { code: string; name: string }
  savedCodes: string[]
  onToggleSaved: (code: string) => void
}

export default function RelatedCourses({ courses, source, savedCodes, onToggleSaved }: RelatedCoursesProps) {
  return (
    <section aria-labelledby="related-heading" className="lg:flex lg:gap-5">
      <div className="rounded-[18px] bg-[#fdf5ec] px-5 py-4 lg:flex lg:w-[24%] lg:shrink-0 lg:flex-col lg:justify-center lg:p-7">
        <span aria-hidden="true" className="mb-4 hidden size-10 items-center justify-center rounded-[10px] bg-[#cc4a12] lg:flex"><Icon src={bookmarkIcon} className="size-6 text-white" /></span>
        <p className="text-xs text-[#5f5a54]">เนื่องจากคุณบันทึก</p>
        <h2 id="related-heading" className="mt-1 text-lg font-bold leading-snug"><span className="text-primary">{source.code}</span> {source.name}</h2>
        <p className="mt-2 text-sm text-[#5f5a54]">วิชาใกล้เคียงที่น่าสนใจ</p>
      </div>
      <div className="-mx-4 mt-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 lg:mx-0 lg:mt-0 lg:grid lg:flex-1 lg:grid-cols-3 lg:overflow-visible lg:p-0">
        {courses.map((course) => {
          const saved = savedCodes.includes(course.code)
          return (
            <article key={course.code} className="flex w-[78%] max-w-[300px] shrink-0 snap-start flex-col rounded-[18px] border border-[#efe6dc] bg-white p-5 lg:w-auto lg:max-w-none">
              <p className="text-sm font-bold text-[#c2410c]">{course.code}</p>
              <h3 className="mt-2 text-lg font-bold text-[#1f1b16]">{course.name}</h3>
              <p className="text-sm text-[#5f5a54]">{course.credits} หน่วยกิต · {course.category}</p>
              <p className="mt-3 flex-1 rounded-xl bg-[#fdf5ec] p-3 text-sm leading-6 text-[#4f4943]">{course.reason}</p>
              <div className="mt-3"><CourseRating course={course} /></div>
              <SaveCourseButton code={course.code} saved={saved} onToggleSaved={onToggleSaved} className="mt-4 px-3" />
            </article>
          )
        })}
      </div>
    </section>
  )
}

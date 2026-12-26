import bookmarkIcon from '../../assets/icons/profile/bookmark.svg'
import Icon from './Icon.tsx'
import CourseRating from './CourseRating.tsx'
import { findCoursesByCodes } from './findCoursesByCodes.ts'
import type { ExploreCategory, RecommendedCourse } from '../../types/recommendation.ts'

interface ExploreCategoriesProps {
  categories: ExploreCategory[]
  selectedId: string
  courses: RecommendedCourse[]
  savedCodes: string[]
  onSelect: (id: string) => void
  onToggleSaved: (code: string) => void
}

export default function ExploreCategories({ categories, selectedId, courses, savedCodes, onSelect, onToggleSaved }: ExploreCategoriesProps) {
  const selected = categories.find((category) => category.id === selectedId) ?? categories[0]
  const selectedCourses = findCoursesByCodes(courses, selected.courseCodes)

  return (
    <section aria-labelledby="explore-heading">
      <h2 id="explore-heading" className="text-2xl font-bold text-[#1f1b16] lg:text-[30px]">สำรวจตามหมวด</h2>
      <p className="mt-1 text-sm text-[#5f5a54]">เรียงจากคะแนนและจำนวนผู้รีวิว เหมือนกันสำหรับทุกคน</p>
      <div aria-label="เลือกหมวดวิชา" className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-2 lg:mx-0 lg:flex-wrap lg:px-0">
        {categories.map((category) => (
          <button key={category.id} type="button" aria-pressed={selected.id === category.id} onClick={() => onSelect(category.id)} className={`min-h-11 shrink-0 cursor-pointer rounded-full border px-4 text-sm font-bold motion-safe:transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${selected.id === category.id ? 'border-primary bg-primary text-white' : 'border-[#dfd5cb] bg-white text-[#1f1b16] hover:bg-[#fdf5ec]'}`}>{category.label}</button>
        ))}
      </div>
      <div className="mt-3 rounded-[20px] bg-[#fcf6f0] p-5 lg:p-7">
        <h3 className="font-bold text-[#c2410c]">{selected.label}</h3>
        <p className="mt-1 text-sm text-[#5f5a54]">{selected.description}</p>
        <ul className="mt-4 grid gap-3 lg:grid-cols-3">
          {selectedCourses.map((course) => {
            const saved = savedCodes.includes(course.code)
            return (
              <li key={course.code} className="flex items-center justify-between gap-3 rounded-xl border border-[#efe6dc] bg-white px-4 py-3">
                <div className="min-w-0"><p className="text-xs font-bold text-[#c2410c]">{course.code}</p><p className="mt-1 font-bold text-[#1f1b16]">{course.name}</p><CourseRating course={course} /></div>
                <button type="button" aria-label={`${saved ? 'เลิกบันทึก' : 'บันทึก'} ${course.code}`} aria-pressed={saved} onClick={() => onToggleSaved(course.code)} className={`flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-lg motion-safe:transition-colors focus-visible:outline-2 focus-visible:outline-primary ${saved ? 'bg-primary-soft' : 'hover:bg-[#fdf5ec]'}`}><Icon src={bookmarkIcon} className="size-6 text-muted" /></button>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

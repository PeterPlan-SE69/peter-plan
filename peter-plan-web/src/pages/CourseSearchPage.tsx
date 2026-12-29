import { useState } from 'react'
import { generatePath, useLocation, useNavigate, useSearchParams } from 'react-router'
import CourseSearchBar from '../features/courses/CourseSearchBar.tsx'
import CurriculumView from '../features/courses/CurriculumView.tsx'
import FilterBubble from '../features/courses/FilterBubble.tsx'
import FilterPanel from '../features/courses/FilterPanel.tsx'
import FilterSummary from '../features/courses/FilterSummary.tsx'
import SavedCoursesView from '../features/courses/SavedCoursesView.tsx'
import { searchCourses } from '../features/courses/searchCourses.ts'
import { useCatalogFilters } from '../features/courses/useCatalogFilters.ts'
import { PATHS } from '../paths.ts'
import type { Course, CourseLinkState } from '../types/course.ts'

// ข้อมูลที่หน้ารับเข้ามา (ใช้เฉพาะไฟล์นี้)
interface CourseSearchPageProps {
  savedCodes: string[]
  onToggleSaved: (code: string) => void
}

// หน้าคลังวิชาเรียน: แถบค้นหา ตัวกรองด้านซ้าย และรายวิชาด้านขวา
// ด้านขวามี 2 แบบ: ตามโครงสร้างหลักสูตร (/courses) และวิชาที่บันทึกไว้ (/courses?view=saved)
export default function CourseSearchPage({ savedCodes, onToggleSaved }: CourseSearchPageProps) {
  const navigate = useNavigate()
  const { search } = useLocation()
  const [params] = useSearchParams()
  // มือถือ: กำลังแก้ตัวกรองอยู่ไหม (แสดงฟอร์ม) กด "ดูหลักสูตร" แล้วฟอร์มจะย่อเป็นการ์ดสรุปและแสดงรายวิชา
  // จอคอมแสดงฟอร์มและรายวิชาพร้อมกันเสมอ จึงไม่ใช้ค่านี้
  const [editing, setEditing] = useState(false)
  const filters = useCatalogFilters(() => setEditing(true))
  const showForm = editing || !filters.year
  const isSavedView = params.get('view') === 'saved'
  // from: จำตัวกรองก่อนเปิดวิชาที่บันทึกไว้ ย้อนกลับแล้วจะได้ไม่ต้องเลือกใหม่
  const from = params.get('from')
  const catalogUrl = from ? `${PATHS.catalog}?${from}` : PATHS.catalog
  const savedUrl = `${PATHS.catalog}?${new URLSearchParams({ view: 'saved', ...(search && { from: search.slice(1) }) })}`
  // เก็บคำค้นหาไว้ที่หน้า แล้วใช้หารายการวิชา
  // API: ส่ง query (ชื่อหรือรหัสวิชา) ไปค้นหา แล้วรับรายการวิชากลับมาแสดง
  const [query, setQuery] = useState('')

  // ข้อมูลให้หน้ารายละเอียดพากลับมาที่เดิม พร้อมตัวกรองที่เลือกไว้
  const majorLabel = filters.major && `${filters.major.name}${filters.year ? ` ปีที่ ${filters.year}` : ''}`
  const linkState: CourseLinkState = {
    backTo: PATHS.catalog + search,
    backLabel: isSavedView ? 'วิชาที่บันทึกไว้' : majorLabel,
  }

  const openCourse = (course: Course) => navigate(generatePath(PATHS.courseDetail, { code: course.code }), { state: linkState })

  return (
    <div className="flex-1 bg-page">
      <div className="mx-auto w-full max-w-[1260px] px-4 pt-5 pb-10 lg:pt-7 lg:pb-24">
        <CourseSearchBar
          query={query}
          onQueryChange={setQuery}
          results={searchCourses(query)}
          onSelect={openCourse}
          savedActive={isSavedView}
          onToggleSavedView={() => navigate(isSavedView ? catalogUrl : savedUrl)}
        />
        <div className="mt-3 flex flex-col gap-9 lg:mt-8 lg:gap-8 lg:flex-row lg:items-start">
          {/* มือถือ: ตอนดูวิชาที่บันทึกไว้ไม่แสดงตัวกรอง */}
          <div className={isSavedView ? 'hidden lg:block' : ''}>
            <FilterBubble editing={showForm} />
            {!showForm && <FilterSummary filters={filters} onEdit={() => setEditing(true)} />}
            <div className={showForm ? '' : 'hidden lg:block'}>
              <FilterPanel
                filters={filters}
                onSubmit={() => {
                  setEditing(false)
                  window.scrollTo(0, 0)
                }}
              />
            </div>
          </div>
          <div className={`min-w-0 flex-1 ${showForm && !isSavedView ? 'hidden lg:block' : ''}`}>
            {isSavedView ? (
              <SavedCoursesView savedCodes={savedCodes} onToggleSaved={onToggleSaved} types={filters.types} linkState={linkState} backTo={catalogUrl} />
            ) : (
              <CurriculumView filters={filters} savedCodes={savedCodes} onToggleSaved={onToggleSaved} linkState={linkState} />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

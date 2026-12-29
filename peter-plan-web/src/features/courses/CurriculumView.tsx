import Dropdown from '../../components/Dropdown.tsx'
import type { CourseLinkState } from '../../types/course.ts'
import Mascot from '../documents/Mascot.tsx'
import CourseRow from './CourseRow.tsx'
import MascotMessage from './MascotMessage.tsx'
import { getSemesters } from './sampleCurriculum.ts'
import type { CatalogFilters } from './useCatalogFilters.ts'

// ข้อมูลที่ส่วนนี้รับเข้ามา (ใช้เฉพาะไฟล์นี้)
interface CurriculumViewProps {
  filters: CatalogFilters
  savedCodes: string[]
  onToggleSaved: (code: string) => void
  linkState: CourseLinkState
}

// ตัวเลือกภาคเรียน ('' = ทั้ง 2 เทอม)
const TERM_OPTIONS = [
  { value: '', label: 'ทั้ง 2 เทอม' },
  { value: '1', label: 'ภาคเรียนที่ 1' },
  { value: '2', label: 'ภาคเรียนที่ 2' },
]

// กล่องข้อความเมื่อไม่มีวิชาให้แสดง
const EmptyNote = ({ children }: { children: string }) => (
  <p className="rounded-3xl bg-surface px-6 py-12 text-center text-subtle shadow-[0px_4px_8px_#0000001a]">{children}</p>
)

// วิชาตามโครงสร้างหลักสูตรของสาขาและชั้นปีที่เลือก แยกเป็นการ์ดภาคเรียนละใบ
export default function CurriculumView({ filters, savedCodes, onToggleSaved, linkState }: CurriculumViewProps) {
  const { major, year, term, types } = filters

  // ยังไม่ได้เลือกสาขา: บอกผู้ใช้ว่าต้องเริ่มตรงไหน
  if (!major) {
    return <MascotMessage title="อยากดูวิชาของสาขาไหน?" description="เลือกคณะ ภาควิชา และสาขา เพื่อดูวิชาตามโครงสร้างหลักสูตร หรือค้นหาจากชื่อและรหัสวิชา" />
  }

  const semesters = year ? getSemesters(major.id, year) : []
  // กรองตามภาคเรียนและประเภทวิชาที่เลือก
  const shown = semesters
    .filter((semester) => !term || semester.term === term)
    .map((semester) => ({ ...semester, courses: semester.courses.filter((course) => types.includes(course.type)) }))

  return (
    <div>
      {/* มือถือไม่มีแถวนี้ เพราะชื่อสาขาอยู่ในการ์ดสรุปตัวกรองแล้ว (sr-only = ยังให้โปรแกรมอ่านหน้าจออ่านชื่อได้) */}
      <div className="flex items-center justify-between gap-4 max-lg:sr-only">
        <div className="flex min-w-0 items-center gap-4 lg:gap-6">
          <Mascot small />
          <h1 className="text-xl font-bold text-ink lg:text-[26px]">สาขา{major.name}</h1>
        </div>
        {semesters.length > 0 && (
          <div className="hidden w-[182px] lg:block">
            <Dropdown label="เลือกภาคเรียน" options={TERM_OPTIONS} value={term ? String(term) : ''} onChange={filters.setTerm} />
          </div>
        )}
      </div>

      {/* key: เปลี่ยนสาขาหรือชั้นปีแล้วสร้างใหม่ การ์ดจะค่อยๆ เลื่อนขึ้นมา (starting:) */}
      <div key={`${major.id}-${year}`} className="flex flex-col gap-[18px] lg:mt-5 lg:gap-8 duration-300 ease-out motion-safe:transition starting:translate-y-2 starting:opacity-0">
        {!year && <EmptyNote>เลือกชั้นปีเพื่อดูรายวิชา</EmptyNote>}
        {year && semesters.length === 0 && <EmptyNote>{`ยังไม่มีข้อมูลรายวิชาของชั้นปีที่ ${year}`}</EmptyNote>}
        {shown.map((semester) => (
          <section key={semester.term} aria-labelledby={`term-${semester.term}`} className="overflow-hidden rounded-3xl bg-surface shadow-[0px_4px_8px_#0000001a]">
            {/* หัวการ์ด: มือถือเป็นสีส้มไล่เฉด จอคอมเป็นสีครีม */}
            <div className="flex min-h-[60px] items-center justify-between gap-3 bg-linear-to-r from-primary to-[#f1a144] px-5 text-xl font-bold text-surface lg:min-h-[63px] lg:border-b lg:border-divider lg:bg-primary-soft lg:bg-none lg:pr-12 lg:pl-[39px] lg:text-primary">
              <h2 id={`term-${semester.term}`}>ภาคเรียนที่ {semester.term}</h2>
              {/* รวมหน่วยกิตของวิชาที่แสดงอยู่ */}
              <p>รวม {semester.courses.reduce((sum, course) => sum + course.credits, 0)} หน่วยกิต</p>
            </div>
            {semester.courses.length > 0 ? (
              <ul className="divide-y divide-field">
                {semester.courses.map((course) => (
                  <li key={course.code}>
                    <CourseRow course={course} saved={savedCodes.includes(course.code)} onToggleSaved={onToggleSaved} linkState={linkState} />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="px-6 py-10 text-center text-subtle">ไม่มีวิชาในประเภทที่เลือก</p>
            )}
          </section>
        ))}
      </div>
    </div>
  )
}

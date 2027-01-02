import type { CourseLinkState, CourseType } from '../../types/course.ts'
import CourseRow from './CourseRow.tsx'
import { findCourses } from './findCourses.ts'
import MascotMessage from './MascotMessage.tsx'
import MobileBackLink from './MobileBackLink.tsx'

// ข้อมูลที่ส่วนนี้รับเข้ามา (ใช้เฉพาะไฟล์นี้)
interface SavedCoursesViewProps {
  savedCodes: string[]
  onToggleSaved: (code: string) => void
  // ประเภทวิชาที่ติ๊กไว้ในตัวกรอง
  types: CourseType[]
  linkState: CourseLinkState
  // หน้าที่ปุ่มย้อนกลับพาไป
  backTo: string
}

// วิชาที่บันทึกไว้ แยกเป็นกลุ่มตามคณะหรือ GEN วิชาละ 1 การ์ด
export default function SavedCoursesView({ savedCodes, onToggleSaved, types, linkState, backTo }: SavedCoursesViewProps) {
  const courses = findCourses(savedCodes).filter((course) => types.includes(course.type))
  // ชื่อกลุ่มที่ไม่ซ้ำกัน เรียงตามวิชาที่บันทึกก่อน
  const groups = [...new Set(courses.map((course) => course.group))]

  return (
    <div className="duration-300 ease-out motion-safe:transition starting:translate-y-2 starting:opacity-0">
      <div className="mb-2 lg:hidden">
        <MobileBackLink to={backTo} />
      </div>
      <MascotMessage
        title="ตอนนี้คุณกำลังดู “วิชาที่คุณบันทึกไว้”"
        // มือถือไม่มีตัวกรองในหน้านี้ จึงซ่อนคำอธิบาย และใช้ปุ่มย้อนกลับแทน
        description={<span className="hidden lg:inline">หากต้องการค้นหาวิชา สามารถกดค้นหา หรือเลือกคณะเพื่อดูวิชาตามโครงสร้างหลักสูตร</span>}
      />
      {groups.map((group) => (
        <section key={group} className="mt-7">
          <h2 className="mb-2.5 text-ink">รายวิชา {group}</h2>
          <ul className="flex flex-col gap-3">
            {courses
              .filter((course) => course.group === group)
              .map((course) => (
                <li key={course.code} className="overflow-hidden rounded-3xl bg-surface shadow-[0px_4px_8px_#0000001a] lg:py-[5px] lg:has-[a:hover]:bg-hover">
                  <CourseRow course={course} saved onToggleSaved={onToggleSaved} linkState={linkState} />
                </li>
              ))}
          </ul>
        </section>
      ))}
      {courses.length === 0 && (
        <p className="mt-7 rounded-3xl bg-surface px-6 py-12 text-center text-subtle shadow-[0px_4px_8px_#0000001a]">
          {savedCodes.length === 0 ? 'ยังไม่มีวิชาที่บันทึกไว้ กดไอคอนบันทึกที่วิชาที่สนใจได้เลย' : 'ไม่มีวิชาที่บันทึกไว้ในประเภทที่เลือก'}
        </p>
      )}
    </div>
  )
}

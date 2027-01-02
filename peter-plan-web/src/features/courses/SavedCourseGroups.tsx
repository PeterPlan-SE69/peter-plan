import type { CatalogCourse, CourseLinkState } from '../../types/course.ts'
import CourseRow from './CourseRow.tsx'

// ข้อมูลที่ส่วนนี้รับเข้ามา (ใช้เฉพาะไฟล์นี้)
interface SavedCourseGroupsProps {
  courses: CatalogCourse[]
  onToggleSaved: (code: string) => void
  linkState: CourseLinkState
}

// รายการวิชาที่บันทึกไว้ แยกเป็นกลุ่มตามคณะหรือ GEN วิชาละ 1 การ์ด
// ใช้ทั้งในหน้าคลังวิชาเรียน (/courses?view=saved) และหน้าวิชาที่บันทึก (/saved)
export default function SavedCourseGroups({ courses, onToggleSaved, linkState }: SavedCourseGroupsProps) {
  // ชื่อกลุ่มที่ไม่ซ้ำกัน เรียงตามวิชาที่บันทึกก่อน
  const groups = [...new Set(courses.map((course) => course.group))]

  return groups.map((group) => (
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
  ))
}

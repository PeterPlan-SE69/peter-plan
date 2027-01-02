import MascotMessage from '../features/courses/MascotMessage.tsx'
import SavedCourseGroups from '../features/courses/SavedCourseGroups.tsx'
import { findCourses } from '../features/courses/findCourses.ts'
import { PATHS } from '../paths.ts'
import type { CourseLinkState } from '../types/course.ts'

// ข้อมูลที่หน้ารับเข้ามา (ใช้เฉพาะไฟล์นี้)
interface SavedCoursesPageProps {
  savedCodes: string[]
  onToggleSaved: (code: string) => void
}

// กดวิชาแล้วไปหน้ารายละเอียด ลิงก์ย้อนกลับจะพากลับมาหน้านี้
const linkState: CourseLinkState = { backTo: PATHS.saved, backLabel: 'วิชาที่บันทึกไว้' }

// หน้าวิชาที่บันทึกไว้ (เปิดจากเมนูโปรไฟล์): แสดงทุกวิชาที่บันทึก แยกกลุ่มตามคณะหรือ GEN
// ใช้ข้อมูลชุดเดียวกับปุ่มบันทึกในหน้าคลังวิชาเรียน กดเอาบันทึกออกแล้ววิชาจะหายจากหน้านี้ทันที
export default function SavedCoursesPage({ savedCodes, onToggleSaved }: SavedCoursesPageProps) {
  const courses = findCourses(savedCodes)

  return (
    <div className="flex-1 bg-page">
      <div className="mx-auto w-full max-w-[1260px] px-4 pt-5 pb-10 lg:pt-8 lg:pb-24">
        <MascotMessage title="วิชาที่คุณบันทึกไว้" />
        <SavedCourseGroups courses={courses} onToggleSaved={onToggleSaved} linkState={linkState} />
        {courses.length === 0 && (
          <p className="mt-7 rounded-3xl bg-surface px-6 py-12 text-center text-subtle shadow-[0px_4px_8px_#0000001a]">
            ยังไม่มีวิชาที่บันทึกไว้ กดไอคอนบันทึกที่วิชาที่สนใจในหน้าคลังวิชาเรียนได้เลย
          </p>
        )}
      </div>
    </div>
  )
}

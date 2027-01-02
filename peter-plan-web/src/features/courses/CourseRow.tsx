import { generatePath, Link } from 'react-router'
import { PATHS } from '../../paths.ts'
import type { CatalogCourse, CourseLinkState } from '../../types/course.ts'
import BookmarkButton from './BookmarkButton.tsx'
import CourseBadge from './CourseBadge.tsx'

// ข้อมูลที่แถววิชารับเข้ามา (ใช้เฉพาะไฟล์นี้)
interface CourseRowProps {
  course: CatalogCourse
  saved: boolean
  onToggleSaved: (code: string) => void
  // หน้าที่จะให้ลิงก์ย้อนกลับพากลับมา
  linkState: CourseLinkState
}

// วิชา 1 แถว: รหัส ชื่อ ประเภท หน่วยกิต และปุ่มบันทึก ใช้ทั้งในตารางภาคเรียนและวิชาที่บันทึกไว้
// กดตรงไหนของแถวก็เปิดหน้ารายละเอียด ยกเว้นช่องเลือกวิชา (isSlot) ที่ไม่ใช่วิชาจริง
export default function CourseRow({ course, saved, onToggleSaved, linkState }: CourseRowProps) {
  return (
    <div
      className={`relative flex min-h-16 items-start gap-2 py-3 pr-4 pl-6 text-ink motion-safe:transition-colors lg:items-center lg:py-2 lg:pr-[26px] lg:pl-[39px] ${
        course.isSlot ? '' : 'hover:bg-hover has-[a:focus-visible]:bg-hover'
      }`}
    >
      {/* มือถือ: รหัส ชื่อ และป้ายกับหน่วยกิต เรียงลงมา จอคอม: อยู่แถวเดียวกัน */}
      <div className="flex min-w-0 flex-1 flex-col gap-2.5 lg:flex-row lg:items-center lg:gap-4">
        <div className="flex min-w-0 flex-1 flex-col lg:flex-row">
          <span className="shrink-0 font-bold lg:w-[106px]">{course.code}</span>
          {course.isSlot ? (
            <span className="min-w-0">{course.name}</span>
          ) : (
            // after: ขยายพื้นที่กดของลิงก์ให้เต็มแถว
            <Link
              to={generatePath(PATHS.courseDetail, { code: course.code })}
              state={linkState}
              className="min-w-0 outline-none after:absolute after:inset-0 focus-visible:underline"
            >
              {course.name}
            </Link>
          )}
        </div>
        <div className="flex items-center gap-6 lg:gap-4">
          <CourseBadge type={course.type} />
          <span className="whitespace-nowrap lg:w-[92px] lg:text-center">{course.credits} หน่วยกิต</span>
        </div>
      </div>
      {/* วิชาเสรีเลือกได้ทุกวิชา จึงไม่มีปุ่มบันทึกตามดีไซน์ แต่เว้นที่ไว้ให้คอลัมน์ตรงกัน */}
      <div className="size-10 shrink-0">
        {!(course.isSlot && course.type === 'free') && <BookmarkButton code={course.code} saved={saved} onToggleSaved={onToggleSaved} />}
      </div>
    </div>
  )
}

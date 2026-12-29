import { Link } from 'react-router'
import bookmarkFilledIcon from '../../assets/icons/courses/bookmark-filled.svg'
import bookmarkIcon from '../../assets/icons/search/bookmark-empty.svg'
import type { CatalogCourse } from '../../types/course.ts'
import CourseBadge from '../courses/CourseBadge.tsx'
import MobileBackLink from '../courses/MobileBackLink.tsx'

// ข้อมูลที่หัวหน้ารายละเอียดรับเข้ามา (ใช้เฉพาะไฟล์นี้)
interface CourseHeaderProps {
  course: CatalogCourse
  backTo: string
  backLabel?: string
  saved: boolean
  onToggleSaved: (code: string) => void
}

// ส่วนหัว: ลิงก์ย้อนกลับ รหัส ชื่อวิชา ป้าย และปุ่มบันทึก
export default function CourseHeader({ course, backTo, backLabel, saved, onToggleSaved }: CourseHeaderProps) {
  return (
    // pb เผื่อพื้นที่ให้การ์ดขาวข้างล่างขึ้นมาทับ
    // มือถือเป็นสีไล่เฉด จอคอมเป็นสีครีม
    <div className="relative bg-linear-100 from-[#fdceaf] to-[#f9e6b4] px-4 pt-3.5 pb-14 lg:bg-primary-soft lg:bg-none lg:px-[104px] lg:pt-8 lg:pb-[126px]">
      <MobileBackLink to={backTo} />
      <Link to={backTo} className="group -ml-[29px] hidden min-h-8 items-center gap-3 rounded font-bold text-muted hover:text-primary lg:inline-flex">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0 fill-none stroke-current stroke-2 motion-safe:transition-transform group-hover:-translate-x-1">
          <path d="M15 3 L8 12 L15 21" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        ย้อนกลับไปคลังรายวิชา{backLabel && ` - ${backLabel}`}
      </Link>
      <div className="mt-1.5 flex items-start justify-between gap-4 lg:gap-5">
        <div className="min-w-0">
          <p className="text-[22px] leading-8 font-bold text-primary lg:text-2xl">{course.code}</p>
          <h1 className="text-2xl font-bold text-ink lg:text-[32px] lg:leading-[44px]">{course.nameTh ?? course.name}</h1>
          {/* มีชื่อไทยแล้ว จึงแสดงชื่ออังกฤษเป็นบรรทัดรอง */}
          {course.nameTh && <p className="text-ink">{course.name}</p>}
          <div className="mt-2 flex flex-wrap gap-2.5 lg:mt-2.5">
            <CourseBadge type={course.type} />
            <span className="flex h-[30px] w-[135px] items-center justify-center rounded-full bg-field text-ink lg:w-[136px]">{course.credits} หน่วยกิต</span>
          </div>
        </div>
        {/* มือถือเป็นปุ่มวงกลมมีแต่ไอคอน จอคอมมีข้อความด้วย */}
        <button
          type="button"
          aria-pressed={saved}
          onClick={() => onToggleSaved(course.code)}
          className={`flex size-11 shrink-0 cursor-pointer items-center justify-center gap-2.5 rounded-full bg-surface font-bold shadow-[0px_4px_8px_#0000001a] lg:h-12 lg:w-[163px] lg:shadow-none hover:bg-hover focus-visible:outline-2 focus-visible:outline-primary motion-safe:transition motion-safe:active:scale-95 ${
            saved ? 'text-primary' : 'text-ink'
          }`}
        >
          <img alt="" src={saved ? bookmarkFilledIcon : bookmarkIcon} className="size-6" />
          <span className="max-lg:sr-only">{saved ? 'บันทึกแล้ว' : 'บันทึกวิชานี้'}</span>
        </button>
      </div>
    </div>
  )
}

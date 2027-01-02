import type { CourseType } from '../../types/course.ts'
import { COURSE_TYPES } from './courseTypes.ts'

// ป้ายประเภทวิชา สีเปลี่ยนตามประเภท
export default function CourseBadge({ type }: { type: CourseType }) {
  const { label, badgeClass } = COURSE_TYPES.find((item) => item.type === type)!
  return (
    <span className={`inline-flex h-[30px] w-[135px] shrink-0 items-center justify-center rounded-full text-base lg:w-[140px] ${badgeClass}`}>
      {label}
    </span>
  )
}

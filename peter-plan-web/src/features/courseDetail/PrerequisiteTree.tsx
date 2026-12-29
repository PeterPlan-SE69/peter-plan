import { generatePath, Link } from 'react-router'
import { PATHS } from '../../paths.ts'
import type { CatalogCourse, CourseLinkState } from '../../types/course.ts'
import { findCourses } from '../courses/findCourses.ts'

// ข้อมูลที่แผนผังรับเข้ามา (ใช้เฉพาะไฟล์นี้)
interface PrerequisiteTreeProps {
  course: CatalogCourse
  linkState: CourseLinkState
  // วิชาที่กำลังดูอยู่ (กล่องบนสุดสีส้มอ่อน)
  isRoot?: boolean
}

const boxClass = 'flex min-h-[72px] flex-col items-center justify-center rounded-[14px] border px-1 py-1 text-center text-sm min-[375px]:text-base lg:min-h-[53px] lg:w-[250px]'

// แผนผังวิชาบังคับก่อน: ลูกศรชี้จากวิชาที่ต้องเรียนก่อน ขึ้นไปหาวิชาที่เรียนต่อได้
// เรียกตัวเองซ้ำเพื่อวาดวิชาบังคับก่อนของวิชาถัดลงไป จึงรองรับกี่ชั้นก็ได้
export default function PrerequisiteTree({ course, linkState, isRoot = false }: PrerequisiteTreeProps) {
  const prerequisites = findCourses(course.prerequisites ?? [])
  const name = course.nameTh ?? course.name

  return (
    <div className="flex flex-col items-center">
      {isRoot ? (
        <div className={`${boxClass} w-[171px] border-field-border bg-required text-required-ink`}>
          <span>{course.code}</span>
          <strong>{name}</strong>
        </div>
      ) : (
        // กดกล่องแล้วไปดูรายละเอียดของวิชานั้นต่อได้
        <Link
          to={generatePath(PATHS.courseDetail, { code: course.code })}
          state={linkState}
          className={`${boxClass} w-[132px] border-divider bg-white text-ink min-[375px]:w-[142px] hover:border-primary hover:bg-hover focus-visible:outline-2 focus-visible:outline-primary motion-safe:transition-colors`}
        >
          <span>{course.code}</span>
          <span>{name}</span>
        </Link>
      )}

      {prerequisites.length > 0 && (
        <>
          {/* ลูกศรชี้ขึ้น */}
          <svg aria-hidden="true" viewBox="0 0 16 60" className="h-[60px] w-4 fill-none stroke-primary stroke-2">
            <path d="M8 60 V2 M1.5 8.5 L8 2 L14.5 8.5" />
          </svg>
          <ul className="flex">
            {prerequisites.map((item, index) => (
              // มีหลายวิชา: ลากเส้นแนวนอนเชื่อมกัน (before = ครึ่งซ้าย, after = ครึ่งขวา) แล้วลงมาหาแต่ละกล่อง
              // วิชาแรกไม่มีครึ่งซ้าย วิชาสุดท้ายไม่มีครึ่งขวา
              <li
                key={item.code}
                className={`relative flex flex-col items-center px-1 min-[375px]:px-3 lg:px-[46px] ${
                  index > 0 ? 'before:absolute before:top-0 before:right-1/2 before:left-0 before:h-0.5 before:bg-primary' : ''
                } ${index < prerequisites.length - 1 ? 'after:absolute after:top-0 after:right-0 after:left-1/2 after:h-0.5 after:bg-primary' : ''}`}
              >
                {prerequisites.length > 1 && <span aria-hidden="true" className="h-8 w-0.5 bg-primary" />}
                <PrerequisiteTree course={item} linkState={linkState} />
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

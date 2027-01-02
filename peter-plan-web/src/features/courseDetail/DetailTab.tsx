import type { CatalogCourse, CourseLinkState } from '../../types/course.ts'
import { findCourses } from '../courses/findCourses.ts'
import PrerequisiteTree from './PrerequisiteTree.tsx'

// สรุปแผนผังเป็นข้อความ เช่น "CSS335 ต้องผ่าน CSS222 และ CSS112", "CSS222 ต้องผ่าน CSS111"
function describePrerequisites(course: CatalogCourse): string[] {
  const codes = course.prerequisites ?? []
  if (codes.length === 0) return []
  return [`${course.code} ต้องผ่าน ${codes.join(' และ ')}`, ...findCourses(codes).flatMap(describePrerequisites)]
}

// แท็บ "รายละเอียดวิชา": คำอธิบายรายวิชา และวิชาบังคับก่อน
export default function DetailTab({ course, linkState }: { course: CatalogCourse; linkState: CourseLinkState }) {
  const hasPrerequisites = course.prerequisites && course.prerequisites.length > 0

  return (
    <>
      <h2 className="text-xl font-bold text-ink lg:text-2xl">ข้อมูลรายวิชา</h2>
      {course.description ? (
        <p className="mt-1 max-w-[900px] indent-5 leading-6 text-ink lg:indent-20">{course.description}</p>
      ) : (
        <p className="mt-1 text-subtle">ยังไม่มีข้อมูลรายวิชา</p>
      )}

      <h2 className="mt-12 text-xl font-bold text-ink lg:mt-16 lg:text-2xl">รายวิชาบังคับก่อน</h2>
      {hasPrerequisites ? (
        <>
          {/* แผนผังกว้างกว่าจอให้เลื่อนในกรอบ */}
          <div className="mt-8 overflow-x-auto pb-2 lg:mt-16">
            <div className="mx-auto w-max">
              <PrerequisiteTree course={course} linkState={linkState} isRoot />
            </div>
          </div>
          {/* มือถือไม่แสดงข้อความนี้ตามดีไซน์ แต่โปรแกรมอ่านหน้าจอยังอ่านได้ */}
          <p className="text-subtle max-lg:sr-only lg:mt-24">{[...new Set(describePrerequisites(course))].join(' - ')}</p>
        </>
      ) : (
        <p className="mt-1 text-subtle">{course.prerequisites ? 'ไม่มีวิชาบังคับก่อน' : 'ยังไม่มีข้อมูลวิชาบังคับก่อน'}</p>
      )}
    </>
  )
}

import type { RecommendedCourse } from '../../types/recommendation.ts'

// คืนวิชาตามลำดับรหัส และข้ามรหัสที่ไม่มีในข้อมูล
export function findCoursesByCodes(courses: RecommendedCourse[], codes: string[]) {
  return codes.flatMap((code) => courses.filter((course) => course.code === code))
}

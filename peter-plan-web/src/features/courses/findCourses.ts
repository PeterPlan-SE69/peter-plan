import type { CatalogCourse } from '../../types/course.ts'
import { sampleCourses } from './sampleCourses.ts'

// หาวิชาเดียวจากรหัส (ไม่สนตัวพิมพ์เล็กหรือใหญ่ เผื่อผู้ใช้พิมพ์ URL เอง)
// API: เปลี่ยนเป็นขอข้อมูลวิชาจาก backend ด้วยรหัสวิชา
export function findCourse(code: string): CatalogCourse | undefined {
  return sampleCourses.find((course) => course.code.toLowerCase() === code.toLowerCase())
}

// หาหลายวิชาตามลำดับของรหัส รหัสที่ไม่มีในข้อมูลจะถูกข้ามไป
export function findCourses(codes: string[]): CatalogCourse[] {
  return codes.map(findCourse).filter((course) => course !== undefined)
}

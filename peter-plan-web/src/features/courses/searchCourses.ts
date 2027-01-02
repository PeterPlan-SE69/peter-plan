import type { CatalogCourse } from '../../types/course.ts'
import { sampleCourses } from './sampleCourses.ts'

// หาวิชาที่รหัสหรือชื่อ (ไทยหรืออังกฤษ) มีคำที่พิมพ์ ไม่สนตัวพิมพ์เล็กหรือใหญ่
// API: ตอนต่อ backend ให้เปลี่ยนฟังก์ชันนี้เป็นการเรียก API ค้นหา โดยส่ง query ไป
export function searchCourses(query: string): CatalogCourse[] {
  const keyword = query.trim().toLowerCase()
  if (!keyword) return []
  return sampleCourses.filter(
    (course) => !course.isSlot && `${course.code} ${course.name} ${course.nameTh ?? ''}`.toLowerCase().includes(keyword),
  )
}

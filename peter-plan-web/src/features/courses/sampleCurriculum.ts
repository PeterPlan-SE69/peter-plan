import type { Semester } from '../../types/course.ts'
import { findCourses } from './findCourses.ts'

// รหัสวิชาของแต่ละภาคเรียน: สาขา -> ชั้นปี -> ภาคเรียนที่ 1 และ 2
// ตอนนี้มีเฉพาะวิทยาการคอมพิวเตอร์ประยุกต์ ปี 3 ตามภาพดีไซน์
const curriculum: Record<string, Record<number, string[][]>> = {
  'applied-cs': {
    3: [
      ['CSS342', 'CSS324', 'CSS335', 'CSS3xx', 'XXXxxx'],
      ['CSS342', 'CSS324', 'CSS336', 'CSS3xx', 'XXXxxx'],
    ],
  },
}

// หาวิชาตามโครงสร้างหลักสูตร ถ้ายังไม่มีข้อมูลจะได้รายการว่าง
// API: ส่ง majorId และ year ไปขอโครงสร้างหลักสูตรจาก backend แทนฟังก์ชันนี้
export function getSemesters(majorId: string, year: number): Semester[] {
  const semesters = curriculum[majorId]?.[year] ?? []
  return semesters.map((codes, index) => ({ term: index + 1, courses: findCourses(codes) }))
}

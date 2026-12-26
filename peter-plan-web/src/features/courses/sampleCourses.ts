import type { Course } from '../../types/course.ts'

// ข้อมูลตัวอย่าง (mock data) ตามภาพดีไซน์
// API: เปลี่ยนเป็นรายวิชาจริงจาก API ค้นหาวิชา รูปแบบข้อมูลดูที่ types/course.ts
export const sampleCourses: Course[] = [
  { code: 'GEN111', name: 'Man and Ethics of Living' },
  { code: 'GEN2xx', name: 'The Philosophy of Sufficiency Economy' },
  { code: 'GEN3xx', name: 'Mind Development through Buddhism for a Fulfilling Life' },
  { code: 'GEN4xx', name: 'Ethics in Science-based Society' },
]

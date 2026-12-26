import type { Course } from './course.ts'

// ข้อมูลที่หน้าแนะนำต้องใช้เพิ่มเติมจากข้อมูลพื้นฐานของรายวิชา
export interface RecommendedCourse extends Course {
  credits: number
  category: string
  subject: string
  reason: string
  rating: number | null
  reviewCount: number
  tags: string[]
}

export interface ExploreCategory {
  id: string
  label: string
  description: string
  courseCodes: string[]
}

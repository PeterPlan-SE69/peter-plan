import type { ReportedReview } from '../../../types/admin.ts'

// API: ข้อมูลตัวอย่าง เปลี่ยนเป็นดึงรีวิวที่ถูกรายงานจาก backend
const base = {
  courseCode: 'CSS 221',
  authorId: '67090400438',
  reason: 'ข้อความไม่เหมาะสม',
  content: 'วิชานี้แ**งไม่ได้เรื่องเลยเบื่อว่ะ',
  writtenAt: '2026-11-17T09:00',
  reportCount: 3,
} as const

export const SAMPLE_REVIEWS: ReportedReview[] = ['r1', 'r2', 'r3', 'r4'].map((id) => ({ ...base, id }))

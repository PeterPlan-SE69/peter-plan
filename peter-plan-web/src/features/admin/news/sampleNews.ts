import type { NewsPost } from '../../../types/admin.ts'

// API: ข้อมูลตัวอย่าง เปลี่ยนเป็นดึงประวัติการโพสต์จาก backend
const base = {
  title: 'ประกาศปิดระบบชั่วคราว',
  message: 'ระบบลงทะเบียนเปิดวันที่ 1 ธันวาคม เวลา 09:00',
  link: '',
  sentAt: '2026-11-18T10:30',
  status: 'sent',
} as const

export const SAMPLE_NEWS: NewsPost[] = [
  { ...base, id: 'n1', category: 'ทั่วไป', audience: 'ทุกคน' },
  { ...base, id: 'n2', category: 'สำคัญ', audience: 'ปี 1' },
  { ...base, id: 'n3', category: 'ทั่วไป', audience: 'ทุกคน' },
]

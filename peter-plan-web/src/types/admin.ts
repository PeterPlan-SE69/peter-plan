// type ของหน้าผู้ดูแลระบบ ใช้ร่วมกันระหว่างหน้า ฟอร์ม และตาราง

// sent = ส่ง/เผยแพร่แล้ว, scheduled = ตั้งเวลาไว้ ยังไม่ถึงกำหนด
export type PublishStatus = 'sent' | 'scheduled'

export type NewsCategory = 'ทั่วไป' | 'สำคัญ'

export interface NewsPost {
  id: string
  title: string
  message: string
  // ลิงก์ปลายทางเมื่อกดแจ้งเตือน (เว้นว่างได้)
  link: string
  category: NewsCategory
  // ข้อความบอกกลุ่มผู้รับ เช่น "ทุกคน" หรือ "ปี 1"
  audience: string
  // วันเวลาแบบ ISO เช่น "2026-11-18T10:30"
  sentAt: string
  status: PublishStatus
}

export interface Banner {
  id: string
  description: string
  link: string
  // ช่วงเวลาแสดง แบบ ISO
  startAt: string
  endAt: string
  status: PublishStatus
  // ข้อความรายละเอียดในแถวที่กางออก
  detail: string
}

export const REPORT_REASONS = [
  'สแปมหรือโฆษณา',
  'ข้อความไม่เหมาะสม',
  'เปิดเผยข้อมูลส่วนบุคคล',
  'ไม่เกี่ยวกับวิชา',
  'อื่นๆ',
] as const

export type ReportReason = (typeof REPORT_REASONS)[number]

export interface ReportedReview {
  id: string
  courseCode: string
  authorId: string
  reason: ReportReason
  content: string
  writtenAt: string
  reportCount: number
}

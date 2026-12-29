import type { Banner } from '../../../types/admin.ts'

// API: ข้อมูลตัวอย่าง เปลี่ยนเป็นดึงภาพประกาศจาก backend (เรียงตามลำดับที่แสดง)
const base = {
  link: '',
  startAt: '2026-11-18T10:30',
  endAt: '2026-12-25T10:30',
  status: 'sent',
} as const

export const SAMPLE_BANNERS: Banner[] = [
  {
    ...base,
    id: 'b1',
    description: 'Happy Halloween',
    detail: 'ในช่วงวันที่ 21 พ.ค 2569 ในวัน halloween จะมีจัดงานในหมวดวิชา lng ขอชวนทุกคนเข้าร่วมได้ที่ตึกศิลปะ',
  },
  { ...base, id: 'b2', description: 'กิจกรรมแนะแนวหลักสูตร', detail: '' },
  { ...base, id: 'b3', description: 'กิจกรรมแนะแนวหลักสูตร', detail: '' },
]

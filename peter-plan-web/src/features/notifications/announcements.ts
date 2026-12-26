import type { Announcement } from '../../types/notification.ts'

// ข้อมูลตัวอย่าง ให้เปลี่ยนเป็นข้อมูลจริงเมื่อมี API
// API: ดึงรายการประกาศ รูปแบบข้อมูลดูที่ types/notification.ts
export const sampleAnnouncements: Announcement[] = [
  {
    id: 'add-drop',
    important: true,
    title: 'ประกาศวันเพิ่ม-ลด เปลี่ยนกลุ่ม',
    subtitle: 'ลงทะเบียนล่าช้า (มีค่าปรับ) ภาคเรียนที่ 1 / 2569',
    period: 'วันที่ 3 – 14 ส.ค. 2569',
    publishedAt: '2 ส.ค. 2569',
  },
  {
    id: 'withdraw',
    important: true,
    title: 'ประกาศวันลดรายวิชาปกติ',
    subtitle: 'ภาคเรียนที่ 1 / 2569',
    period: 'วันที่ 3 ส.ค. – 18 ก.ย. 2569',
    note: {
      text: 'กรณีลดภายใน 2 สัปดาห์แรกจะได้เงินคืนค่าหน่วยกิต',
      highlight: '80%',
      extra: 'ยกเว้นหลักสูตรเหมาจ่าย',
    },
    publishedAt: '2 ส.ค. 2569',
  },
]

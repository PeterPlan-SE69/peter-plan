import type { Announcement } from '../../types/notification.ts'

// ข้อมูลตัวอย่าง ให้เปลี่ยนเป็นข้อมูลจริงเมื่อมี API
export const sampleAnnouncements: Announcement[] = [
  {
    id: 'add-drop',
    kind: 'add',
    important: true,
    title: 'เพิ่ม-ลด และเปลี่ยนกลุ่ม',
    subtitle: 'รวมลงทะเบียนล่าช้า (มีค่าปรับ) · ภาคเรียน 1/2569',
    period: '3 – 14 ส.ค. 2569',
    publishedAt: '2 ส.ค. 2569',
  },
  {
    id: 'withdraw',
    kind: 'drop',
    important: true,
    title: 'ลดรายวิชาปกติ',
    subtitle: 'ภาคเรียน 1/2569',
    period: '3 ส.ค. – 18 ก.ย. 2569',
    note: {
      text: 'ลดภายใน 2 สัปดาห์แรก ได้เงินคืนค่าหน่วยกิต',
      highlight: '80%',
      extra: '(ยกเว้นหลักสูตรเหมาจ่าย)',
    },
    publishedAt: '2 ส.ค. 2569',
  },
]

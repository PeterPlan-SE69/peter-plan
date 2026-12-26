import type { Student } from '../../types/user.ts'

// ข้อมูลตัวอย่างจาก Figma ให้เปลี่ยนเป็นข้อมูลจริงเมื่อมีระบบล็อกอิน
// API (SSO): ดึงชื่อและรหัสนักศึกษาของคนที่ล็อกอินอยู่ รูปแบบข้อมูลดูที่ types/user.ts
export const sampleStudent: Student = {
  name: 'นายมดตัวน้อย มดใจ',
  studentId: '6755555555',
}

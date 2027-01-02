import type { CourseType } from '../../types/course.ts'

// ชื่อและสีของประเภทวิชา ใช้ทั้งป้ายและช่องติ๊กในตัวกรอง (ค่าสีอยู่ที่ index.css)
export const COURSE_TYPES: { type: CourseType; label: string; badgeClass: string }[] = [
  { type: 'required', label: 'วิชาบังคับ', badgeClass: 'bg-required text-required-ink' },
  { type: 'elective', label: 'วิชาเลือกสาขา', badgeClass: 'bg-elective text-elective-ink' },
  { type: 'free', label: 'วิชาเสรี', badgeClass: 'bg-free text-free-ink' },
]

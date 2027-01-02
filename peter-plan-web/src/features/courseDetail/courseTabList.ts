// แท็บทั้งหมดของหน้ารายละเอียดวิชา id ใช้ใน URL เช่น ?tab=contact
// shortLabel คือชื่อบนมือถือ ซึ่งมีที่น้อยกว่า
export const COURSE_TABS = [
  { id: 'detail', label: 'รายละเอียดวิชา', shortLabel: 'รายละเอียด' },
  { id: 'sections', label: 'เซคที่เปิดสอน', shortLabel: 'เซคที่เปิด' },
  { id: 'reviews', label: 'รีวิวรายวิชา', shortLabel: 'รีวิวรายวิชา' },
  { id: 'contact', label: 'สำหรับนศ.นอกภาค', shortLabel: 'สำหรับนศ. นอกภาค' },
] as const

export type CourseTab = (typeof COURSE_TABS)[number]['id']

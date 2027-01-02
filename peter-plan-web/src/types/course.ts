// รายวิชา: ใช้ร่วมกันทั้งหน้าคลังวิชาเรียนและแถบค้นหา
export interface Course {
  // รหัสวิชา เช่น GEN111
  code: string
  name: string
}

// ประเภทวิชา: บังคับ, เลือกสาขา, เสรี (ชื่อไทยและสีของป้ายอยู่ที่ features/courses/courseTypes.ts)
export type CourseType = 'required' | 'elective' | 'free'

// เซคเรียน 1 เซค
export interface CourseSection {
  number: number
  // จำนวนนักศึกษาที่รับ
  capacity: number
  // ชื่อวันไม่ต้องมีคำว่า "วัน" เช่น พฤหัสบดี
  day: string
  time: string
  room: string
  teacher: string
}

// วิชาในคลังวิชาเรียน: มีข้อมูลเพิ่มจาก Course สำหรับหน้าคลังและหน้ารายละเอียด
export interface CatalogCourse extends Course {
  // ชื่อภาษาไทย ถ้ามี จะเป็นชื่อหลักในหน้ารายละเอียด
  nameTh?: string
  credits: number
  type: CourseType
  // หัวข้อที่ใช้จัดกลุ่มในหน้าวิชาที่บันทึกไว้ เช่น คณะวิทยาศาสตร์ หรือ GEN
  group: string
  // คำอธิบายรายวิชา ถ้าไม่มีแปลว่ายังไม่มีข้อมูล
  description?: string
  // รหัสวิชาที่ต้องผ่านก่อน: [] = ไม่มีวิชาบังคับก่อน, ไม่ใส่ = ยังไม่มีข้อมูล
  prerequisites?: string[]
  // เซคที่เปิดสอน ถ้าไม่มีแปลว่ายังไม่มีข้อมูล
  sections?: CourseSection[]
  // ช่องว่างในหลักสูตรที่ให้นักศึกษาเลือกวิชาเอง เช่น CSS3xx ไม่ใช่วิชาจริง จึงไม่มีหน้ารายละเอียด
  isSlot?: boolean
}

// ภาคเรียน 1 ภาค และวิชาที่ต้องเรียน
export interface Semester {
  term: number
  courses: CatalogCourse[]
}

// ข้อมูลที่ฝากไปกับลิงก์หน้ารายละเอียดวิชา เพื่อให้ลิงก์ย้อนกลับพากลับไปที่เดิมพร้อมตัวกรองเดิม
export interface CourseLinkState {
  backTo: string
  // ข้อความต่อท้ายลิงก์ย้อนกลับ เช่น วิทยาการคอมพิวเตอร์ประยุกต์ ปีที่ 3
  backLabel?: string
}

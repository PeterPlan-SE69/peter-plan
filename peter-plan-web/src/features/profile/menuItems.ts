import bookmarkIcon from '../../assets/icons/profile/bookmark.svg'
import reviewIcon from '../../assets/icons/profile/review.svg'
import timetableIcon from '../../assets/icons/profile/timetable.svg'
import { PATHS } from '../../paths.ts'

// รายการของฉัน ใช้ทั้งเมนูโปรไฟล์บนจอคอม และเมนูแฮมเบอร์เกอร์บนมือถือ
// API: หน้าปลายทางของ 3 เมนูนี้ต้องใช้ข้อมูลของผู้ใช้ (วิชาที่บันทึก, ตารางเรียน, รีวิว)
// path = หน้าที่จะไป ถ้าไม่ใส่แปลว่ายังไม่มีหน้า
export const PROFILE_MENU_ITEMS: { label: string; icon: string; path?: string }[] = [
  { label: 'รายวิชาที่บันทึก', icon: bookmarkIcon, path: PATHS.saved },
  { label: 'ตารางเรียนของฉัน', icon: timetableIcon },
  { label: 'รีวิวของฉัน', icon: reviewIcon },
]

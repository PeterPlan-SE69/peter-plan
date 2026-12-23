import bookmarkIcon from '../../assets/icons/profile/bookmark.svg'
import reviewIcon from '../../assets/icons/profile/review.svg'
import timetableIcon from '../../assets/icons/profile/timetable.svg'

// รายการของฉัน ใช้ทั้งเมนูโปรไฟล์บนจอคอม และเมนูแฮมเบอร์เกอร์บนมือถือ
// API: หน้าปลายทางของ 3 เมนูนี้ต้องใช้ข้อมูลของผู้ใช้ (วิชาที่บันทึก, ตารางเรียน, รีวิว)
export const PROFILE_MENU_ITEMS = [
  { label: 'รายวิชาที่บันทึก', icon: bookmarkIcon },
  { label: 'ตารางเรียนของฉัน', icon: timetableIcon },
  { label: 'รีวิวของฉัน', icon: reviewIcon },
]

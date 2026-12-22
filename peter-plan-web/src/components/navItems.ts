import catalogIcon from '../assets/icons/navigation/nav-catalog.svg'
import documentsIcon from '../assets/icons/navigation/nav-documents.svg'
import homeIcon from '../assets/icons/navigation/nav-home.svg'
import plannerIcon from '../assets/icons/navigation/nav-planner.svg'
import recommendIcon from '../assets/icons/navigation/nav-recommend.svg'
import type { PageId } from '../types/navigation.ts'

// เมนู 1 อัน (type นี้ใช้เฉพาะไฟล์นี้)
interface NavItem {
  id: PageId
  label: string
  // ข้อความในเมนูมือถือ ใส่เฉพาะอันที่ต่างจากจอคอม
  mobileLabel?: string
  // ไอคอนในเมนูมือถือ
  icon: string
}

// รายชื่อเมนูทั้งหมด ใช้ทั้งจอคอมและมือถือ อยากเพิ่มหรือเปลี่ยนชื่อเมนูให้แก้ตรงนี้
export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'หน้าแรก', icon: homeIcon },
  { id: 'recommend', label: 'แนะนำวิชาเรียน', mobileLabel: 'แนะนำรายวิชา', icon: recommendIcon },
  { id: 'catalog', label: 'คลังวิชาเรียน', icon: catalogIcon },
  { id: 'planner', label: 'วางแผนตารางเรียน', icon: plannerIcon },
  { id: 'documents', label: 'เอกสารคำร้อง', icon: documentsIcon },
]

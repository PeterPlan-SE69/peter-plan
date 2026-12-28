import catalogIcon from '../assets/icons/navigation/nav-catalog.svg'
import documentsIcon from '../assets/icons/navigation/nav-documents.svg'
import homeIcon from '../assets/icons/navigation/nav-home.svg'
import plannerIcon from '../assets/icons/navigation/nav-planner.svg'
import recommendIcon from '../assets/icons/navigation/nav-recommend.svg'
import { PATHS } from '../paths.ts'

// เมนู 1 อัน (type นี้ใช้เฉพาะไฟล์นี้)
interface NavItem {
  // URL ของหน้า (ดูทั้งหมดที่ paths.ts)
  path: string
  label: string
  // ข้อความในเมนูมือถือ ใส่เฉพาะอันที่ต่างจากจอคอม
  mobileLabel?: string
  // ไอคอนในเมนูมือถือ
  icon: string
}

// รายชื่อเมนูทั้งหมด ใช้ทั้งจอคอมและมือถือ อยากเพิ่มหรือเปลี่ยนชื่อเมนูให้แก้ตรงนี้
export const NAV_ITEMS: NavItem[] = [
  { path: PATHS.home, label: 'หน้าแรก', icon: homeIcon },
  { path: PATHS.recommend, label: 'แนะนำวิชาเรียน', mobileLabel: 'แนะนำรายวิชา', icon: recommendIcon },
  { path: PATHS.catalog, label: 'คลังวิชาเรียน', icon: catalogIcon },
  { path: PATHS.planner, label: 'วางแผนตารางเรียน', icon: plannerIcon },
  { path: PATHS.documents, label: 'เอกสารคำร้อง', icon: documentsIcon },
]

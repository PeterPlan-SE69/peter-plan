import { PATHS } from '../../paths.ts'
import { BRAND_NAME } from '../brand.ts'

// type เหล่านี้ใช้เฉพาะใน footer
// ลิงก์ 1 อัน
interface FooterLinkBase {
  label: string
  // ข้อความบนมือถือ ใส่เฉพาะอันที่ต่างจากจอคอม
  mobileLabel?: string
}

// path = หน้าในเว็บของเรา, href = เว็บภายนอก ต้องใส่อย่างใดอย่างหนึ่ง
type FooterLink = FooterLinkBase & ({ path: string; href?: never } | { href: string; path?: never })

// คอลัมน์ลิงก์ 1 คอลัมน์ โดย rows คือแต่ละบรรทัด และ 1 บรรทัดมีได้หลายลิงก์
export interface FooterColumnData {
  title: string
  rows: FooterLink[][]
}

// ข้อความทั้งหมดใน footer อยากแก้คำหรือเพิ่มลิงก์ให้แก้ไฟล์นี้
export const FOOTER_BRAND = {
  name: BRAND_NAME,
  description: 'Student learning planner',
  tagline: 'เพื่อนคู่คิดเรื่องเรียนของชาว KMUTT\nเลือกวิชาที่ใช่ จัดเทอมนี้ให้เป็นคุณ',
  slogan: 'ออกแบบมาเพื่อชีวิตการเรียนที่ง่ายขึ้น',
  // ข้อความบนมือถือ (ดีไซน์มือถือใช้คำต่างจากจอคอม)
  mobileTagline: 'เพื่อนคู่คิดเรื่องวิชาของชาว KMUTT เลือกวิชาที่ใช่\nจัดเตรียมให้คุณได้อย่างมั่นใจ',
  mobileSlogan: 'ออกแบบเพื่อช่วยนักศึกษาจัดการเรียน',
}

export const FOOTER_COLUMNS: FooterColumnData[] = [
  {
    title: 'สำรวจ',
    rows: [
      [
        { label: 'หน้าแรก', path: PATHS.home },
        { label: 'คลังวิชาเรียน', path: PATHS.catalog },
      ],
      [
        { label: 'วิชาแนะนำ', path: PATHS.recommend },
        { label: 'วางแผนตารางเรียน', path: PATHS.planner },
      ],
      [
        { label: 'เอกสารคำร้อง', path: PATHS.documents },
      ],
    ],
  },
  {
    title: 'ลิงก์ที่เป็นประโยชน์',
    rows: [
      [{ label: 'ระบบ NEW ACIS', href: 'https://sinfo.kmutt.ac.th' }],
      [{ label: 'สำนักงานทะเบียนนักศึกษา', href: 'https://regis.kmutt.ac.th' }],
      [{ label: 'เว็บไซต์ KMUTT', href: 'https://www.kmutt.ac.th' }],
    ],
  },
]

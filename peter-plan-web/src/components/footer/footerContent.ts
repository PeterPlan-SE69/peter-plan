import type { PageId } from '../../types/navigation.ts'
import { BRAND_NAME } from '../brand.ts'

// type สองอันนี้ใช้เฉพาะใน footer
// ลิงก์ 1 อัน
interface FooterLink {
  label: string
  // ข้อความบนมือถือ ใส่เฉพาะอันที่ต่างจากจอคอม
  mobileLabel?: string
  // page = หน้าในเว็บของเรา, href = เว็บภายนอก
  page?: PageId
  href?: string
}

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
        { label: 'หน้าแรก', page: 'home' },
        { label: 'คลังวิชาเรียน', page: 'catalog' },
      ],
      [
        { label: 'วิชาแนะนำ', page: 'recommend' },
        { label: 'วางแผนตารางเรียน', page: 'planner' },
      ],
      [
        { label: 'เอกสารคำร้อง', page: 'documents' },
        // ยังไม่มีหน้ารีวิวรายวิชา จึงยังกดแล้วไม่ไปไหน
        { label: 'รีวิวรายวิชา', mobileLabel: 'รีวิววิชา' },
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

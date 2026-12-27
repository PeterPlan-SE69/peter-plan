// type ที่ใช้ร่วมกันหลายส่วน: แถบเมนู, เมนูมือถือ และ footer

// รหัสของหน้าทั้งหมด พิมพ์ผิดแล้ว TypeScript จะเตือน
export type PageId = 'home' | 'recommend' | 'catalog' | 'planner' | 'documents' | 'login'

// ส่วนที่กดแล้วเปลี่ยนหน้าได้ (แถบเมนู, เมนูมือถือ, footer)
export interface PageNavigationProps {
  onNavigate: (page: PageId) => void
}

// เมนูที่ต้องรู้ด้วยว่าตอนนี้อยู่หน้าไหน (แถบเมนู, เมนูมือถือ)
export interface MenuNavigationProps extends PageNavigationProps {
  activePage: PageId
}

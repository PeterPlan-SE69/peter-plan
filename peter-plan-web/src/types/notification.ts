// การแจ้งเตือน: ใช้ร่วมกันทั้งแถบเมนูและไฟล์ใน features/notifications
// ประกาศ 1 รายการ (เครื่องหมาย ? หลังชื่อ แปลว่าไม่ต้องมีก็ได้)
export interface Announcement {
  id: string
  kind: 'add' | 'drop'
  important: boolean
  title: string
  subtitle: string
  period: string
  note?: {
    text: string
    highlight: string
    extra: string
  }
  publishedAt: string
}

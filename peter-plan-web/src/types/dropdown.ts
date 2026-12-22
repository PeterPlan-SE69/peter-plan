// ปุ่มบนแถบด้านบนที่กดแล้วมีการ์ดเด้งลงมา (กระดิ่งแจ้งเตือน และโปรไฟล์)
export interface HeaderDropdownProps {
  // การ์ดเปิดอยู่ไหม
  open: boolean
  // กดปุ่มเพื่อเปิดหรือปิดการ์ด
  onToggle: () => void
}

// ไฟล์คำร้องที่ดาวน์โหลดได้ 1 ไฟล์
export interface ContactFile {
  name: string
  url: string
}

// ผู้ติดต่อเรื่องเอกสารคำร้อง 1 คน (1 แถวในหน้าเอกสารคำร้อง)
export interface Contact {
  faculty: string
  // ไม่มีก็ได้ สำหรับคณะที่ไม่ได้แยกเป็นภาค
  department?: string
  phone: string
  person: string
  // มีได้หลายไฟล์
  files: ContactFile[]
}

// กลุ่มผู้ติดต่อ แสดงเป็นการ์ด 1 ใบ
export interface ContactGroup {
  id: string
  contacts: Contact[]
}

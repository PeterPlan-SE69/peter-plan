// ข้อมูลที่ข้อความรับเข้ามา (ใช้เฉพาะไฟล์นี้)
interface ResponsiveTextProps {
  // ข้อความบนจอคอม
  desktop: string
  // ข้อความบนมือถือ ถ้าไม่ใส่จะใช้ข้อความเดียวกับจอคอม
  mobile?: string
}

// แสดงข้อความตามขนาดจอ ใช้ตรงที่ดีไซน์มือถือกับจอคอมใช้คำต่างกัน
export default function ResponsiveText({ desktop, mobile }: ResponsiveTextProps) {
  if (!mobile) return desktop

  return (
    <>
      <span className="lg:hidden">{mobile}</span>
      <span className="hidden lg:inline">{desktop}</span>
    </>
  )
}

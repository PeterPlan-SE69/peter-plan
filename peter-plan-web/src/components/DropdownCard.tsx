import type { ReactNode } from 'react'

// ข้อมูลที่กรอบการ์ดรับเข้ามา (ใช้เฉพาะไฟล์นี้)
interface DropdownCardProps {
  // ความกว้างของการ์ด เช่น 'w-[300px]'
  widthClass: string
  // ตำแหน่งลูกศรนับจากขอบขวา เช่น 'right-4' ให้ชี้ตรงกับปุ่มที่กด
  arrowClass: string
  // สีของลูกศร ถ้าไม่ใส่จะเป็นสีขาว
  arrowColorClass?: string
  children: ReactNode
}

// กรอบการ์ดที่เด้งลงมาใต้ Navbar ใช้ร่วมกันทั้งการแจ้งเตือนและโปรไฟล์
// อยากแก้ความโค้งของมุม เงา หรือระยะห่างจาก Navbar ให้แก้ที่นี่ที่เดียว
export default function DropdownCard({ widthClass, arrowClass, arrowColorClass = 'bg-white', children }: DropdownCardProps) {
  return (
    // ขอบขวาของการ์ดตรงกับขอบขวาของปุ่มโปรไฟล์ และอยู่ใต้ Navbar 8px
    // ตอนเปิด (starting:) เริ่มจากจางและสูงกว่าเล็กน้อย แล้วค่อยๆ เลื่อนลงมา
    <div className={`absolute top-[calc(100%+18px)] right-0 z-10 drop-shadow-[0px_4px_5px_#0000001a] transition duration-200 ease-out motion-reduce:transition-none starting:-translate-y-2 starting:opacity-0 ${widthClass}`}>
      <div className="overflow-hidden rounded-2xl border border-line bg-white text-ink">{children}</div>
      {/* ลูกศรชี้ขึ้นไปหาปุ่ม */}
      <span className={`absolute -top-1.5 size-3 rotate-45 border-t border-l border-line ${arrowColorClass} ${arrowClass}`} />
    </div>
  )
}

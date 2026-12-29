// ข้อมูลที่ปุ่มในเมนูมือถือรับเข้ามา (ใช้เฉพาะไฟล์นี้)
interface MobileMenuItemProps {
  icon: string
  label: string
  onClick?: () => void
  // true = หน้าที่เปิดอยู่ตอนนี้
  current?: boolean
  // true = ตัวหนังสือสีแดง ใช้กับปุ่มออกจากระบบ
  danger?: boolean
  // class ของไอคอน ถ้าไม่ใส่จะเป็นขนาด 24px
  iconClass?: string
  // true = ใช้ชุดสีเมนูผู้ดูแล (พื้นกรมท่า)
  dark?: boolean
}

const lightTone = (danger?: boolean) => `hover:bg-primary-soft ${danger ? 'text-[#b82121]' : 'text-ink'}`
// หน้าปัจจุบันเป็นสีส้ม ปุ่มออกจากระบบเป็นสีแดง เหมือน sidebar ผู้ดูแล
const darkTone = (current?: boolean, danger?: boolean) =>
  `text-white ${danger ? 'bg-[#b92b2d] hover:opacity-90' : current ? 'bg-primary' : 'hover:bg-white/10'}`

// ปุ่ม 1 แถวในเมนูมือถือ: ไอคอนด้านซ้าย ข้อความด้านขวา
export default function MobileMenuItem({ icon, label, onClick, current, danger, iconClass = 'size-6', dark }: MobileMenuItemProps) {
  return (
    <button
      type="button"
      aria-current={current ? 'page' : undefined}
      onClick={onClick}
      className={`ml-4 flex h-[52px] w-[calc(100%-29px)] shrink-0 cursor-pointer items-center gap-4 rounded-lg px-3 text-left text-base leading-[26px] font-medium ${dark ? darkTone(current, danger) : lightTone(danger)}`}
    >
      <img alt="" className={iconClass} src={icon} />
      {label}
    </button>
  )
}

import { NavLink } from 'react-router'

// ข้อมูลที่ปุ่มในเมนูมือถือรับเข้ามา (ใช้เฉพาะไฟล์นี้)
interface MobileMenuItemProps {
  icon: string
  label: string
  onClick?: () => void
  // URL ของหน้าที่จะไป ถ้าไม่ใส่จะเป็นปุ่มธรรมดา เช่น ออกจากระบบ
  to?: string
  // true = ตัวหนังสือสีแดง ใช้กับปุ่มออกจากระบบ
  danger?: boolean
}

// ปุ่ม 1 แถวในเมนูมือถือ: ไอคอนด้านซ้าย ข้อความด้านขวา
export default function MobileMenuItem({ icon, label, onClick, to, danger }: MobileMenuItemProps) {
  const className = `ml-4 flex h-[52px] w-[calc(100%-29px)] shrink-0 cursor-pointer items-center gap-4 rounded-lg px-3 text-left text-base leading-[26px] font-medium hover:bg-primary-soft ${danger ? 'text-[#b82121]' : 'text-ink'}`
  const content = (
    <>
      <img alt="" className="size-6" src={icon} />
      {label}
    </>
  )

  return to ? (
    <NavLink to={to} onClick={onClick} className={className}>
      {content}
    </NavLink>
  ) : (
    <button type="button" onClick={onClick} className={className}>
      {content}
    </button>
  )
}

// ข้อมูลที่ปุ่มในเมนูมือถือรับเข้ามา (ใช้เฉพาะไฟล์นี้)
interface MobileMenuItemProps {
  icon: string
  label: string
  onClick?: () => void
  // true = หน้าที่เปิดอยู่ตอนนี้
  current?: boolean
  // true = ตัวหนังสือสีแดง ใช้กับปุ่มออกจากระบบ
  danger?: boolean
}

// ปุ่ม 1 แถวในเมนูมือถือ: ไอคอนด้านซ้าย ข้อความด้านขวา
export default function MobileMenuItem({ icon, label, onClick, current, danger }: MobileMenuItemProps) {
  return (
    <button
      type="button"
      aria-current={current ? 'page' : undefined}
      onClick={onClick}
      className={`ml-4 flex h-[52px] w-[calc(100%-29px)] shrink-0 cursor-pointer items-center gap-4 rounded-lg px-3 text-left text-base leading-[26px] font-medium hover:bg-primary-soft ${danger ? 'text-[#b82121]' : 'text-ink'}`}
    >
      <img alt="" className="size-6" src={icon} />
      {label}
    </button>
  )
}

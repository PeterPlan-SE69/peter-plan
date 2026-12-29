import chevronIcon from '../../../assets/icons/admin/chevron-down.svg'

// ปุ่มไอคอนในตาราง (ลบ, แก้ไข)
export function IconButton({ label, icon, onClick }: { label: string; icon: string; onClick: () => void }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className="cursor-pointer rounded p-1 hover:bg-field">
      <img alt="" className="size-5" src={icon} />
    </button>
  )
}

interface ExpandButtonProps {
  expanded: boolean
  onClick: () => void
  // ตารางรีวิวในดีไซน์ใช้ลูกศรกลับด้าน (ปิดอยู่ชี้ขึ้น)
  inverted?: boolean
}

export function ExpandButton({ expanded, onClick, inverted = false }: ExpandButtonProps) {
  return (
    <button
      type="button"
      aria-label={expanded ? 'ซ่อนรายละเอียด' : 'ดูรายละเอียด'}
      aria-expanded={expanded}
      onClick={onClick}
      className="cursor-pointer rounded p-1 hover:bg-field"
    >
      <img alt="" className={`size-6 ${expanded !== inverted ? '-rotate-90' : 'rotate-90'}`} src={chevronIcon} />
    </button>
  )
}

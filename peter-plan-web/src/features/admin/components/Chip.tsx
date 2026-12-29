import { useRef, useState } from 'react'
import chevronIcon from '../../../assets/icons/admin/chevron-down.svg'

const chipClass = (active: boolean) =>
  `h-10 cursor-pointer rounded-full border text-base transition-colors ${
    active ? 'border-heading bg-heading text-white' : 'border-[#3b475c] bg-white text-heading hover:bg-field'
  }`

// ปุ่มตัวเลือกทรงแคปซูล สีเข้มเมื่อถูกเลือก
export function ChipButton({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button type="button" aria-pressed={active} onClick={onClick} className={`min-w-20 px-4 ${chipClass(active)}`}>
      {label}
    </button>
  )
}

interface ChipSelectProps {
  label: string
  options: string[]
  // ค่าว่าง = ยังไม่เลือก
  value: string
  onChange: (value: string) => void
}

// แคปซูลแบบเลือกจากรายการ: กดแล้วกรอบกางลงมาเป็นรายการ แบบเดียวกับช่องค้นหาวิชา
export function ChipSelect({ label, options, value, onChange }: ChipSelectProps) {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const dark = !open && value !== ''

  const select = (next: string) => {
    onChange(next)
    setOpen(false)
    triggerRef.current?.focus()
  }

  return (
    // จองที่ไว้เท่าแคปซูล รายการจะลอยทับเนื้อหาด้านล่าง ไม่ดันลงไป
    <div
      className="relative h-10 w-[129px]"
      // โฟกัสย้ายออกไปข้างนอก หรือกด Esc ให้ปิดรายการ
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setOpen(false)
          triggerRef.current?.focus()
        }
      }}
    >
      <div
        className={`absolute top-0 left-0 min-w-full overflow-hidden rounded-[20px] border transition-colors ${
          open ? 'z-20 w-max border-field-border bg-white shadow-[0px_4px_10px_0px_#0000001a]' : 'w-full border-[#3b475c]'
        } ${dark ? 'border-heading bg-heading text-white' : 'bg-white text-heading'}`}
      >
        <button
          ref={triggerRef}
          type="button"
          aria-expanded={open}
          title={value || undefined}
          onClick={() => setOpen(!open)}
          className="flex h-[38px] w-full cursor-pointer items-center gap-1 pr-2 pl-[19px] text-left text-base"
        >
          <span className={open ? 'flex-1 whitespace-nowrap' : 'flex-1 truncate'}>{value || label}</span>
          <img alt="" src={chevronIcon} className={`size-6 shrink-0 ${open ? '-rotate-90' : 'rotate-90'} ${dark ? 'invert' : ''}`} />
        </button>
        {open && (
          <ul aria-label={label} className="max-h-[240px] overflow-y-auto pb-1">
            {['', ...options].map((option) => (
              <li key={option}>
                <button
                  type="button"
                  aria-pressed={option === value}
                  // กันไม่ให้ปุ่มหลักเสียโฟกัสก่อนที่การคลิกจะทำงาน
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => select(option)}
                  className={`min-h-10 w-full cursor-pointer px-[19px] text-left text-base whitespace-nowrap hover:bg-primary-soft ${
                    option === value ? 'font-bold text-primary' : ''
                  }`}
                >
                  {option || 'ทั้งหมด'}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

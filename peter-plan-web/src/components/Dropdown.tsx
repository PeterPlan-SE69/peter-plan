import { useEffect, useId, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import arrowDownIcon from '../assets/icons/documents/arrow-down.svg'

// ข้อมูลที่ dropdown รับเข้ามา (ใช้เฉพาะไฟล์นี้)
interface DropdownProps {
  // ชื่อช่อง ให้โปรแกรมอ่านหน้าจออ่าน
  label: string
  options: { value: string; label: string }[]
  // ค่าที่เลือกอยู่ ไม่ใส่ = ยังไม่ได้เลือก
  value?: string
  onChange: (value: string) => void
  // ข้อความตอนที่ยังไม่ได้เลือก
  placeholder?: string
  disabled?: boolean
}

// ช่องเลือกแบบเปิดรายการลงมาต่อจากช่อง
// รายการสูงไม่เกิน 240px ถ้ายาวกว่านั้นให้เลื่อนในกรอบ และลอยทับเนื้อหาข้างล่าง ไม่ดันลงไป
// ใช้คีย์บอร์ดได้: ลูกศรขึ้นลง, Home/End, Enter เลือก, Esc ปิด
export default function Dropdown({ label, options, value, onChange, placeholder = '', disabled = false }: DropdownProps) {
  const id = useId()
  const listRef = useRef<HTMLUListElement>(null)
  const [open, setOpen] = useState(false)
  // ลำดับของตัวเลือกที่กำลังชี้อยู่
  const [active, setActive] = useState(0)
  const selectedIndex = options.findIndex((option) => option.value === value)
  const selected = options[selectedIndex]

  const openList = () => {
    setActive(Math.max(selectedIndex, 0))
    setOpen(true)
  }

  const select = (index: number) => {
    onChange(options[index].value)
    setOpen(false)
  }

  // เลื่อนรายการให้เห็นตัวเลือกที่ชี้อยู่เสมอ (เลื่อนเฉพาะในกรอบ ไม่เลื่อนทั้งหน้า)
  useEffect(() => {
    const list = listRef.current
    const item = list?.children[active] as HTMLElement | undefined
    if (!open || !list || !item) return
    if (item.offsetTop < list.scrollTop) list.scrollTop = item.offsetTop
    else if (item.offsetTop + item.offsetHeight > list.scrollTop + list.clientHeight) {
      list.scrollTop = item.offsetTop + item.offsetHeight - list.clientHeight
    }
  }, [open, active])

  const handleKeyDown = (event: KeyboardEvent) => {
    const last = options.length - 1
    // ปุ่มที่เลื่อนตัวเลือก และลำดับที่จะไป
    const moves: Record<string, number> = {
      ArrowDown: Math.min(active + 1, last),
      ArrowUp: Math.max(active - 1, 0),
      Home: 0,
      End: last,
    }
    if (event.key === 'Escape' && open) {
      event.preventDefault()
      setOpen(false)
    } else if (event.key in moves) {
      event.preventDefault()
      if (open) setActive(moves[event.key])
      else openList()
    } else if (open && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault()
      select(active)
    }
  }

  return (
    // จองที่ไว้เท่าช่องตอนปิด (42px)
    <div className="relative h-[42px]" onBlur={() => setOpen(false)}>
      <div
        className={`absolute inset-x-0 top-0 overflow-hidden rounded-[21px] border border-field-border transition-shadow ${
          open ? 'z-20 shadow-[0px_6px_14px_#0000001f]' : ''
        } ${selected && !open ? 'bg-surface' : 'bg-field'}`}
      >
        <button
          type="button"
          role="combobox"
          aria-label={label}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-activedescendant={open ? `${id}-${active}` : undefined}
          disabled={disabled}
          // ชื่อยาวถูกตัดด้วย ... เอาเมาส์วางแล้วเห็นชื่อเต็ม
          title={selected?.label}
          onClick={() => (open ? setOpen(false) : openList())}
          onKeyDown={handleKeyDown}
          className="flex h-10 w-full cursor-pointer items-center gap-2 rounded-[21px] pr-4 pl-5 text-left text-base text-ink outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset disabled:cursor-not-allowed"
        >
          <span className={`min-w-0 flex-1 truncate ${selected ? '' : 'text-sm text-subtle'}`}>{selected?.label ?? placeholder}</span>
          <img
            alt=""
            src={arrowDownIcon}
            className={`size-5 shrink-0 motion-safe:transition-transform ${open ? 'rotate-180' : ''} ${disabled ? 'opacity-40' : ''}`}
          />
        </button>
        {open && (
          // ตอนเปิด (starting:) ความสูงเริ่มจาก 0 แล้วค่อยๆ ยืดลงมา
          <div className="grid grid-rows-[1fr] duration-200 ease-out motion-safe:transition-[grid-template-rows] starting:grid-rows-[0fr]">
            {/* กรอบนี้ถูกยืด ส่วน ul สูงเต็มตั้งแต่แรก จึงคำนวณตำแหน่งเลื่อนได้ถูกต้องระหว่างเล่น animation */}
            <div className="min-h-0 overflow-hidden">
              <ul
                ref={listRef}
                id={`${id}-list`}
                role="listbox"
                aria-label={label}
                // กันไม่ให้ปุ่มเสียโฟกัสตอนกดในรายการหรือลากแถบเลื่อน เพราะเสียโฟกัสแล้วรายการจะปิด
                onMouseDown={(event) => event.preventDefault()}
                className="relative max-h-60 overflow-y-auto overscroll-contain bg-surface [scrollbar-width:thin]"
              >
                {options.map((option, index) => (
                  <li
                    key={option.value}
                    id={`${id}-${index}`}
                    role="option"
                    aria-selected={index === selectedIndex}
                    onMouseEnter={() => setActive(index)}
                    onClick={() => select(index)}
                    className={`cursor-pointer border-t border-field-border px-5 py-2 text-base leading-[22px] ${
                      index === selectedIndex ? 'font-bold text-primary' : 'text-ink'
                    } ${index === active ? 'bg-hover' : ''}`}
                  >
                    {option.label}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

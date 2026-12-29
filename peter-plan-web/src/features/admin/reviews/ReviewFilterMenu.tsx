import { useEffect, useRef, useState } from 'react'
import filterIcon from '../../../assets/icons/admin/filter.svg'
import { REPORT_REASONS, type ReportReason } from '../../../types/admin.ts'
import Checkbox from './Checkbox.tsx'

interface ReviewFilterMenuProps {
  selected: ReportReason[]
  onChange: (selected: ReportReason[]) => void
}

// ปุ่มฟิลเตอร์และกล่องเลือกเหตุผลการรายงาน ปิดเมื่อคลิกข้างนอกหรือกด Esc
export default function ReviewFilterMenu({ selected, onChange }: ReviewFilterMenuProps) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        type="button"
        aria-label="ฟิลเตอร์"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex h-[50px] w-[95px] cursor-pointer items-center justify-center rounded-full border border-field-border bg-white hover:bg-surface"
      >
        <img alt="" className="size-[42px]" src={filterIcon} />
      </button>
      {open && (
        <fieldset className="absolute top-[calc(100%-6px)] right-0 z-10 w-[228px] rounded-3xl border border-field-border bg-white px-[22px] pt-3 pb-4 shadow-[0px_4px_10px_0px_#0000001a]">
          <legend className="sr-only">ฟิลเตอร์</legend>
          <p aria-hidden className="mb-2 text-base">
            ฟิลเตอร์
          </p>
          {REPORT_REASONS.map((reason) => (
            <label key={reason} className="flex cursor-pointer items-center gap-2 py-2 text-base">
              <Checkbox
                checked={selected.includes(reason)}
                onChange={(checked) =>
                  onChange(checked ? [...selected, reason] : selected.filter((item) => item !== reason))
                }
              />
              {reason}
            </label>
          ))}
        </fieldset>
      )}
    </div>
  )
}

import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

// ข้อมูลที่แถวเลื่อนรับเข้ามา (ใช้เฉพาะไฟล์นี้)
interface ScrollRowProps {
  label: string
  // จำนวนจุดบอกตำแหน่ง ไม่ใส่ = ไม่มีจุด
  dots?: number
  // ระยะห่างระหว่างการ์ดบนจอคอม
  gapClass?: string
  // การ์ดแต่ละใบเป็น <li>
  children: ReactNode
}

// มือถือ: การ์ดเรียงแถวเดียว ปัดซ้ายขวาได้ มีแถบบอกว่าเลื่อนถึงไหน
// จอคอม: เป็นตาราง 3 คอลัมน์ ไม่ต้องเลื่อน
export default function ScrollRow({ label, dots = 0, gapClass = 'lg:gap-6', children }: ScrollRowProps) {
  const listRef = useRef<HTMLUListElement>(null)
  // size = สัดส่วนที่มองเห็น, start = ตำแหน่งเริ่มของแถบ, progress = เลื่อนไปแล้วเท่าไร (ทุกค่า 0 ถึง 1)
  const [bar, setBar] = useState({ size: 1, start: 0, progress: 0 })

  // คำนวณแถบใหม่ทุกครั้งที่เลื่อนหรือขนาดจอเปลี่ยน
  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const update = () => {
      const hidden = list.scrollWidth - list.clientWidth
      setBar({
        size: list.clientWidth / list.scrollWidth,
        start: list.scrollLeft / list.scrollWidth,
        progress: hidden > 0 ? list.scrollLeft / hidden : 0,
      })
    }
    const observer = new ResizeObserver(update)
    observer.observe(list)
    list.addEventListener('scroll', update, { passive: true })
    return () => {
      observer.disconnect()
      list.removeEventListener('scroll', update)
    }
  }, [])

  const activeDot = Math.round(bar.progress * (dots - 1))

  return (
    <>
      {/* -mx-4 px-4: การ์ดเลื่อนไปจนชิดขอบจอได้ tabIndex: ใช้ปุ่มลูกศรบนคีย์บอร์ดเลื่อนได้ */}
      <ul
        ref={listRef}
        aria-label={label}
        tabIndex={bar.size < 1 ? 0 : undefined}
        className={`-mx-4 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0 ${gapClass}`}
      >
        {children}
      </ul>
      {bar.size < 1 && (
        <div aria-hidden="true" className="lg:hidden">
          <div className="relative mt-3 h-[3px] rounded-full bg-divider">
            <span className="absolute inset-y-0 rounded-full bg-subtle" style={{ left: `${bar.start * 100}%`, width: `${bar.size * 100}%` }} />
          </div>
          {dots > 0 && (
            <div className="mt-4 flex justify-center gap-1.5">
              {Array.from({ length: dots }, (_, index) => (
                <span key={index} className={`h-1.5 rounded-full motion-safe:transition-all ${index === activeDot ? 'w-5 bg-primary' : 'w-1.5 bg-field-border'}`} />
              ))}
            </div>
          )}
        </div>
      )}
    </>
  )
}

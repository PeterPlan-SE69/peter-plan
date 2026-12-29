import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'

// ระยะเวลาเลื่อนของแถว (ต้องตรงกับ duration-200 ด้านล่าง)
const SETTLE_MS = 200

interface DragState {
  from: number
  to: number
  // ระยะที่แถวซึ่งถูกลากขยับจากที่เดิม
  offset: number
  // ความสูงของแต่ละรายการ วัดตอนเริ่มลาก (แถวที่กางอยู่จะสูงกว่า)
  heights: number[]
  // true = ปล่อยเมาส์แล้ว กำลังไหลเข้าช่อง
  settling: boolean
}

// ลากเรียงลำดับด้วย pointer (ใช้ได้ทั้งเมาส์และนิ้ว): แถวที่ลากลอยตามมือ แถวอื่นเลื่อนหลบ
// แต่ละรายการต้องเป็น <tbody> ของตัวเอง
export function useDragSort(onMove: (from: number, to: number) => void) {
  const [drag, setDrag] = useState<DragState | null>(null)
  const startY = useRef(0)
  const timer = useRef<number>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const sum = (values: number[]) => values.reduce((total, value) => total + value, 0)

  const handleProps = (index: number) => ({
    onPointerDown: (event: PointerEvent<HTMLElement>) => {
      const table = event.currentTarget.closest('table')
      if (event.button !== 0 || drag || !table) return
      event.preventDefault()
      event.currentTarget.setPointerCapture(event.pointerId)
      startY.current = event.pageY
      const heights = [...table.tBodies].map((body) => body.offsetHeight)
      setDrag({ from: index, to: index, offset: 0, heights, settling: false })
    },
    onPointerMove: (event: PointerEvent) => {
      if (!drag || drag.settling) return
      const { from, heights } = drag
      const top = sum(heights.slice(0, from))
      // ไม่ให้ลากออกนอกรายการ
      const offset = Math.min(Math.max(event.pageY - startY.current, -top), sum(heights) - top - heights[from])
      // ขอบด้านหน้าของแถวที่ลากข้ามครึ่งของแถวไหน ก็สลับกับแถวนั้น
      const start = top + offset
      const end = start + heights[from]
      let to = from
      heights.forEach((height, i) => {
        const middle = sum(heights.slice(0, i)) + height / 2
        if (i > from && end > middle) to = i
        if (i < from && start < middle) to = Math.min(to, i)
      })
      setDrag({ ...drag, offset, to })
    },
    onPointerUp: () => {
      if (!drag || drag.settling) return
      const { from, to, heights } = drag
      // ระยะจากที่เดิมไปยังช่องปลายทาง
      const offset = to > from ? sum(heights.slice(from + 1, to + 1)) : -sum(heights.slice(to, from))
      setDrag({ ...drag, offset, settling: true })
      timer.current = window.setTimeout(() => {
        if (to !== from) onMove(from, to)
        setDrag(null)
      }, SETTLE_MS)
    },
    onPointerCancel: () => setDrag(null),
  })

  // สไตล์ของ <tbody> ลำดับที่ index ระหว่างที่มีการลาก
  const itemProps = (index: number): { style?: CSSProperties; className: string; dragging: boolean } => {
    if (!drag) return { className: '', dragging: false }
    const { from, to, offset, heights, settling } = drag
    const dragging = index === from
    let shift = 0
    if (dragging) shift = offset
    else if (index > from && index <= to) shift = -heights[from]
    else if (index < from && index >= to) shift = heights[from]

    const animate = !dragging || settling ? 'transition-transform duration-200 ease-out motion-reduce:transition-none' : ''
    return {
      style: { transform: `translateY(${shift}px)` },
      className: `${animate} ${dragging ? 'relative z-10 shadow-[0px_8px_20px_0px_#00000033]' : ''}`,
      dragging,
    }
  }

  return { handleProps, itemProps }
}

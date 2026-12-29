import { useState, type ComponentProps, type KeyboardEvent } from 'react'
import editIcon from '../../../assets/icons/admin/edit.svg'
import trashIcon from '../../../assets/icons/admin/trash.svg'
import type { Banner } from '../../../types/admin.ts'
import { ExpandButton, IconButton } from '../components/RowActions.tsx'
import StatusBadge from '../components/StatusBadge.tsx'
import { formatDate, formatTime } from '../formatDate.ts'

interface BannerRowProps {
  banner: Banner
  order: number
  expanded: boolean
  onToggle: () => void
  onOpen: () => void
  onSave: (detail: string) => void
  onDelete: () => void
  // ตำแหน่งระหว่างลาก และตัวรับ pointer ของปุ่มจับ (มาจาก useDragSort)
  drag: { style?: ComponentProps<'tbody'>['style']; className: string; dragging: boolean }
  handleProps: ComponentProps<'button'>
  // เลื่อนลำดับด้วยคีย์บอร์ด: -1 ขึ้น, 1 ลง
  onMove: (step: number) => void
}

export default function BannerRow(props: BannerRowProps) {
  const { banner, order, expanded } = props
  // ข้อความที่กำลังแก้ไข null = ไม่ได้อยู่ในโหมดแก้ไข
  const [draft, setDraft] = useState<string | null>(null)

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return
    event.preventDefault()
    props.onMove(event.key === 'ArrowUp' ? -1 : 1)
  }

  const period = (iso: string) => (
    <span className="block w-1/2 text-center leading-[17px]">
      {formatDate(iso)}
      <br />
      {formatTime(iso)}
    </span>
  )

  return (
    <tbody style={props.drag.style} className={`bg-white ${props.drag.className}`}>
      <tr className={`h-[61px] [&>td]:border-t [&>td]:border-divider ${props.drag.dragging ? 'bg-primary-soft' : expanded ? 'bg-surface' : ''}`}>
        <td className="pl-3">
          <button
            type="button"
            {...props.handleProps}
            onKeyDown={handleKeyDown}
            aria-label={`ย้ายลำดับ ${banner.description} (ลากหรือกดลูกศรขึ้นลง)`}
            className={`mr-6 touch-none px-1 text-black select-none ${props.drag.dragging ? 'cursor-grabbing' : 'cursor-grab'}`}
          >
            ⠿
          </button>
          {order}
        </td>
        <td className="truncate pr-2">{banner.description}</td>
        <td className="text-black">
          <div className="flex divide-x divide-divider">
            {period(banner.startAt)}
            {period(banner.endAt)}
          </div>
        </td>
        <td className="text-center">
          <StatusBadge status={banner.status} />
        </td>
        <td className="text-center whitespace-nowrap">
          <IconButton label={`แก้ไข ${banner.description}`} icon={editIcon} onClick={() => {
              setDraft(banner.detail)
              props.onOpen()
            }}
          />
          <IconButton label={`ลบ ${banner.description}`} icon={trashIcon} onClick={props.onDelete} />
        </td>
        <td className="text-center">
          <ExpandButton
            expanded={expanded}
            onClick={() => {
              // หุบแถวแล้วทิ้งสิ่งที่พิมพ์ค้างไว้
              setDraft(null)
              props.onToggle()
            }}
          />
        </td>
      </tr>
      {expanded && (
        <tr className="bg-surface">
          <td colSpan={6} className="px-11 pb-4">
            <div className="rounded-3xl border border-field-border px-6 py-3">
              {draft === null ? (
                // กางด้วยลูกศร: อ่านอย่างเดียว
                <>
                  <p className="text-base font-bold">คำอธิบาย</p>
                  <p className="mt-1 py-0.5 text-base wrap-anywhere">{banner.detail || 'ยังไม่มีคำอธิบาย'}</p>
                </>
              ) : (
                // กดไอคอนแก้ไข: พิมพ์ได้ และมีปุ่มยกเลิกกับบันทึก
                <form
                  onSubmit={(event) => {
                    event.preventDefault()
                    props.onSave(draft)
                    setDraft(null)
                  }}
                >
                  <label className="block">
                    <span className="text-base font-bold">คำอธิบาย</span>
                    <input
                      autoFocus
                      value={draft}
                      onChange={(event) => setDraft(event.target.value)}
                      placeholder="เพิ่มคำอธิบาย"
                      className="mt-1 block w-full max-w-[715px] border-b border-field-border bg-transparent py-0.5 text-base outline-none focus:border-primary"
                    />
                  </label>
                  <div className="mt-2 flex gap-3">
                    <button
                      type="button"
                      onClick={() => setDraft(null)}
                      className="h-[37px] cursor-pointer rounded-full border border-divider bg-white px-3 hover:bg-field"
                    >
                      ยกเลิกการแก้ไข
                    </button>
                    <button type="submit" className="h-[37px] cursor-pointer rounded-full border border-divider bg-white px-3.5 hover:bg-field">
                      บันทึกการแก้ไข
                    </button>
                  </div>
                </form>
              )}
            </div>
          </td>
        </tr>
      )}
    </tbody>
  )
}

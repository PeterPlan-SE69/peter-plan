import { useState } from 'react'
import DropdownCard from '../../components/DropdownCard.tsx'
import type { Announcement } from '../../types/notification.ts'
import AnnouncementItem from './AnnouncementItem.tsx'

// ข้อมูลที่กล่องแจ้งเตือนรับเข้ามา (ใช้เฉพาะไฟล์นี้)
interface NotificationPanelProps {
  announcements: Announcement[]
  readIds: string[]
  onReadAll: () => void
}

// กล่องแจ้งเตือน มีหัวข้อ แท็บ และรายการประกาศ
export default function NotificationPanel({ announcements, readIds, onReadAll }: NotificationPanelProps) {
  // แท็บที่เลือกอยู่: ทั้งหมด หรือ ยังไม่อ่าน
  const [tab, setTab] = useState<'all' | 'unread'>('all')
  // ประกาศที่ยังไม่อ่าน คือประกาศที่ id ไม่อยู่ใน readIds
  const unread = announcements.filter((item) => !readIds.includes(item.id))
  // รายการที่จะแสดง ขึ้นอยู่กับแท็บที่เลือก
  const visible = tab === 'all' ? announcements : unread
  // แท็บทั้งหมด อยากเพิ่มแท็บให้เพิ่มในรายการนี้
  const tabs = [
    { id: 'all', label: 'ทั้งหมด' },
    { id: 'unread', label: `ยังไม่อ่าน (${unread.length})` },
  ] as const

  return (
    // ตำแหน่งลูกศรคือตรงกลางปุ่มกระดิ่ง จอมือถือกับจอคอมปุ่มอยู่ห่างขอบไม่เท่ากัน
    <DropdownCard widthClass="w-[300px] max-w-[calc(100vw-2rem)]" arrowClass="right-[42px] lg:right-[95px]">
      {/* หัวกล่อง และปุ่มอ่านทั้งหมด */}
      <div className="flex items-center justify-between px-4 pt-3">
        <h2 className="text-base font-bold">การแจ้งเตือน</h2>
        <button type="button" onClick={onReadAll} className="cursor-pointer text-xs font-bold text-green-700">
          อ่านทั้งหมดแล้ว
        </button>
      </div>
      {/* แท็บ ทั้งหมด / ยังไม่อ่าน */}
      <div className="flex gap-5 border-b border-line px-4 pt-3">
        {tabs.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={tab === id}
            onClick={() => setTab(id)}
            className={`cursor-pointer border-b-2 pb-2 text-sm ${tab === id ? 'border-primary font-bold text-primary' : 'border-transparent text-muted'}`}
          >
            {label}
          </button>
        ))}
      </div>
      {/* รายการประกาศ ถ้ายาวเกินจะเลื่อนดูได้ */}
      <ul className="max-h-[400px] divide-y divide-line overflow-y-auto">
        {visible.map((item) => (
          <li key={item.id}>
            <AnnouncementItem announcement={item} />
          </li>
        ))}
        {visible.length === 0 && <li className="px-4 py-6 text-center text-sm text-muted">ไม่มีการแจ้งเตือนที่ยังไม่อ่าน</li>}
      </ul>
    </DropdownCard>
  )
}

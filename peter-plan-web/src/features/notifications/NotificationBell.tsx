import { useState } from 'react'
import bellActiveIcon from '../../assets/icons/header/bell-active.svg'
import bellIcon from '../../assets/icons/header/bell.svg'
import type { HeaderDropdownProps } from '../../types/dropdown.ts'
import type { Announcement } from '../../types/notification.ts'
import NotificationPanel from './NotificationPanel.tsx'

// ข้อมูลที่ปุ่มกระดิ่งรับเข้ามา (ใช้เฉพาะไฟล์นี้)
interface NotificationBellProps extends HeaderDropdownProps {
  announcements: Announcement[]
}

// ปุ่มกระดิ่ง กดแล้วเปิดหรือปิดกล่องแจ้งเตือน
export default function NotificationBell({ announcements, open, onToggle }: NotificationBellProps) {
  // เก็บสถานะอ่านแล้วไว้ที่นี่ เพื่อไม่ให้หายตอนปิดกล่อง
  const [readIds, setReadIds] = useState<string[]>([])

  return (
    <div className="size-6">
      <button type="button" aria-label="การแจ้งเตือน" aria-expanded={open} onClick={onToggle} className="block size-6 cursor-pointer">
        <img alt="" className="size-6" src={open ? bellActiveIcon : bellIcon} />
      </button>
      {open && (
        <NotificationPanel
          announcements={announcements}
          readIds={readIds}
          onReadAll={() => setReadIds(announcements.map((item) => item.id))}
        />
      )}
    </div>
  )
}

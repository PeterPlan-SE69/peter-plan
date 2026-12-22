import DropdownCard from '../../components/DropdownCard.tsx'
import type { Announcement } from '../../types/notification.ts'
import AnnouncementItem from './AnnouncementItem.tsx'

// ข้อมูลที่กล่องแจ้งเตือนรับเข้ามา (ใช้เฉพาะไฟล์นี้)
interface NotificationPanelProps {
  announcements: Announcement[]
}

// กล่องแจ้งเตือน มีหัวข้อ จำนวนประกาศ และรายการประกาศ
export default function NotificationPanel({ announcements }: NotificationPanelProps) {
  return (
    // ตำแหน่งลูกศรคือตรงกลางปุ่มกระดิ่ง จอมือถือกับจอคอมปุ่มอยู่ห่างขอบไม่เท่ากัน
    // ลูกศรใช้สีเดียวกับหัวกล่อง
    <DropdownCard
      widthClass="w-[300px] max-w-[calc(100vw-2rem)]"
      arrowClass="right-[42px] lg:right-[95px]"
      arrowColorClass="bg-[#fff1e9]"
    >
      {/* หัวกล่อง และจำนวนประกาศ */}
      <div className="flex items-center justify-between bg-[#fff1e9] px-4 py-[11px]">
        <h2 className="text-lg leading-6 font-bold text-[#2b201c]">การแจ้งเตือน</h2>
        <span className="rounded-full bg-[#ffdcd0] px-[9px] py-[3px] text-[11px] leading-[15px] font-bold text-primary">
          {announcements.length} ประกาศ
        </span>
      </div>
      {/* รายการประกาศ คั่นด้วยเส้น ถ้ายาวเกินจะเลื่อนดูได้ */}
      <ul className="max-h-[400px] divide-y divide-[#f1dfd7] overflow-y-auto px-[15px] pt-[5px] pb-[9px]">
        {announcements.map((item) => (
          <li key={item.id}>
            <AnnouncementItem announcement={item} />
          </li>
        ))}
        {announcements.length === 0 && <li className="py-6 text-center text-sm text-muted">ยังไม่มีการแจ้งเตือน</li>}
      </ul>
    </DropdownCard>
  )
}

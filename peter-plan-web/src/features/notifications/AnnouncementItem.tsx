import calendarMinusIcon from '../../assets/icons/notification/calendar-minus.svg'
import calendarPlusIcon from '../../assets/icons/notification/calendar-plus.svg'
import type { Announcement } from '../../types/notification.ts'

// ไอคอนและสีพื้นของประกาศแต่ละประเภท (add = เพิ่มวิชา, drop = ลดวิชา)
const KIND_STYLES = {
  add: { icon: calendarPlusIcon, background: 'bg-primary-soft' },
  drop: { icon: calendarMinusIcon, background: 'bg-success-soft' },
}

// ข้อมูลที่รายการประกาศรับเข้ามา (ใช้เฉพาะไฟล์นี้)
interface AnnouncementItemProps {
  announcement: Announcement
}

// แสดงประกาศ 1 รายการ: ไอคอนด้านซ้าย เนื้อหาด้านขวา
export default function AnnouncementItem({ announcement }: AnnouncementItemProps) {
  const { kind, important, title, subtitle, period, note, publishedAt } = announcement
  const { icon, background } = KIND_STYLES[kind]

  return (
    <div className="flex gap-3 px-4 py-3">
      <div className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${background}`}>
        <img alt="" className="size-5" src={icon} />
      </div>
      <div className="min-w-0 flex-1">
        {/* ป้าย "สำคัญ" แสดงเฉพาะประกาศที่ important เป็น true */}
        {important && (
          <span className="inline-block rounded-md bg-red-100 px-2 text-xs font-bold text-red-700">สำคัญ</span>
        )}
        <p className="text-sm font-bold">{title}</p>
        <p className="text-xs text-muted">{subtitle}</p>
        <p className="text-sm font-bold">{period}</p>
        {/* กรอบเขียวเรื่องเงินคืน แสดงเฉพาะประกาศที่มี note */}
        {note && (
          <div className="mt-1 rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-xs text-green-900">
            <p>
              {note.text} <strong>{note.highlight}</strong>
            </p>
            <p>{note.extra}</p>
          </div>
        )}
        <p className="mt-1 text-xs text-gray-500">เผยแพร่ {publishedAt}</p>
      </div>
    </div>
  )
}

import type { Announcement } from '../../types/notification.ts'

// ข้อมูลที่รายการประกาศรับเข้ามา (ใช้เฉพาะไฟล์นี้)
interface AnnouncementItemProps {
  announcement: Announcement
}

// แสดงประกาศ 1 รายการ เรียงจากบนลงล่าง
export default function AnnouncementItem({ announcement }: AnnouncementItemProps) {
  const { important, title, subtitle, period, note, publishedAt } = announcement

  return (
    <div className="flex flex-col gap-[3px] py-3.5">
      {/* แถวบน: ป้าย "สำคัญ" อยู่ซ้าย วันเผยแพร่อยู่ขวา */}
      <div className="flex items-center justify-between text-[11px] leading-[15px]">
        {important && <span className="rounded-full bg-[#fce8e4] px-[7px] py-px font-bold text-danger">สำคัญ</span>}
        {/* ml-auto ทำให้วันที่ชิดขวาเสมอ แม้ไม่มีป้ายสำคัญ */}
        <span className="ml-auto text-[#615653]">เผยแพร่ {publishedAt}</span>
      </div>
      <p className="text-[15px] leading-5 font-bold text-[#2b201c]">{title}</p>
      <p className="text-xs leading-[17px] text-[#615653]">{subtitle}</p>
      <p className="text-[13px] leading-[18px] font-bold text-muted">{period}</p>
      {/* กรอบเรื่องเงินคืน แสดงเฉพาะประกาศที่มี note */}
      {note && (
        <p className="rounded-[7px] bg-[#fff5ee] px-[7px] py-[5px] text-xs leading-4">
          {note.text} <strong>{note.highlight}</strong> {note.extra}
        </p>
      )}
    </div>
  )
}

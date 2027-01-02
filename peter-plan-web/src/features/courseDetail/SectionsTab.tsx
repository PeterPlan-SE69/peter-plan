import pinIcon from '../../assets/icons/documents/pin.svg'
import type { CourseSection } from '../../types/course.ts'

// แท็บ "เซคที่เปิดสอน": 1 การ์ดต่อ 1 เซค บอกจำนวนที่รับ วันเวลา ห้องเรียน และผู้สอน
export default function SectionsTab({ sections = [] }: { sections?: CourseSection[] }) {
  return (
    <>
      <h2 className="text-xl font-bold text-ink lg:text-2xl">เซคที่เปิดสอน</h2>
      {sections.length === 0 && <p className="mt-1 text-subtle">ยังไม่มีข้อมูลเซคที่เปิดสอน</p>}
      <ul className="mt-5 flex flex-col gap-5 lg:mt-6 lg:gap-5">
        {sections.map((section) => (
          // มือถือ: การ์ดขาวมีเงา เรียงลงมาทีละบรรทัด จอคอม: กรอบเส้นบาง 4 คอลัมน์ กว้างเท่ากันทุกการ์ด ข้อมูลจึงตรงแนวกัน
          <li
            key={section.number}
            className="flex flex-col gap-2.5 rounded-3xl bg-white px-4 py-4 text-ink shadow-[0px_4px_8px_#0000001a] lg:grid lg:min-h-[97px] lg:grid-cols-[1.15fr_1fr_0.9fr_1.2fr] lg:items-center lg:gap-4 lg:border lg:border-divider lg:bg-transparent lg:px-8 lg:text-center lg:text-muted lg:shadow-none"
          >
            <h3 className="text-xl font-bold text-primary lg:text-base">
              <span className="lg:text-xl">Sec {section.number}</span> (รับ {section.capacity} คน)
            </h3>
            <p>
              วัน{section.day} <span className="block">เวลา {section.time}</span>
            </p>
            <p className="flex items-center gap-3 lg:justify-center">
              <img alt="" src={pinIcon} className="size-5 lg:hidden" />
              ห้องเรียน {section.room}
            </p>
            <p className="text-ink lg:font-bold">{section.teacher}</p>
          </li>
        ))}
      </ul>
    </>
  )
}

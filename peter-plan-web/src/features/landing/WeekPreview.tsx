const DAYS = ['จ', 'อ', 'พ', 'พฤ', 'ศ']
const HOURS = [9, 10, 11, 13, 14, 15]

// วิชาในตาราง: day กับ row นับจาก 1, span = กี่ชั่วโมง
const BLOCKS = [
  { code: 'CSS335', day: 1, row: 1, span: 3, color: 'bg-[#ffbcbc]' },
  { code: 'LNG', day: 2, row: 4, span: 2, color: 'bg-[#cfdef3]' },
  { code: 'GEN', day: 3, row: 2, span: 2, color: 'bg-[#ffe1c6]' },
  { code: 'CSS', day: 4, row: 5, span: 2, color: 'bg-[#ffbcbc]' },
  { code: 'LNG', day: 5, row: 1, span: 2, color: 'bg-[#cfdef3]' },
]

// ภาพประกอบบนมือถือ: ตารางเรียนทั้งสัปดาห์แบบย่อ
export default function WeekPreview() {
  return (
    <div className="rounded-3xl bg-surface px-3 pt-3 pb-7 text-ink">
      <p className="text-center font-bold">วางแผนตารางเรียน</p>
      {/* คอลัมน์แรกเป็นเวลา แถวแรกเป็นชื่อวัน */}
      <div className="mt-2.5 grid grid-cols-[28px_repeat(5,minmax(0,1fr))] grid-rows-[24px_repeat(6,28px)] gap-x-1 text-sm">
        {DAYS.map((day, index) => (
          <span key={day} className="flex items-center justify-center rounded-md bg-field text-[13px] font-bold" style={{ gridColumn: index + 2, gridRow: 1 }}>
            {day}
          </span>
        ))}
        {HOURS.map((hour, index) => (
          <span key={hour} className="self-center pl-1 text-subtle" style={{ gridColumn: 1, gridRow: index + 2 }}>
            {hour}
          </span>
        ))}
        {BLOCKS.map((block) => (
          <b
            key={`${block.code}-${block.day}`}
            className={`mt-1 truncate rounded-md px-0.5 pt-1 text-center text-[11px] min-[375px]:text-xs ${block.color}`}
            style={{ gridColumn: block.day + 1, gridRow: `${block.row + 1} / span ${block.span}` }}
          >
            {block.code}
          </b>
        ))}
      </div>
    </div>
  )
}

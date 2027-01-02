import PreviewFrame from './PreviewFrame.tsx'

// วิชาในตารางจำลอง: start กับ span นับเป็นช่องละครึ่งชั่วโมง เริ่มจาก 08:00 (ช่องที่ 1)
const DAYS = [
  { day: 'จ.', code: 'CSS342', start: 3, span: 8, color: 'bg-[#ffbcbc]' },
  { day: 'อ.', code: 'CSS324', start: 6, span: 4, color: 'bg-[#ffbcbc]' },
  { day: 'พ.', code: 'CSS335', start: 4, span: 6, color: 'bg-[#ffbcbc]' },
  { day: 'พฤ.', code: 'CSS371', start: 2, span: 6, color: 'bg-[#ffe5ae]' },
  { day: 'ศ.', code: 'LNG422', start: 12, span: 6, color: 'bg-[#afdcff]' },
  { day: 'ส.', code: 'LNG272', start: 4, span: 6, color: 'bg-[#afdcff]' },
]
const HOURS = [8, 9, 10, 11, 12, 13, 14, 15, 16]

// ภาพประกอบบนจอคอม: หน้าวางแผนตารางเรียนแบบย่อ
export default function PlannerPreview() {
  return (
    <PreviewFrame active="วางแผนตารางเรียน">
      <p className="pt-[1.6em] text-center text-[1.8em] leading-none font-bold">วางแผนตารางเรียน</p>
      <div className="mt-[1.8em] flex gap-[1.6em] px-[4em]">
        <div className="w-[17em] shrink-0 rounded-[1.6em] bg-surface p-[1.2em] shadow-[0_0.4em_0.8em_#0000001a]">
          <p className="rounded-full border border-field-border/60 px-[1.4em] py-[0.5em] text-subtle">ค้นหาวิชาเรียน</p>
          {['CSS342', 'CSS324', 'CSS335', 'CSS371', 'LNG422', 'LNG272'].map((code) => (
            <p key={code} className="mt-[0.9em] flex items-center justify-between rounded-[0.8em] bg-white px-[1em] py-[1em]">
              <b>{code}</b>
              <span className="flex size-[1.6em] items-center justify-center rounded-full border border-primary leading-none text-primary">+</span>
            </p>
          ))}
        </div>
        <div className="min-w-0 flex-1 rounded-[1.6em] bg-surface p-[1.4em] shadow-[0_0.4em_0.8em_#0000001a]">
          <p className="mb-[1.2em] flex items-center font-bold">
            ตารางเรียนของฉัน
            <span className="ml-auto rounded-full bg-primary px-[1.6em] py-[0.4em] text-surface">บันทึก</span>
          </p>
          {/* แถวเวลา: ช่องแรกเป็นชื่อวัน ที่เหลือชั่วโมงละ 2 ช่อง */}
          <div className="grid grid-cols-[4em_repeat(18,1fr)] rounded-t-[0.8em] bg-[#ffd9b3] py-[0.7em] text-center">
            <span />
            {HOURS.map((hour) => (
              <span key={hour} className="col-span-2">
                {hour}:00
              </span>
            ))}
          </div>
          {DAYS.map((item) => (
            <div key={item.day} className="grid h-[5.2em] grid-cols-[4em_repeat(18,1fr)] items-stretch border-x border-b border-divider bg-white text-center">
              <b className="self-center">{item.day}</b>
              {/* +1 เพราะช่องแรกเป็นชื่อวัน */}
              <span className={`flex items-center justify-center font-bold ${item.color}`} style={{ gridColumn: `${item.start + 1} / span ${item.span}` }}>
                {item.code}
              </span>
            </div>
          ))}
        </div>
      </div>
    </PreviewFrame>
  )
}

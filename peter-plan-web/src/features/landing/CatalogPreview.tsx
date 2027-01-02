import mascot from '../../assets/login/mascot.svg'
import PreviewFrame from './PreviewFrame.tsx'

// วิชาในตารางจำลอง
const ROWS = [
  { code: 'CSS342', name: 'Data science and data engineering' },
  { code: 'CSS324', name: 'Network computing' },
  { code: 'CSS335', name: 'วิศวกรรมซอฟต์แวร์ 1' },
  { code: 'CSS336', name: 'วิศวกรรมซอฟต์แวร์ 2' },
  { code: 'XXXxxx', name: 'วิชาเลือกเสรี', free: true },
]

// ภาคเรียน 1 ภาคในภาพ
function Semester({ term }: { term: number }) {
  return (
    <div className="mt-[1.3em] overflow-hidden rounded-[1.6em] bg-surface shadow-[0_0.4em_0.8em_#0000001a]">
      <p className="flex justify-between bg-primary-soft px-[2.2em] py-[0.8em] text-[1.15em] font-bold text-primary">
        ภาคเรียนที่ {term}
        <span>รวม 15 หน่วยกิต</span>
      </p>
      {ROWS.map((row) => (
        <p key={row.code} className="flex items-center border-t border-field px-[2.4em] py-[0.85em]">
          <b className="w-[6em]">{row.code}</b>
          <span className="flex-1">{row.name}</span>
          <span className={`w-[8em] rounded-full py-[0.15em] text-center ${row.free ? 'bg-[#d8efff] text-[#1f6e9e]' : 'bg-[#ffe1c6] text-[#b04600]'}`}>{row.free ? 'วิชาเสรี' : 'วิชาบังคับ'}</span>
          <span className="w-[7.5em] text-right">3 หน่วยกิต</span>
        </p>
      ))}
    </div>
  )
}

// ภาพประกอบบนจอคอม: หน้าคลังวิชาเรียนแบบย่อ
export default function CatalogPreview() {
  return (
    <PreviewFrame active="คลังวิชาเรียน">
      <div className="px-[6em] pt-[2.8em]">
        <div className="flex gap-[1em]">
          <p className="flex-1 rounded-full border border-field-border/60 bg-surface px-[2em] py-[0.6em] text-subtle">ค้นหาชื่อ หรือรหัสวิชาเรียนที่สนใจ</p>
          <p className="rounded-full border border-field-border/60 bg-surface px-[2em] py-[0.6em]">วิชาที่บันทึกไว้</p>
        </div>
        <div className="mt-[2.4em] flex items-start gap-[1.8em]">
          <div className="w-[17em] shrink-0 overflow-hidden rounded-[1.6em] border border-field-border/60 bg-surface shadow-[0_0.4em_0.8em_#0000001a]">
            <p className="bg-[#3d3d3d] px-[1.5em] py-[0.8em] font-bold text-surface">เลือกโครงสร้างหลักสูตร</p>
            <div className="px-[1.5em] pt-[1em] pb-[1.8em]">
              {[
                { label: 'เลือกคณะ', value: 'วิทยาศาสตร์' },
                { label: 'เลือกภาควิชา', value: 'คณิตศาสตร์' },
                { label: 'เลือกสาขา', value: 'วิทยาการคอมพิวเตอร์ฯ' },
              ].map((field) => (
                <p key={field.label} className="mb-[0.9em]">
                  {field.label}
                  <span className="mt-[0.1em] block rounded-full border border-field-border/60 px-[1em] py-[0.4em]">{field.value}</span>
                </p>
              ))}
              <p className="mt-[1.8em] font-bold">เลือกชั้นปี</p>
              <p className="mt-[0.3em] grid grid-cols-4 rounded-full border border-field-border/60 text-center">
                {[1, 2, 3, 4].map((year) => (
                  <span key={year} className={`rounded-full py-[0.4em] ${year === 3 ? 'bg-primary text-surface' : ''}`}>
                    {year}
                  </span>
                ))}
              </p>
            </div>
          </div>
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-[0.5em] text-[1.8em] leading-[1.6] font-bold">
              <img alt="" src={mascot} className="h-[1.6em] w-auto" />
              สาขาวิทยาการคอมพิวเตอร์ประยุกต์
            </p>
            <Semester term={1} />
            <Semester term={2} />
          </div>
        </div>
      </div>
    </PreviewFrame>
  )
}

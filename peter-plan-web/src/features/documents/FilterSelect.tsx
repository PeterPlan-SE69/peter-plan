import desktopArrow from '../../assets/icons/documents/arrow-down.svg'
import mobileArrow from '../../assets/icons/documents/mobile/arrow-down.svg'

interface FilterSelectProps {
  // ข้อความตอนยังไม่เลือก เช่น "คณะ"
  label: string
  options: string[]
  value: string
  onChange: (value: string) => void
}

// ปุ่มเลือกตัวกรองทรงแคปซูล ใช้ <select> ของเบราว์เซอร์ จึงใช้คีย์บอร์ดได้เลย
// มือถือ: ปุ่มยืดเต็มช่อง มีเงา ลูกศรอยู่ซ้าย
// จอคอม: มีขอบ ลูกศรอยู่ขวา กว้างพอดีกับข้อความที่เลือกอยู่ (field-sizing-content)
export default function FilterSelect({ label, options, value, onChange }: FilterSelectProps) {
  return (
    <div className="relative min-w-0 flex-1 lg:flex-none">
      <select
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 w-full cursor-pointer appearance-none truncate rounded-3xl bg-white pr-3 pl-11 text-sm font-semibold text-[#3b475c] shadow-[0px_4px_10px_0px_#0000001a] lg:field-sizing-content lg:w-auto lg:rounded-full lg:border lg:border-[#e0e0e0] lg:pr-9 lg:pl-4 lg:text-lg lg:font-medium lg:text-[#444] lg:shadow-none"
      >
        {/* ค่าว่าง = แสดงทั้งหมด */}
        <option value="">{label}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <img alt="" src={mobileArrow} className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 lg:hidden" />
      <img alt="" src={desktopArrow} className="pointer-events-none absolute top-1/2 right-3 hidden size-4 -translate-y-1/2 lg:block" />
    </div>
  )
}

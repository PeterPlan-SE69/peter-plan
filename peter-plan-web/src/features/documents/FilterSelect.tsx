import arrowDownIcon from '../../assets/icons/documents/arrow-down.svg'

interface FilterSelectProps {
  // ข้อความตอนยังไม่เลือก เช่น "คณะ"
  label: string
  options: string[]
  value: string
  onChange: (value: string) => void
}

// ปุ่มเลือกตัวกรองทรงแคปซูล ใช้ <select> ของเบราว์เซอร์ จึงใช้คีย์บอร์ดได้เลย
// field-sizing-content: ปุ่มกว้างพอดีกับข้อความที่เลือกอยู่
export default function FilterSelect({ label, options, value, onChange }: FilterSelectProps) {
  return (
    <div className="relative">
      <select
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="field-sizing-content h-10 cursor-pointer sm:h-11 appearance-none rounded-full border border-[#e0e0e0] bg-white pr-9 pl-4 text-base font-medium sm:text-lg text-[#444]"
      >
        {/* ค่าว่าง = แสดงทั้งหมด */}
        <option value="">{label}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <img alt="" src={arrowDownIcon} className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2" />
    </div>
  )
}

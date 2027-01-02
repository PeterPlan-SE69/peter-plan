import searchIcon from '../../assets/icons/search/search.png'

// แถวสีเทาแทนวิชาอื่นๆ: ป้ายทางขวา และความกว้างของแถบ
const PLACEHOLDER_ROWS = [
  { badge: 'เหลือที่นั่ง', badgeClass: 'bg-[#ffecc2] text-[#8a5a00]', width: 'w-[130px]' },
  { badge: 'เปิดสอน', badgeClass: 'bg-[#d8efff] text-[#1f6e9e]', width: 'w-[100px]' },
]

const badgeBase = 'rounded-full px-2.5 py-0.5 text-xs'

// ภาพประกอบบนมือถือ: หน้าค้นหาวิชาแบบย่อ
export default function SearchPreview() {
  return (
    <div className="rounded-3xl bg-surface px-3.5 pt-3.5 pb-9 text-xs text-ink shadow-[0px_6px_16px_#0000001a]">
      <p className="flex h-[38px] items-center gap-2 rounded-full bg-field px-3 text-[13px] text-subtle">
        <img alt="" src={searchIcon} className="size-4" />
        ค้นหารหัสวิชา หรือชื่อวิชา
      </p>
      <div className="mt-2.5 flex gap-1.5">
        <span className="rounded-full bg-primary px-2.5 py-0.5 font-bold text-surface">ทั้งหมด</span>
        <span className="rounded-full bg-field px-2.5 py-0.5">GEN</span>
        <span className="rounded-full bg-field px-2.5 py-0.5">LNG</span>
      </div>
      <div className="mt-2.5 flex items-center justify-between border-t border-divider py-2.5">
        <p>
          <span className="block font-bold text-primary">CSS335</span>
          <span className="text-[13px]">วิศวกรรมซอฟต์แวร์ 1</span>
        </p>
        <span className={`${badgeBase} bg-[#d8efff] text-[#1f6e9e]`}>เปิดสอน</span>
      </div>
      {PLACEHOLDER_ROWS.map((row) => (
        <div key={row.badge} className="flex items-center justify-between border-t border-divider py-2.5">
          <div>
            <span className="block h-2 w-11 rounded-full bg-[#ffd9c2]" />
            <span className={`mt-1.5 block h-2.5 rounded-full bg-[#e9e5df] ${row.width}`} />
          </div>
          <span className={`${badgeBase} ${row.badgeClass}`}>{row.badge}</span>
        </div>
      ))}
    </div>
  )
}

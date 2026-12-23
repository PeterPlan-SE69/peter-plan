import { useRef, useState } from 'react'
import bookmarkIcon from '../../assets/icons/search/bookmark-empty.svg'
import searchIcon from '../../assets/icons/search/search.png'
import type { Course } from '../../types/course.ts'

// ข้อมูลที่แถบค้นหารับเข้ามา (ใช้เฉพาะไฟล์นี้)
interface CourseSearchBarProps {
  // คำที่พิมพ์อยู่ในช่องค้นหา
  query: string
  onQueryChange: (query: string) => void
  // วิชาที่ค้นเจอจากคำที่พิมพ์
  results: Course[]
}

// แถบค้นหาวิชา: ช่องพิมพ์พร้อมรายการผลค้นหา และปุ่มวิชาที่บันทึกไว้
export default function CourseSearchBar({ query, onQueryChange, results }: CourseSearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  // รายการผลค้นหาเปิดอยู่ไหม
  const [open, setOpen] = useState(false)
  const showResults = open && query.trim() !== ''

  const changeQuery = (value: string) => {
    onQueryChange(value)
    setOpen(true)
  }

  const clearQuery = () => {
    onQueryChange('')
    inputRef.current?.focus()
  }

  // เลือกวิชา: ใส่รหัสวิชาลงในช่อง แล้วปิดรายการ
  // API: ถ้ามีหน้ารายละเอียดวิชา ให้พาไปหน้านั้นและดึงข้อมูลวิชาด้วยรหัสนี้
  const selectCourse = (course: Course) => {
    onQueryChange(course.code)
    setOpen(false)
  }

  return (
    // จอแคบกว่า 640px ปุ่มจะลงไปอยู่บรรทัดล่าง
    <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
      {/* จองที่สูง 50px ไว้ รายการผลค้นหาจะลอยทับเนื้อหาด้านล่าง ไม่ดันลงไป */}
      <div
        className="relative h-[50px] min-w-0 sm:flex-1"
        // โฟกัสย้ายออกไปนอกช่องค้นหา ให้ปิดรายการ
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape' && showResults) {
            event.preventDefault()
            setOpen(false)
          }
        }}
      >
        {/* ว่าง = พื้นขาวเทา, กำลังพิมพ์หรือมีข้อความ = พื้นสีอ่อน กรอบเป็นสีเดียวกันตลอด */}
        <div
          className={`group absolute inset-x-0 top-0 z-10 overflow-hidden rounded-[25px] border border-[#dedede] focus-within:bg-surface ${query ? 'bg-surface' : 'bg-field'}`}
        >
          <div className="flex h-12 items-center gap-2 px-6">
            {/* ใช้ label ครอบ เพื่อให้กดที่ไอคอนแล้วพิมพ์ได้ */}
            <label className="flex h-full min-w-0 flex-1 items-center gap-3.5">
              {/* ใช้รูปแว่นขยายเป็นแม่พิมพ์ (mask) เพื่อให้เปลี่ยนสีได้ */}
              <span
                aria-hidden="true"
                className="size-[26px] shrink-0 bg-muted mask-contain mask-no-repeat group-focus-within:bg-ink"
                style={{ maskImage: `url("${searchIcon}")` }}
              />
              {/* ซ่อนกากบาทของเบราว์เซอร์ เพราะเปลี่ยนสีไม่ได้ เราทำปุ่มเองด้านล่าง */}
              <input
                ref={inputRef}
                type="search"
                aria-label="ค้นหาวิชาเรียน"
                value={query}
                onChange={(event) => changeQuery(event.target.value)}
                onFocus={() => setOpen(true)}
                onClick={() => setOpen(true)}
                placeholder="ค้นหาชื่อ หรือรหัสวิชาเรียนที่สนใจ เช่น GEN111 หรือ วิชาการเขียนโปรแกรมเบื้องต้น"
                className="w-full min-w-0 text-ellipsis bg-transparent text-base text-ink outline-none placeholder:text-subtle [&::-webkit-search-cancel-button]:appearance-none"
              />
            </label>
            {/* ปุ่มกากบาท แสดงเมื่อมีข้อความ กดแล้วลบข้อความและพิมพ์ต่อได้ */}
            {query && (
              <button type="button" aria-label="ล้างคำค้นหา" onClick={clearQuery} className="-mr-2 flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink hover:bg-primary-soft">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            )}
          </div>
          {/* รายการผลค้นหา ไม่มีเส้นคั่นตามดีไซน์ */}
          {showResults && (
            <ul aria-label="ผลการค้นหา" className="max-h-[300px] overflow-y-auto text-ink">
              {results.map((course) => (
                <li key={course.code}>
                  <button
                    type="button"
                    // กันไม่ให้ช่องพิมพ์เสียโฟกัสก่อนที่การคลิกจะทำงาน
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => selectCourse(course)}
                    className="min-h-[50px] w-full cursor-pointer px-7 py-3 text-left text-base hover:bg-primary-soft"
                  >
                    {course.code} {course.name}
                  </button>
                </li>
              ))}
              {results.length === 0 && <li className="px-7 py-3 text-base text-subtle">ไม่พบรายวิชา</li>}
            </ul>
          )}
        </div>
      </div>
      {/* API: ต้องใช้รายการวิชาที่ผู้ใช้บันทึกไว้ */}
      {/* ยังไม่มีหน้าวิชาที่บันทึกไว้ ปุ่มนี้จึงยังกดแล้วไม่เกิดอะไร */}
      <button
        type="button"
        className="flex h-[50px] w-[182px] shrink-0 cursor-pointer items-center justify-center gap-2.5 self-end rounded-full border border-field-border bg-surface text-base text-ink hover:bg-primary-soft sm:self-start"
      >
        <img alt="" className="size-6" src={bookmarkIcon} />
        วิชาที่บันทึกไว้
      </button>
    </div>
  )
}

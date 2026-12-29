import { useRef, useState, useSyncExternalStore } from 'react'
import bookmarkIcon from '../../assets/icons/search/bookmark-empty.svg'
import searchIcon from '../../assets/icons/search/search.png'
import type { Course } from '../../types/course.ts'
import Icon from '../recommend/Icon.tsx'

// ข้อมูลที่แถบค้นหารับเข้ามา (ใช้เฉพาะไฟล์นี้)
interface CourseSearchBarProps {
  // คำที่พิมพ์อยู่ในช่องค้นหา
  query: string
  onQueryChange: (query: string) => void
  // วิชาที่ค้นเจอจากคำที่พิมพ์
  results: Course[]
  // กดเลือกวิชาจากผลค้นหา
  onSelect: (course: Course) => void
  // กำลังดูวิชาที่บันทึกไว้อยู่ไหม และกดปุ่มเพื่อสลับ
  savedActive: boolean
  onToggleSavedView: () => void
}

// จอคอมคือกว้างตั้งแต่ 1024px (ค่าเดียวกับ lg ของ Tailwind)
const desktopQuery = window.matchMedia('(min-width: 1024px)')

// บอกให้ React วาดใหม่เมื่อความกว้างจอข้ามจุดนี้
function subscribeDesktop(onChange: () => void) {
  desktopQuery.addEventListener('change', onChange)
  return () => desktopQuery.removeEventListener('change', onChange)
}

// แถบค้นหาวิชา: ช่องพิมพ์พร้อมรายการผลค้นหา และปุ่มวิชาที่บันทึกไว้
export default function CourseSearchBar({ query, onQueryChange, results, onSelect, savedActive, onToggleSavedView }: CourseSearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  // รายการผลค้นหาเปิดอยู่ไหม
  const [open, setOpen] = useState(false)
  const showResults = open && query.trim() !== ''
  // ข้อความตัวอย่างในช่องพิมพ์ จอคอมกับมือถือยาวไม่เท่ากัน จึงต้องรู้ความกว้างจอ
  const isDesktop = useSyncExternalStore(subscribeDesktop, () => desktopQuery.matches)

  const changeQuery = (value: string) => {
    onQueryChange(value)
    setOpen(true)
  }

  const clearQuery = () => {
    onQueryChange('')
    inputRef.current?.focus()
  }

  return (
    // ช่องค้นหาและปุ่มอยู่แถวเดียวกันทุกขนาดจอ
    <div className="flex gap-2 lg:gap-4">
      {/* จองที่ไว้ (มือถือสูง 48px จอคอม 50px) รายการผลค้นหาจะลอยทับเนื้อหาด้านล่าง ไม่ดันลงไป */}
      <div
        className="relative h-12 min-w-0 flex-1 lg:h-[50px]"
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
        {/* ว่าง = พื้นขาวเทา, กำลังพิมพ์หรือมีข้อความ = พื้นสีอ่อน กรอบเป็นสีเดียวกันตลอด (มือถือ #C9C9C9, จอคอม #DEDEDE) */}
        <div
          className={`group absolute inset-x-0 top-0 z-10 overflow-hidden rounded-3xl border border-field-border focus-within:bg-surface lg:rounded-[25px] lg:border-[#dedede] ${query ? 'bg-surface' : 'bg-field'}`}
        >
          <div className="flex h-[46px] items-center gap-2 px-3 lg:h-12 lg:px-6">
            {/* ใช้ label ครอบ เพื่อให้กดที่ไอคอนแล้วพิมพ์ได้ */}
            <label className="flex h-full min-w-0 flex-1 items-center gap-3 lg:gap-3.5">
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
                placeholder={isDesktop ? 'ค้นหาชื่อ หรือรหัสวิชาเรียนที่สนใจ เช่น GEN111 หรือ วิชาการเขียนโปรแกรมเบื้องต้น' : 'ค้นหาชื่อ หรือรหัสวิชาเรียนที่สนใจ'}
                className="w-full min-w-0 text-ellipsis bg-transparent text-sm text-ink outline-none lg:text-base placeholder:text-subtle [&::-webkit-search-cancel-button]:appearance-none"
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
                    onClick={() => onSelect(course)}
                    className="min-h-12 w-full cursor-pointer px-4 py-3 text-left text-sm hover:bg-primary-soft lg:min-h-[50px] lg:px-7 lg:text-base"
                  >
                    {course.code} {course.name}
                  </button>
                </li>
              ))}
              {results.length === 0 && <li className="px-4 py-3 text-sm text-subtle lg:px-7 lg:text-base">ไม่พบรายวิชา</li>}
            </ul>
          )}
        </div>
      </div>
      {/* สลับไปดูวิชาที่บันทึกไว้ กดซ้ำเพื่อกลับ ตอนเปิดอยู่เป็นสีส้ม */}
      <button
        type="button"
        // มือถือเป็นปุ่มวงกลมมีแต่ไอคอน จอคอมมีข้อความด้วย
        aria-label="วิชาที่บันทึกไว้"
        aria-pressed={savedActive}
        onClick={onToggleSavedView}
        className={`flex size-12 shrink-0 cursor-pointer items-center justify-center gap-2.5 rounded-full border text-base hover:bg-primary-soft motion-safe:transition-colors lg:h-[50px] lg:w-[182px] lg:bg-surface ${
          savedActive ? 'border-primary bg-surface text-primary' : 'border-field-border bg-field text-ink'
        }`}
      >
        <Icon src={bookmarkIcon} className={`size-6 ${savedActive ? '' : 'text-muted'}`} />
        <span className="hidden lg:inline">วิชาที่บันทึกไว้</span>
      </button>
    </div>
  )
}

import type { KeyboardEvent } from 'react'
import { COURSE_TABS } from './courseTabList.ts'
import type { CourseTab } from './courseTabList.ts'

// แท็บของหน้ารายละเอียดวิชา เส้นสีส้มเลื่อนไปใต้แท็บที่เลือก
// ใช้คีย์บอร์ดได้: ลูกศรซ้ายขวาเปลี่ยนแท็บ
export default function CourseTabs({ active, onChange }: { active: CourseTab; onChange: (tab: CourseTab) => void }) {
  const activeIndex = COURSE_TABS.findIndex((tab) => tab.id === active)

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    // เลยแท็บสุดท้ายแล้ววนกลับไปแท็บแรก
    const next = (activeIndex + step + COURSE_TABS.length) % COURSE_TABS.length
    onChange(COURSE_TABS[next].id)
    event.currentTarget.querySelectorAll<HTMLElement>('[role=tab]')[next].focus()
  }

  return (
    <div role="tablist" aria-label="ข้อมูลรายวิชา" onKeyDown={handleKeyDown} className="relative grid grid-cols-4 border-b-[3px] border-field">
      {COURSE_TABS.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          id={`tab-${tab.id}`}
          aria-selected={tab.id === active}
          aria-controls="course-tab-panel"
          tabIndex={tab.id === active ? 0 : -1}
          onClick={() => onChange(tab.id)}
          className={`min-h-[52px] cursor-pointer rounded-t-lg text-[13px] leading-5 font-bold min-[375px]:text-[15px] lg:text-base hover:text-primary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary motion-safe:transition-colors ${
            tab.id === active ? 'text-primary' : 'text-muted'
          }`}
        >
          <span className="lg:hidden">{tab.shortLabel}</span>
          <span className="hidden lg:inline">{tab.label}</span>
        </button>
      ))}
      <span
        aria-hidden="true"
        className="absolute -bottom-[3px] left-0 h-[3px] w-1/4 bg-primary duration-300 ease-out motion-safe:transition-transform"
        style={{ transform: `translateX(${activeIndex * 100}%)` }}
      />
    </div>
  )
}

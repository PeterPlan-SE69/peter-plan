import { Link } from 'react-router'
import { PATHS } from '../../paths.ts'
import Arrow from './Arrow.tsx'
import { CONTAINER, PRIMARY_BUTTON, SECTION_TITLE } from './layout.ts'
import PlannerPreview from './PlannerPreview.tsx'
import WeekPreview from './WeekPreview.tsx'

// static: ข้อความและภาพตัวอย่างตั้งไว้ในโค้ด ไม่ต้องใช้ API
// ชวนวางแผนตารางเรียน พร้อมภาพตัวอย่างตาราง
export default function PlannerSection() {
  return (
    <section aria-labelledby="planner-title" className={`${CONTAINER} pt-12 lg:pt-[76px] lg:pb-12`}>
      <div className="rounded-3xl bg-primary-soft px-5 pt-5 pb-4 lg:flex lg:items-center lg:gap-10 lg:px-9 lg:py-8">
        <div className="lg:flex lg:w-[43%] lg:shrink-0 lg:flex-col lg:items-center lg:text-center">
          <h2 id="planner-title" className={SECTION_TITLE}>
            จัดตารางให้ลงตัวในแบบของคุณ
          </h2>
          <p className="mt-2.5 mb-3 text-subtle lg:mt-5 lg:mb-10 lg:text-lg lg:text-ink">
            เลือกวิชาที่ใช่ จัดตารางเรียนที่ชอบ <br />
            และดูภาพรวมของทั้งสัปดาห์ได้ในที่เดียว
          </p>
          <Link to={PATHS.planner} className={PRIMARY_BUTTON}>
            เริ่มวางแผนตารางเรียน
            <Arrow />
          </Link>
        </div>
        {/* ภาพประกอบ กดไม่ได้ */}
        <div aria-hidden="true" className="mt-4 select-none lg:mt-0 lg:min-w-0 lg:flex-1">
          <div className="lg:hidden">
            <WeekPreview />
          </div>
          <div className="hidden lg:block">
            <PlannerPreview />
          </div>
        </div>
      </div>
    </section>
  )
}

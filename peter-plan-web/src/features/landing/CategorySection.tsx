import { Link } from 'react-router'
import { PATHS } from '../../paths.ts'
import Arrow from './Arrow.tsx'
import { CONTAINER, SECTION_TITLE } from './layout.ts'
import ScrollRow from './ScrollRow.tsx'

// ส่วน "สำรวจตามหมวด" ของหน้าแนะนำวิชาเรียน (id ของหัวข้อในหน้านั้น)
const EXPLORE_HASH = '#explore-heading'

// static: หมวดวิชา 3 หมวดตั้งไว้ในโค้ด ไม่ต้องใช้ API (วิชาในแต่ละหมวดเป็นข้อมูลของหน้าแนะนำวิชาเรียน)
// id ต้องตรงกับ id ของหมวดในหน้าแนะนำวิชาเรียน (mockdataRecommendations.ts) เพื่อให้เปิดหมวดนั้นทันที
// ยังไม่มีไฟล์รูปหมวด จึงใช้สีพื้นแทนไปก่อน
const CATEGORIES = [
  { id: 'gen', title: 'ที่สุดของวิชา GEN', code: 'GEN', coverClass: 'bg-[#474740]' },
  { id: 'english', title: 'ที่สุดของวิชาภาษาอังกฤษ', code: 'LNG', coverClass: 'bg-[#7a5848]' },
  { id: 'language', title: 'ภาษาที่ 3 ก็สำคัญ !', code: 'LNG', coverClass: 'bg-[#1f6e9e]' },
]

// หมวดวิชาที่น่าสนใจ กดการ์ดแล้วเปิดหมวดนั้นในหน้าแนะนำวิชาเรียน
export default function CategorySection() {
  return (
    <section aria-labelledby="categories-title" className={`${CONTAINER} pt-14 lg:pb-9`}>
      <h2 id="categories-title" className={SECTION_TITLE}>
        เริ่มจากวิชาที่น่าสนใจ แล้วหาวิชาที่ใช่สำหรับคุณ
      </h2>
      <div className="mb-3 lg:mb-7 lg:flex lg:items-end lg:justify-between">
        <p className="mt-2 text-subtle lg:text-lg lg:text-ink">ลองสำรวจรายวิชาเหล่านี้ แล้วอ่านรายละเอียดและรีวิวก่อนตัดสินใจ</p>
        <Link to={`${PATHS.recommend}${EXPLORE_HASH}`} className="mt-2 inline-flex min-h-11 items-center gap-4 font-bold text-primary hover:underline lg:min-h-0 lg:gap-1.5">
          ประเภทวิชาทั้งหมด
          <Arrow className="size-5 lg:hidden" />
          <Arrow type="chevron" className="hidden size-4 lg:block" />
        </Link>
      </div>
      <ScrollRow label="หมวดวิชา">
        {CATEGORIES.map((category) => (
          <li key={category.id} className="w-[266px] shrink-0 snap-start lg:w-auto">
            <Link
              to={`${PATHS.recommend}?category=${category.id}${EXPLORE_HASH}`}
              className="group block overflow-hidden rounded-3xl bg-primary text-surface focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink motion-safe:transition hover:shadow-[0px_6px_16px_#00000033] lg:rounded-xl"
            >
              <div className={`flex h-[142px] items-end p-4 text-sm font-bold lg:h-[90px] lg:items-start lg:justify-between lg:px-5 lg:py-2.5 lg:text-base ${category.coverClass}`}>
                <span className="hidden rounded-full bg-white px-2 text-primary lg:inline">ประเภท</span>
                <span className="rounded-full bg-white px-3 py-0.5 text-ink lg:px-4 lg:py-0">{category.code}</span>
              </div>
              <div className="px-4 pt-3 pb-3 lg:px-6 lg:pt-7 lg:pb-5">
                <h3 className="font-bold text-ink lg:border-b lg:border-white/70 lg:pb-3.5 lg:text-[22px] lg:text-surface">{category.title}</h3>
                {/* มือถือเป็นปุ่มสีขาว จอคอมเป็นข้อความใต้เส้น */}
                <p className="mt-2 flex h-[42px] items-center justify-between rounded-full bg-surface px-3.5 text-sm font-bold text-primary lg:mt-2.5 lg:h-auto lg:bg-transparent lg:px-0 lg:text-base lg:text-surface">
                  ดูรายวิชาที่เกี่ยวข้อง
                  <Arrow className="size-5 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ScrollRow>
    </section>
  )
}

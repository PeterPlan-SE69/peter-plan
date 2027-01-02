import type { NewsItem } from '../../types/news.ts'
import Arrow from './Arrow.tsx'
import { CONTAINER, SECTION_TITLE } from './layout.ts'
import ScrollRow from './ScrollRow.tsx'

// ข่าวและประกาศ: มือถือปัดดูทีละรูป จอคอมเรียง 3 รูป
// API: รูปข่าวมาจากระบบแอดมิน (ดู sampleNews.ts)
export default function NewsSection({ news }: { news: NewsItem[] }) {
  return (
    <section aria-labelledby="news-title" className={`${CONTAINER} pt-9 lg:pt-16 lg:pb-8`}>
      <h2 id="news-title" className={SECTION_TITLE}>
        NEWS / ประกาศ
      </h2>
      <p className="mt-1 mb-6 text-sm text-subtle lg:mb-5 lg:text-lg lg:text-ink">ข่าวสารและข้อมูลที่ช่วยให้เตรียมตัวก่อนเริ่มเทอมได้ง่ายขึ้น</p>

      <ScrollRow label="ข่าวล่าสุด" dots={news.length} gapClass="lg:gap-3">
        {news.map((item) => (
          <li key={item.id} className="w-[272px] shrink-0 snap-start lg:w-auto">
            <img alt={item.title} src={item.image} loading="lazy" className="aspect-square w-full rounded-3xl object-cover lg:aspect-[410/418] lg:rounded-none" />
          </li>
        ))}
      </ScrollRow>

      {/* ยังไม่ได้ทำส่วนดูข่าวทั้งหมด ปุ่มนี้จึงกดแล้วยังไม่เกิดอะไร */}
      {/* API: ตอนทำต้องดึงข่าวทั้งหมด ไม่ใช่แค่ 3 รายการล่าสุด */}
      <button
        type="button"
        className="mx-auto mt-3 flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-3 font-bold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-primary lg:mt-5 lg:flex-col lg:gap-0 lg:text-lg"
      >
        ข่าวสารทั้งหมด
        <Arrow type="down" className="size-4" />
      </button>
    </section>
  )
}

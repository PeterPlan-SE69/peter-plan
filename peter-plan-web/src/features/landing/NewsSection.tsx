import { useState } from 'react'
import type { NewsItem } from '../../types/news.ts'
import Arrow from './Arrow.tsx'
import { CONTAINER, SECTION_TITLE } from './layout.ts'
import ScrollRow from './ScrollRow.tsx'

// จำนวนข่าวที่แสดงก่อนกด "ข่าวสารทั้งหมด"
const PREVIEW_COUNT = 3

// รูปข่าว 1 ใบ ถ้าไม่มีรูปจะแสดงหัวข้อแทน
function NewsCard({ item }: { item: NewsItem }) {
  if (item.image) return <img alt={item.title} src={item.image} loading="lazy" className="aspect-square w-full rounded-3xl object-cover lg:rounded-xl" />
  return (
    <p className="flex aspect-square w-full items-center justify-center rounded-3xl bg-primary p-4 text-center font-bold text-surface lg:rounded-xl lg:p-8 lg:text-2xl">
      {item.title}
    </p>
  )
}

// ข่าวและประกาศ: แสดง 3 รายการล่าสุด กดแล้วกางดูทั้งหมดในหน้าเดิม
export default function NewsSection({ news }: { news: NewsItem[] }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <section aria-labelledby="news-title" className={`${CONTAINER} pt-9 lg:pt-16 lg:pb-8`}>
      <h2 id="news-title" className={SECTION_TITLE}>
        NEWS / ประกาศ
      </h2>
      <p className="mt-1 mb-6 text-sm text-subtle lg:mb-5 lg:text-lg lg:text-ink">ข่าวสารและข้อมูลที่ช่วยให้เตรียมตัวก่อนเริ่มเทอมได้ง่ายขึ้น</p>

      {expanded ? (
        <ul aria-label="ข่าวสารทั้งหมด" className="grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-6">
          {news.map((item) => (
            <li key={item.id}>
              <NewsCard item={item} />
            </li>
          ))}
        </ul>
      ) : (
        <ScrollRow label="ข่าวล่าสุด" dots={Math.min(news.length, PREVIEW_COUNT)}>
          {news.slice(0, PREVIEW_COUNT).map((item) => (
            <li key={item.id} className="w-[272px] shrink-0 snap-start lg:w-auto">
              <NewsCard item={item} />
            </li>
          ))}
        </ScrollRow>
      )}

      {news.length > PREVIEW_COUNT && (
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
          className="mx-auto mt-3 flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-3 font-bold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-primary lg:mt-5 lg:flex-col lg:gap-0 lg:text-lg"
        >
          {expanded ? 'ย่อข่าวสาร' : 'ข่าวสารทั้งหมด'}
          <Arrow type="down" className={`size-4 motion-safe:transition-transform ${expanded ? 'rotate-180' : ''}`} />
        </button>
      )}
    </section>
  )
}

import { Link } from 'react-router'
import bookIcon from '../../assets/icons/landing/book.svg'
import clipboardIcon from '../../assets/icons/landing/clipboard.svg'
import documentEditIcon from '../../assets/icons/landing/document-edit.svg'
import heartIcon from '../../assets/icons/landing/heart.svg'
import { PATHS } from '../../paths.ts'
import Icon from '../recommend/Icon.tsx'
import Arrow from './Arrow.tsx'
import { CONTAINER } from './layout.ts'

// static: เมนูหลักของเว็บ ตั้งไว้ในโค้ด ไม่ต้องใช้ API
const FEATURES = [
  { title: 'คลังวิชาเรียน', description: 'ค้นหาวิชาที่อยากเรียน', icon: bookIcon, path: PATHS.catalog },
  { title: 'วางแผนตารางเรียน', description: 'จัดเทอมนี้ให้ลงตัว', icon: clipboardIcon, path: PATHS.planner },
  { title: 'เอกสารคำร้อง', description: 'รวมเอกสารที่ต้องใช้', icon: documentEditIcon, path: PATHS.documents },
  { title: 'วิชาที่เหมาะกับคุณ', description: 'รู้จักวิชาก่อนลงเรียน', icon: heartIcon, path: PATHS.recommend },
]

// การ์ดพาไปหน้าหลักทั้ง 4 หน้า มือถือแถวละ 2 ใบ จอคอมแถวละ 4 ใบ
export default function FeatureCards() {
  return (
    <section aria-labelledby="features-title" className={`${CONTAINER} pt-11 lg:pt-8`}>
      <h2 id="features-title" className="text-center text-xl leading-[1.45] font-bold text-ink lg:text-[34px]">
        รวมรายวิชาของทุกคณะใน <span className="text-primary">KMUTT</span> ไว้ให้คุณเลือกในที่เดียว
        <br className="hidden lg:inline" /> อยากเรียนวิชาอะไร ค้นหาได้เลย
      </h2>
      <ul className="mt-5 grid grid-cols-2 gap-3 lg:mt-14 lg:grid-cols-4 lg:gap-7">
        {FEATURES.map((feature) => (
          <li key={feature.path}>
            {/* กดได้ทั้งการ์ด */}
            <Link
              to={feature.path}
              className="group flex h-full flex-col rounded-3xl border border-divider bg-surface p-4 focus-visible:outline-2 focus-visible:outline-primary motion-safe:transition hover:border-primary hover:shadow-[0px_6px_16px_#0000001a] motion-safe:hover:-translate-y-1 lg:bg-white"
            >
              <span className="flex size-10 items-center justify-center rounded-[10px] bg-primary text-surface">
                <Icon src={feature.icon} />
              </span>
              <span className="mt-3 font-bold text-ink lg:mt-3.5 lg:text-xl">{feature.title}</span>
              <span className="mt-1 mb-3 text-sm text-subtle lg:mb-5 lg:text-base">{feature.description}</span>
              <span className="mt-auto flex items-center justify-between border-t border-divider pt-2.5 text-primary max-lg:font-bold lg:pt-3.5">
                เรียนรู้เพิ่ม
                <Arrow type="chevron" className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1 lg:text-ink" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

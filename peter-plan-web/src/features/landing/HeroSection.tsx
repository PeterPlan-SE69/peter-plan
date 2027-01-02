import { Link } from 'react-router'
import bookmarkIcon from '../../assets/icons/search/bookmark-empty.svg'
import { PATHS } from '../../paths.ts'
import CatalogPreview from './CatalogPreview.tsx'
import { CONTAINER, PRIMARY_BUTTON } from './layout.ts'
import Icon from '../recommend/Icon.tsx'
import SearchPreview from './SearchPreview.tsx'

// static: ข้อความและภาพตัวอย่างตั้งไว้ในโค้ด ไม่ต้องใช้ API
// ส่วนบนสุดของหน้าแรก: คำโปรย ปุ่มเริ่มใช้งาน และภาพตัวอย่างหน้าเว็บ
export default function HeroSection() {
  return (
    <section className={`${CONTAINER} pt-4 lg:pt-8`}>
      <div className="rounded-3xl bg-primary-soft px-5 pt-7 pb-7 lg:flex lg:min-h-[520px] lg:items-center lg:gap-10 lg:px-10 lg:py-12 xl:min-h-[568px]">
        <div className="lg:w-[46%] lg:shrink-0">
          <h1 className="text-[30px] leading-[1.45] font-bold text-ink lg:text-[42px] xl:text-[56px]">
            เลือกวิชาที่ใช่
            <span className="block text-primary">วางแผนเทอมที่ชอบ</span>
          </h1>
          <p className="mt-3 text-subtle lg:mt-6 lg:text-lg xl:text-[22px] xl:leading-[30px]">
            รู้จักวิชา อ่านรีวิว เลือกเซค และวางแผนตารางเรียน <br className="hidden xl:inline" />
            พร้อมเอกสารที่ต้องใช้ สำหรับนักศึกษา KMUTT
          </p>
          <div className="mt-5 flex flex-col gap-3 lg:mt-11 lg:flex-row lg:gap-4">
            <Link to={PATHS.catalog} className={`${PRIMARY_BUTTON} xl:w-[220px]`}>
              เริ่มค้นหารายวิชา
            </Link>
            <Link
              to={PATHS.recommend}
              className="flex h-[50px] items-center justify-center rounded-full border border-divider bg-surface px-8 font-bold text-ink hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-safe:transition-colors lg:text-lg xl:w-[170px]"
            >
              ดูวิชาแนะนำ
            </Link>
          </div>
        </div>

        {/* ภาพตัวอย่าง: มือถือกับจอคอมใช้คนละแบบตามดีไซน์ เป็นภาพประกอบ กดไม่ได้ */}
        <div aria-hidden="true" className="relative mt-8 pb-5 select-none lg:mt-0 lg:min-w-0 lg:flex-1 lg:pb-9">
          <div className="lg:hidden">
            <SearchPreview />
          </div>
          <div className="hidden lg:block">
            <CatalogPreview />
          </div>
          <p className="absolute bottom-0 left-3 flex items-center gap-3 rounded-xl bg-white px-4 py-2 text-sm font-bold text-ink shadow-[0px_6px_16px_#0000001f] lg:right-9 lg:left-auto lg:w-[62%] lg:rounded-2xl lg:px-5 lg:py-5 lg:text-base xl:text-lg">
            <Icon src={bookmarkIcon} className="size-5 text-primary lg:size-7 lg:text-ink" />
            วิชาที่สนใจ เก็บไว้ดูทีหลังได้
          </p>
        </div>
      </div>
    </section>
  )
}

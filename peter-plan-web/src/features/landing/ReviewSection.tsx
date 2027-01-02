import { Link } from 'react-router'
import userIcon from '../../assets/icons/header/user.svg'
import { PATHS } from '../../paths.ts'
import Arrow from './Arrow.tsx'
import { CONTAINER, PRIMARY_BUTTON, SECTION_TITLE } from './layout.ts'
import { sampleReview } from './sampleReview.ts'

// ดาว 5 ดวง จำนวนดวงสีส้มปัดจากคะแนน (4.7 = 5 ดวง) ที่เหลือเป็นสีเทา
function Stars({ rating }: { rating: number }) {
  const filled = Math.round(rating)
  return (
    <span role="img" aria-label={`${rating} จาก 5 ดาว`} className="inline-block text-xl leading-none tracking-[2px] text-field-border lg:text-[26px]">
      <span className="text-primary">{'★'.repeat(filled)}</span>
      {'★'.repeat(5 - filled)}
    </span>
  )
}

// API: วิชา คะแนน และรีวิวในการ์ด (ดู sampleReview.ts) ส่วนข้อความอื่นเป็น static
// ชวนอ่านรีวิว: มือถือเรียง หัวข้อ -> การ์ด -> ปุ่ม จอคอมการ์ดอยู่ซ้าย หัวข้อกับปุ่มอยู่ขวา
export default function ReviewSection() {
  const { code, name, rating, reviewer, comment } = sampleReview

  return (
    <section aria-labelledby="review-title" className={`${CONTAINER} grid gap-5 pt-12 lg:grid-cols-2 lg:gap-x-8 lg:gap-y-11 lg:pt-7`}>
      <div className="text-center lg:self-end">
        <h2 id="review-title" className={SECTION_TITLE}>
          ค้นพบวิชาที่ใช่สำหรับคุณ
        </h2>
        <p className="mx-auto mt-1 max-w-[290px] text-subtle lg:max-w-[400px] lg:text-lg lg:text-ink">อ่านรีวิวรายวิชาจากเพื่อน แล้วเลือกวิชาที่ตรงกับความสนใจได้อย่างมั่นใจ</p>
      </div>

      <article className="rounded-3xl border border-divider bg-surface px-5 pt-4 pb-5 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:bg-white lg:px-7 lg:pt-6 lg:pb-7">
        <p className="text-sm font-bold text-primary">{code}</p>
        <h3 className="mt-2.5 text-lg font-bold text-ink lg:text-[26px]">{name}</h3>
        <div className="mt-1 lg:flex lg:items-center lg:gap-10">
          <div className="flex items-center gap-4">
            <p className="text-[40px] leading-[1.3] font-bold text-ink lg:text-[58px]">{rating.toFixed(1)}</p>
            <div className="lg:hidden">
              <Stars rating={rating} />
              <p className="mt-0.5 text-sm text-subtle">รีวิวรายวิชา</p>
            </div>
          </div>
          <div className="text-subtle lg:text-lg">
            <div className="hidden lg:block">
              <Stars rating={rating} />
              <p className="mt-1">รีวิวรายวิชา</p>
            </div>
            <p className="mt-3 flex items-start gap-2.5 rounded-2xl bg-field px-3 py-2.5 text-sm text-ink lg:mt-1 lg:items-center lg:bg-transparent lg:p-0 lg:text-lg lg:text-subtle">
              <img alt="" src={userIcon} className="size-6 lg:size-7 lg:rounded-full lg:border lg:border-ink lg:p-0.5" />
              {reviewer} : {comment}
            </p>
          </div>
        </div>
        <div className="mt-3.5 border-t border-divider pt-3 lg:mt-4 lg:pt-5">
          <h4 className="font-bold text-primary lg:text-[22px]">รู้ก่อนเลือกเรียน</h4>
          <p className="mt-1 text-sm leading-[22px] text-subtle lg:mt-2 lg:text-lg lg:leading-6">
            ดูรีวิว ความยาก และประสบการณ์ของเพื่อน <br />
            เพื่อช่วยตัดสินใจก่อนลงทะเบียน
          </p>
        </div>
      </article>

      {/* พาไปคลังวิชาเรียน แล้วค่อยเลือกวิชาที่อยากดู */}
      <div className="lg:col-start-2 lg:flex lg:justify-center">
        <Link to={PATHS.catalog} className={`${PRIMARY_BUTTON} lg:self-start`}>
          ค้นหาวิชาเรียน
          <Arrow />
        </Link>
      </div>
    </section>
  )
}

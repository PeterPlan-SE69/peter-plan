import { useState } from 'react'
import searchIcon from '../../assets/icons/search/search.png'
import PageTitle from '../../features/admin/components/PageTitle.tsx'
import ReviewActions from '../../features/admin/reviews/ReviewActions.tsx'
import ReviewFilterMenu from '../../features/admin/reviews/ReviewFilterMenu.tsx'
import ReviewTable from '../../features/admin/reviews/ReviewTable.tsx'
import { SAMPLE_REVIEWS } from '../../features/admin/reviews/sampleReviews.ts'
import type { ReportReason } from '../../types/admin.ts'

// เทียบรหัสวิชาโดยไม่สนช่องว่างและตัวพิมพ์เล็กใหญ่
const normalize = (text: string) => text.replace(/\s/g, '').toLowerCase()

// /admin/reviews : จัดการรีวิวรายวิชาที่ถูกรายงาน
export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState(SAMPLE_REVIEWS)
  const [query, setQuery] = useState('')
  const [reasons, setReasons] = useState<ReportReason[]>([])
  const [selectedIds, setSelectedIds] = useState<string[]>([])

  const visible = reviews.filter(
    (review) =>
      normalize(review.courseCode).includes(normalize(query)) &&
      (reasons.length === 0 || reasons.includes(review.reason)),
  )
  // นับเฉพาะรายการที่เลือกและยังมองเห็นอยู่ จะได้ไม่เผลอลบรายการที่ถูกกรองซ่อนไว้
  const selectedVisible = selectedIds.filter((id) => visible.some((review) => review.id === id))

  const discard = (ids: string[]) => {
    setReviews((current) => current.filter((review) => !ids.includes(review.id)))
    setSelectedIds((current) => current.filter((id) => !ids.includes(id)))
  }
  // API: แจ้ง backend ว่ารีวิวผ่านการตรวจแล้ว
  const approve = (ids: string[]) => discard(ids)
  // API: ลบรีวิวที่ backend
  const remove = (ids: string[]) => {
    if (window.confirm(`ลบ ${ids.length} รีวิวใช่ไหม`)) discard(ids)
  }

  return (
    <>
      <PageTitle>จัดการรีวิวรายวิชา</PageTitle>
      <p className="mt-6 inline-flex h-[52px] items-center rounded-full bg-black px-[21px] text-base font-bold text-white">
        ถูกรายงานจำนวน {reviews.length} รีวิว
      </p>

      <div className="mt-[19px] flex gap-2.5">
        <div className="relative min-w-0 flex-1">
          <img alt="" className="pointer-events-none absolute top-3 left-2.5 h-[26px] w-[43px] object-contain" src={searchIcon} />
          <input
            type="search"
            aria-label="ค้นหารหัสวิชา"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="ค้นหารหัสวิชา"
            className="h-[50px] w-full rounded-full border border-field-border bg-white pr-5 pl-[60px] text-base placeholder:font-semibold placeholder:text-[#c0bdbd]"
          />
        </div>
        <ReviewFilterMenu selected={reasons} onChange={setReasons} />
      </div>

      <div className="mt-[26px]">
        {selectedVisible.length > 0 && (
          <div className="mb-3.5 flex min-h-[57px] flex-wrap items-center justify-between gap-2 rounded-3xl bg-white px-3 py-2">
            <p className="text-base font-bold">เลือกแล้ว {selectedVisible.length} รายการ</p>
            <ReviewActions onApprove={() => approve(selectedVisible)} onRemove={() => remove(selectedVisible)} />
          </div>
        )}
        <ReviewTable
          reviews={visible}
          selectedIds={selectedIds}
          onSelect={setSelectedIds}
          onApprove={approve}
          onRemove={remove}
        />
      </div>
    </>
  )
}

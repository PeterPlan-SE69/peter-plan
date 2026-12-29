import type { ReportedReview } from '../../../types/admin.ts'
import { ExpandButton } from '../components/RowActions.tsx'
import { useExpandedRows } from '../components/useExpandedRows.ts'
import { formatDate } from '../formatDate.ts'
import Checkbox from './Checkbox.tsx'
import ReviewActions from './ReviewActions.tsx'

interface ReviewTableProps {
  reviews: ReportedReview[]
  selectedIds: string[]
  onSelect: (ids: string[]) => void
  onApprove: (ids: string[]) => void
  onRemove: (ids: string[]) => void
}

export default function ReviewTable({ reviews, selectedIds, onSelect, onApprove, onRemove }: ReviewTableProps) {
  const rows = useExpandedRows()
  const allSelected = reviews.length > 0 && reviews.every((review) => selectedIds.includes(review.id))

  return (
    <div className="relative overflow-x-auto rounded-xl border border-divider bg-white">
      <table className="w-full min-w-[900px] table-fixed text-center text-base">
        <thead className="bg-page text-subtle">
          <tr className="h-[34px]">
            <th scope="col" className="w-10">
              <Checkbox
                label="เลือกทั้งหมด"
                checked={allSelected}
                onChange={(checked) => onSelect(checked ? reviews.map((review) => review.id) : [])}
              />
            </th>
            <th scope="col" className="w-[120px]">วิชา</th>
            <th scope="col" className="w-[170px]">ผู้เขียน</th>
            <th scope="col" className="w-[190px]">ประเภท</th>
            <th scope="col">เนื้อหา</th>
            <th scope="col" className="w-[110px]">รายงาน</th>
            <th scope="col" className="w-[60px]">
              <span className="sr-only">รายละเอียด</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {reviews.map((review) => {
            const expanded = rows.isExpanded(review.id)
            const rowBg = expanded ? 'bg-[#fff8f1]' : ''
            return [
              <tr key={review.id} className={`h-[49px] border-t border-divider ${rowBg}`}>
                <td>
                  <Checkbox
                    label={`เลือกรีวิว ${review.courseCode} ของ ${review.authorId}`}
                    checked={selectedIds.includes(review.id)}
                    onChange={(checked) =>
                      onSelect(checked ? [...selectedIds, review.id] : selectedIds.filter((id) => id !== review.id))
                    }
                  />
                </td>
                <td className="font-semibold text-[#c2410c]">{review.courseCode}</td>
                <td>{review.authorId}</td>
                <td>{review.reason}</td>
                <td className="truncate text-black">{review.content}</td>
                <td>
                  <span className="inline-block rounded-xl bg-[#fde3df] px-2 py-0.5 text-[13px] whitespace-nowrap text-[#a31b12]">
                    {review.reportCount} รายงาน
                  </span>
                </td>
                <td>
                  <ExpandButton inverted expanded={expanded} onClick={() => rows.toggle(review.id)} />
                </td>
              </tr>,
              expanded && (
                <tr key={`${review.id}-detail`} className={rowBg}>
                  <td colSpan={7} className="px-[30px] pt-1.5 pb-5 text-left">
                    <div className="rounded-xl border border-[#ff6b1a] bg-white px-3 py-2">
                      <p>เนื้อหารีวิวเต็ม · {formatDate(review.writtenAt)}</p>
                      <p className="whitespace-pre-wrap">{review.content}</p>
                      <div className="mt-2 border-t border-divider pt-3.5">
                        <ReviewActions onApprove={() => onApprove([review.id])} onRemove={() => onRemove([review.id])} />
                      </div>
                    </div>
                  </td>
                </tr>
              ),
            ]
          })}
        </tbody>
      </table>
      {reviews.length === 0 && <p className="py-6 text-center text-subtle">ไม่พบรีวิว</p>}
    </div>
  )
}

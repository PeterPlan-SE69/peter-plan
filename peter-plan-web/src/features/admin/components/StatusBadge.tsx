import type { PublishStatus } from '../../../types/admin.ts'

export default function StatusBadge({ status }: { status: PublishStatus }) {
  return (
    <span
      className={`inline-block min-w-[60px] rounded-xl px-2.5 py-0.5 text-sm whitespace-nowrap text-black ${
        status === 'sent' ? 'bg-[#b0deff]' : 'bg-primary-soft'
      }`}
    >
      {status === 'sent' ? 'ส่งแล้ว' : 'รอส่ง'}
    </span>
  )
}

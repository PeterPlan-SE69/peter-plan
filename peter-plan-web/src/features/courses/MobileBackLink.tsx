import { Link } from 'react-router'

// มือถือเท่านั้น: ปุ่มย้อนกลับ ลูกศรอยู่ในวงกลม ใช้ทั้งหน้ารายละเอียดวิชาและวิชาที่บันทึกไว้
export default function MobileBackLink({ to }: { to: string }) {
  return (
    <Link to={to} className="inline-flex min-h-8 items-center gap-2 rounded text-sm text-primary lg:hidden">
      <span className="flex size-[27px] shrink-0 items-center justify-center rounded-full border border-primary bg-field">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-none stroke-current stroke-2">
          <path d="M15 3 L8 12 L15 21" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      กลับหน้าคลังวิชาเรียน
    </Link>
  )
}

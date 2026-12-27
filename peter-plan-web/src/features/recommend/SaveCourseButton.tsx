import bookmarkIcon from '../../assets/icons/profile/bookmark.svg'
import Icon from './Icon.tsx'

interface SaveCourseButtonProps {
  code: string
  saved: boolean
  onToggleSaved: (code: string) => void
  className?: string
}

// ปุ่มบันทึกเดียวกันสำหรับการ์ดแนะนำและวิชาใกล้เคียง
export default function SaveCourseButton({ code, saved, onToggleSaved, className = '' }: SaveCourseButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={saved}
      onClick={() => onToggleSaved(code)}
      className={`flex min-h-11 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary text-sm font-bold text-white motion-safe:transition-colors hover:bg-[#b63a08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:rounded-[10px] ${className}`}
    >
      <Icon src={bookmarkIcon} className="size-5" />
      {saved ? 'บันทึกแล้ว' : 'บันทึกวิชานี้'}
    </button>
  )
}

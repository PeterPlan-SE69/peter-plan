import bookmarkFilledIcon from '../../assets/icons/courses/bookmark-filled.svg'
import bookmarkIcon from '../../assets/icons/search/bookmark-empty.svg'

// ข้อมูลที่ปุ่มรับเข้ามา (ใช้เฉพาะไฟล์นี้)
interface BookmarkButtonProps {
  code: string
  saved: boolean
  onToggleSaved: (code: string) => void
}

// ปุ่มบันทึกวิชาแบบมีแต่ไอคอน: ยังไม่บันทึก = เส้นขอบ, บันทึกแล้ว = สีส้มทึบ
export default function BookmarkButton({ code, saved, onToggleSaved }: BookmarkButtonProps) {
  return (
    <button
      type="button"
      aria-label={`บันทึกวิชา ${code}`}
      aria-pressed={saved}
      title={saved ? 'เอาออกจากวิชาที่บันทึกไว้' : 'บันทึกวิชานี้'}
      onClick={() => onToggleSaved(code)}
      // z-10: อยู่เหนือลิงก์ที่คลุมทั้งแถว กดปุ่มนี้แล้วจึงไม่เปิดหน้ารายละเอียด
      className="relative z-10 flex size-10 cursor-pointer items-center justify-center rounded-full hover:bg-primary-soft focus-visible:outline-2 focus-visible:outline-primary motion-safe:transition motion-safe:active:scale-85"
    >
      <img alt="" src={saved ? bookmarkFilledIcon : bookmarkIcon} className="size-6" />
    </button>
  )
}

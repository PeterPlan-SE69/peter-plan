import { Link } from 'react-router'
import phoneIcon from '../../assets/icons/documents/phone.svg'
import pinIcon from '../../assets/icons/documents/pin.svg'
import { PATHS } from '../../paths.ts'

// แท็บ "สำหรับนศ.นอกภาค": ที่อยู่และเบอร์ติดต่อของภาควิชาที่เปิดสอน
// API: สถานที่และเบอร์โทรเป็นค่าสมมติ เปลี่ยนเป็นข้อมูลของภาควิชาที่เปิดสอนวิชานี้
export default function ContactTab() {
  return (
    <>
      <h2 className="text-xl font-bold text-ink lg:text-2xl">
        <span className="lg:hidden">สำหรับนักศึกษานอกภาคที่สนใจเรียน กรุณาติดต่อ</span>
        <span className="hidden lg:inline">สำหรับ นศ. นอกภาคที่สนใจเรียนกรุณาติดต่อ</span>
      </h2>
      <p className="mt-5 flex items-center gap-3 text-ink">
        <img alt="" src={pinIcon} className="size-6 shrink-0" />
        อาคาร xxx ชั้น xxx ห้อง xxx
      </p>
      <p className="mt-3 flex items-center gap-3 text-ink">
        <img alt="" src={phoneIcon} className="mx-0.5 size-5 shrink-0" />
        06x-xxx-xxxx
      </p>
      {/* พาไปหน้าเอกสารคำร้อง ซึ่งมีรายชื่อผู้ติดต่อของทุกภาควิชา */}
      <Link to={PATHS.documents} className="group mt-6 inline-flex min-h-8 items-center gap-2 font-bold text-primary">
        <span className="underline underline-offset-4">ดูรายละเอียดการติดต่อ</span>
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-none stroke-current stroke-2 motion-safe:transition-transform group-hover:translate-x-1">
          <path d="M8 3 L16 12 L8 21" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>
    </>
  )
}

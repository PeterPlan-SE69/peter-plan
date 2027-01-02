import { useEffect, useRef } from 'react'
import { NavLink } from 'react-router'
import avatarCircle from '../../assets/icons/profile/avatar-circle.svg'
import avatarUser from '../../assets/icons/profile/avatar-user.svg'
import logoutIcon from '../../assets/icons/navigation/logout.svg'
import closeIcon from '../../assets/icons/header/menu-active.svg'
import { PROFILE_MENU_ITEMS } from '../../features/profile/menuItems.ts'
import { PATHS } from '../../paths.ts'
import type { Student } from '../../types/user.ts'
import { NAV_ITEMS } from '../navItems.ts'
import MobileMenuItem from './MobileMenuItem.tsx'

// ข้อมูลที่เมนูมือถือรับเข้ามา (ใช้เฉพาะไฟล์นี้)
interface MobileMenuProps {
  // เมนูเปิดอยู่ไหม
  open: boolean
  onClose: () => void
  // null = ยังไม่ได้เข้าสู่ระบบ
  student: Student | null
  onLogout: () => void
}

const dividerClass = 'mr-[25px] ml-6 h-px shrink-0 bg-[#dee0e3]'
const headingClass = 'px-[27px] text-sm leading-[22px] text-subtle'

// เมนูแฮมเบอร์เกอร์บนมือถือ เลื่อนออกมาจากด้านขวา
export default function MobileMenu({ open, onClose, student, onLogout }: MobileMenuProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  // เปิดเมนูแล้วย้ายโฟกัสไปที่ปุ่มปิด สำหรับคนใช้คีย์บอร์ด
  useEffect(() => {
    // preventScroll: ไม่ให้เบราว์เซอร์กระโดดไปหาปุ่มทันที จนไม่เห็นเมนูเลื่อนเข้ามา
    if (open) closeButtonRef.current?.focus({ preventScroll: true })
  }, [open])

  return (
    // เมนูอยู่บนหน้าตลอดแต่ซ่อนไว้ จึงเลื่อนได้ทั้งตอนเปิดและปิด (ตอนปิดรอให้เลื่อนออกจนสุดแล้วค่อยซ่อน)
    <div
      role="dialog"
      aria-modal="true"
      aria-label="เมนู"
      className={`fixed inset-0 z-20 overflow-hidden lg:hidden ${open ? 'visible' : 'pointer-events-none invisible transition-[visibility] duration-300 motion-reduce:transition-none'}`}
    >
      {/* พื้นที่ว่างด้านซ้าย แตะแล้วปิดเมนู */}
      <div className="absolute inset-0" onClick={onClose} />
      {/* ตัวเมนู เลื่อนเข้าออกจากด้านขวา */}
      <div
        className={`absolute inset-y-0 right-0 flex w-[332px] max-w-[85vw] flex-col overflow-y-auto bg-[#fafafa] pb-6 shadow-[0px_4px_10px_0px_#0000001a] transition-transform duration-300 ease-out motion-reduce:transition-none ${open ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <button ref={closeButtonRef} type="button" aria-label="ปิดเมนู" onClick={onClose} className="mt-5 ml-[17px] size-6 shrink-0 cursor-pointer">
          <img alt="" className="size-6" src={closeIcon} />
        </button>

        {/* รูปโปรไฟล์ ด้านขวาเป็นชื่อและรหัสนักศึกษา ถ้ายังไม่เข้าสู่ระบบเป็นปุ่มเข้าสู่ระบบ */}
        <div className={`mt-4 flex shrink-0 gap-[18px] px-[27px] ${student ? '' : 'items-center'}`}>
          <div className="relative size-[49px] shrink-0">
            <img alt="" className="absolute inset-0 size-[49px]" src={avatarCircle} />
            <img alt="" className="absolute top-[7px] left-[7px] size-[35px]" src={avatarUser} />
          </div>
          {student ? (
            <div className="min-w-0 pt-px">
              <p className="text-base leading-[26px] font-medium">{student.name}</p>
              <p className="mt-px text-sm leading-[22px] text-subtle">{student.studentId}</p>
            </div>
          ) : (
            <NavLink
              to={PATHS.login}
              onClick={onClose}
              className="flex h-10 w-40 min-w-0 items-center justify-center rounded-full bg-primary text-base whitespace-nowrap text-surface"
            >
              เข้าสู่ระบบ
            </NavLink>
          )}
        </div>

        <div className={`${dividerClass} mt-[17px]`} />
        <p className={`${headingClass} mt-[15px] mb-2`}>เมนูหลัก</p>
        {NAV_ITEMS.map((item) => (
          <MobileMenuItem
            key={item.path}
            icon={item.icon}
            label={item.mobileLabel ?? item.label}
            to={item.path}
            onClick={onClose}
          />
        ))}

        {/* รายการของฉันและปุ่มออกจากระบบ มีเฉพาะตอนเข้าสู่ระบบแล้ว */}
        {student && (
          <>
            <div className={`${dividerClass} mt-5`} />
            <p className={`${headingClass} mt-[19px] mb-2`}>รายการของฉัน</p>
            {PROFILE_MENU_ITEMS.map((item) => (
              // เมนูที่ยังไม่มีหน้าให้ไป (ไม่มี path) กดแล้วแค่ปิดเมนู
              <MobileMenuItem key={item.label} icon={item.icon} label={item.label} to={item.path} onClick={onClose} />
            ))}

            <div className={`${dividerClass} mt-[61px] mb-1.5`} />
            <MobileMenuItem icon={logoutIcon} label="ออกจากระบบ" danger onClick={onLogout} />
          </>
        )}
      </div>
    </div>
  )
}

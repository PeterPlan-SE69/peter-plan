import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import userIcon from '../../../assets/icons/admin/user.svg'
import closeIcon from '../../../assets/icons/header/menu-active.svg'
import menuIcon from '../../../assets/icons/header/menu.svg'
import logoutIcon from '../../../assets/icons/navigation/logout.svg'
import Logo from '../../../components/Logo.tsx'
import MobileMenuItem from '../../../components/mobileMenu/MobileMenuItem.tsx'
import { ADMIN_NAV_ITEMS } from './adminNavItems.ts'

const dividerClass = 'mr-[25px] ml-6 h-px shrink-0 bg-field-border/50'

// แถบบนและเมนูแฮมเบอร์เกอร์ของผู้ดูแล สำหรับจอแคบ โครงเหมือนเมนูมือถือของหน้าเว็บหลัก สีเดียวกับ sidebar ผู้ดูแล
export default function AdminMobileNav() {
  const [open, setOpen] = useState(false)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const { pathname } = useLocation()
  const navigate = useNavigate()

  const goTo = (path: string) => {
    navigate(path)
    setOpen(false)
  }

  // ตอนเมนูเปิด: ย้ายโฟกัสไปปุ่มปิด, ล็อกหน้าหลังไม่ให้เลื่อน, ปิดด้วย Esc หรือเมื่อขยายเป็นจอคอม
  useEffect(() => {
    if (!open) return
    closeButtonRef.current?.focus({ preventScroll: true })
    const desktop = window.matchMedia('(min-width: 1024px)')
    const close = () => setOpen(false)
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    desktop.addEventListener('change', close)
    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      desktop.removeEventListener('change', close)
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <div className="contents lg:hidden">
      <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between bg-heading px-7 lg:hidden">
        <Logo />
        <button type="button" aria-label="เปิดเมนู" aria-expanded={open} onClick={() => setOpen(true)} className="size-6 cursor-pointer">
          <img alt="" className="size-6 brightness-0 invert" src={menuIcon} />
        </button>
      </header>

      {/* เมนูอยู่บนหน้าตลอดแต่ซ่อนไว้ จึงเลื่อนได้ทั้งตอนเปิดและปิด */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="เมนูผู้ดูแลระบบ"
        className={`fixed inset-0 z-20 overflow-hidden lg:hidden ${open ? 'visible' : 'pointer-events-none invisible transition-[visibility] duration-300 motion-reduce:transition-none'}`}
      >
        {/* พื้นที่ว่างด้านซ้าย แตะแล้วปิดเมนู */}
        <div className="absolute inset-0" onClick={() => setOpen(false)} />
        <div
          className={`absolute inset-y-0 right-0 flex w-[332px] max-w-[85vw] flex-col overflow-y-auto bg-heading pb-6 shadow-[0px_4px_10px_0px_#0000001a] transition-transform duration-300 ease-out motion-reduce:transition-none ${open ? 'translate-x-0' : 'translate-x-full'}`}
        >
          <button ref={closeButtonRef} type="button" aria-label="ปิดเมนู" onClick={() => setOpen(false)} className="mt-5 ml-[17px] size-6 shrink-0 cursor-pointer">
            <img alt="" className="size-6" src={closeIcon} />
          </button>

          <div className="mt-4 flex shrink-0 items-center gap-[18px] px-[27px]">
            <span className="flex size-[49px] items-center justify-center rounded-full bg-primary-soft">
              <img alt="" className="size-6" src={userIcon} />
            </span>
            <p className="text-base font-medium text-[#ff6b1a]">Admin</p>
          </div>

          <div className={`${dividerClass} mt-[17px]`} />
          <p className="mt-[15px] mb-2 px-[27px] text-sm leading-[22px] text-white/60">เมนูหลัก</p>
          {ADMIN_NAV_ITEMS.map((item) => (
            <MobileMenuItem
              key={item.path}
              icon={item.icon}
              iconClass={item.iconClass}
              label={item.label}
              current={item.path === pathname}
              dark
              onClick={() => goTo(item.path)}
            />
          ))}

          <div className={`${dividerClass} mt-auto mb-1.5`} />
          {/* API (SSO): เหมือนปุ่ม Sign out บนจอคอม */}
          <MobileMenuItem icon={logoutIcon} label="ออกจากระบบ" iconClass="size-6 brightness-0 invert" dark danger onClick={() => goTo('/')} />
        </div>
      </div>
    </div>
  )
}

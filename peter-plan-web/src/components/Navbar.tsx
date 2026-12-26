import { useEffect, useRef, useState } from 'react'
import menuIcon from '../assets/icons/header/menu.svg'
import NotificationBell from '../features/notifications/NotificationBell.tsx'
import ProfileMenu from '../features/profile/ProfileMenu.tsx'
import type { MenuNavigationProps } from '../types/navigation.ts'
import type { Announcement } from '../types/notification.ts'
import type { Student } from '../types/user.ts'
import Logo from './Logo.tsx'
import MobileMenu from './mobileMenu/MobileMenu.tsx'
import NavButton from './NavButton.tsx'
import { NAV_ITEMS } from './navItems.ts'

// ข้อมูลที่ Navbar รับมาจาก App.tsx (ใช้เฉพาะไฟล์นี้)
interface NavbarProps extends MenuNavigationProps {
  announcements: Announcement[]
  // null = ยังไม่ได้เข้าสู่ระบบ
  student: Student | null
  onLogout: () => void
}

// กล่องที่เปิดได้บนแถบเมนู (ใช้เฉพาะไฟล์นี้)
type MenuName = 'notifications' | 'profile' | 'mobile'

// แถบเมนูด้านบน จอกว้าง (1024px ขึ้นไป) แสดงเมนูเรียงกัน จอแคบกว่านั้นแสดงปุ่มแฮมเบอร์เกอร์
export default function Navbar({ activePage, onNavigate, announcements, student, onLogout }: NavbarProps) {
  // จำว่ากล่องไหนเปิดอยู่ เก็บค่าเดียว จึงเปิดได้ทีละกล่อง
  const [openMenu, setOpenMenu] = useState<MenuName | null>(null)
  // ใช้อ้างถึงพื้นที่ของกระดิ่งกับโปรไฟล์ เพื่อดูว่าคลิกข้างในหรือข้างนอก
  const actionsRef = useRef<HTMLDivElement>(null)

  // กดปุ่มเดิมซ้ำคือปิด กดปุ่มอื่นคือเปลี่ยนไปเปิดกล่องนั้น
  const toggleMenu = (menu: MenuName) => setOpenMenu((current) => (current === menu ? null : menu))
  const closeMenu = () => setOpenMenu(null)
  const handleLogout = () => {
    closeMenu()
    onLogout()
  }

  // ตอนมีกล่องเปิดอยู่ ให้คอยฟังการคลิกข้างนอกและปุ่ม Esc เพื่อปิดกล่อง
  useEffect(() => {
    if (!openMenu) return
    const handlePointerDown = (event: PointerEvent) => {
      if (!actionsRef.current?.contains(event.target as Node)) setOpenMenu(null)
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenMenu(null)
    }
    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    // เลิกฟังเมื่อกล่องปิด จะได้ไม่มีตัวฟังค้างอยู่
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [openMenu])

  // ตอนเมนูมือถือเปิด: ล็อกไม่ให้หน้าหลังเลื่อน และปิดเมนูถ้าขยายจอเป็นขนาดคอม
  useEffect(() => {
    if (openMenu !== 'mobile') return
    const desktop = window.matchMedia('(min-width: 1024px)')
    const close = () => setOpenMenu(null)
    desktop.addEventListener('change', close)
    document.body.style.overflow = 'hidden'
    return () => {
      desktop.removeEventListener('change', close)
      document.body.style.overflow = ''
    }
  }, [openMenu])

  return (
    <header className="border-b border-[#c9c9c9] bg-white lg:border-line">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-7 lg:justify-start lg:px-6 xl:pr-[105px] xl:pl-[108px]">
        <div className="shrink-0 lg:w-[142px]">
          <Logo />
        </div>
        {/* เมนูกลาง: สร้างปุ่มตามรายชื่อใน NAV_ITEMS */}
        <nav className="hidden min-w-0 flex-1 overflow-x-auto lg:block xl:mr-[15px] xl:ml-[78px]">
          <ul className="flex">
            {NAV_ITEMS.map((item, index) => (
              <li key={item.id} className={`flex justify-center py-3 ${index === 0 ? 'flex-7' : 'flex-10'}`}>
                <NavButton
                  label={item.label}
                  active={item.id === activePage}
                  onClick={() => onNavigate(item.id)}
                />
              </li>
            ))}
          </ul>
        </nav>
        {/* ด้านขวา: เข้าสู่ระบบแล้วเป็นกระดิ่งและโปรไฟล์ ยังไม่เข้าเป็นปุ่มเข้าสู่ระบบ */}
        <div ref={actionsRef} className="relative flex h-11 shrink-0 items-center gap-3 lg:gap-[45px]">
          {student ? (
            <>
              <NotificationBell
                announcements={announcements}
                open={openMenu === 'notifications'}
                onToggle={() => toggleMenu('notifications')}
              />
              <div className="hidden lg:block">
                <ProfileMenu
                  student={student}
                  open={openMenu === 'profile'}
                  onToggle={() => toggleMenu('profile')}
                  onLogout={handleLogout}
                />
              </div>
            </>
          ) : (
            // ปกติเป็นปุ่มสีเทา อยู่หน้าเข้าสู่ระบบแล้วเปลี่ยนเป็นสีส้มตัวหนา
            // มือถือไม่มีปุ่มนี้ เข้าสู่ระบบได้จากเมนูแฮมเบอร์เกอร์
            <button
              type="button"
              aria-current={activePage === 'login' ? 'page' : undefined}
              onClick={() => onNavigate('login')}
              className={`hidden h-10 w-[118px] cursor-pointer rounded-full text-base whitespace-nowrap text-surface shadow-[0px_4px_16.2px_0px_#00000026] transition-colors duration-300 lg:block ${
                activePage === 'login' ? 'bg-primary font-bold' : 'bg-muted'
              }`}
            >
              เข้าสู่ระบบ
            </button>
          )}
          <button
            type="button"
            aria-label="เปิดเมนู"
            aria-expanded={openMenu === 'mobile'}
            onClick={() => toggleMenu('mobile')}
            className="size-6 cursor-pointer lg:hidden"
          >
            <img alt="" className="size-6" src={menuIcon} />
          </button>
          <MobileMenu
            open={openMenu === 'mobile'}
            activePage={activePage}
            onNavigate={onNavigate}
            onClose={closeMenu}
            student={student}
            onLogout={handleLogout}
          />
        </div>
      </div>
    </header>
  )
}

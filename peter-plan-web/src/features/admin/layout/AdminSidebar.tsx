import { Link, NavLink } from 'react-router'
import signOutIcon from '../../../assets/icons/navigation/logout.svg'
import userIcon from '../../../assets/icons/admin/user.svg'
import { ADMIN_NAV_ITEMS } from './adminNavItems.ts'

// แถบเมนูผู้ดูแลด้านซ้าย แสดงเฉพาะจอกว้าง (1024px ขึ้นไป) จอแคบใช้ AdminMobileNav
export default function AdminSidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-[260px] shrink-0 flex-col overflow-y-auto bg-heading px-[11px] pt-[46px] pb-[22px] lg:flex xl:w-[316px]">
      <div className="flex items-center gap-[23px] border-b border-field-border/50 px-3.5 pb-[33px]">
        <span className="flex size-11 items-center justify-center rounded-full bg-primary-soft">
          <img alt="" className="size-6" src={userIcon} />
        </span>
        <span className="text-base font-medium text-[#ff6b1a]">Admin</span>
      </div>

      <nav aria-label="เมนูผู้ดูแลระบบ" className="mt-11">
        <ul className="flex flex-col gap-2">
          {ADMIN_NAV_ITEMS.map((item) => (
            <li key={item.path}>
              {/* NavLink ใส่ aria-current ให้เองเมื่อ URL ตรง */}
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex h-[52px] items-center gap-4 rounded-lg px-[22px] text-base font-medium whitespace-nowrap transition-colors ${isActive ? 'bg-primary text-white' : 'text-white hover:bg-white/10'}`
                }
              >
                <span className="flex w-8 justify-center">
                  <img alt="" className={item.iconClass} src={item.icon} />
                </span>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* API (SSO): ตอนนี้แค่กลับไปหน้าเว็บหลัก ต้องแจ้ง backend ให้ออกจากระบบจริงด้วย */}
      <Link
        to="/"
        className="mt-auto flex h-[52px] shrink-0 items-center justify-center gap-2 rounded-lg text-base bg-[#b92b2d] font-medium text-white transition-opacity hover:opacity-90"
      >
        <img alt="" className="size-6 brightness-0 invert" src={signOutIcon} />
        ออกจากระบบ
      </Link>
    </aside>
  )
}

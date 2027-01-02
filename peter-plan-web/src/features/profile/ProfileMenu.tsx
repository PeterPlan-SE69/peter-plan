import { Link } from 'react-router'
import DropdownCard from '../../components/DropdownCard.tsx'
import userActiveIcon from '../../assets/icons/header/user-active.svg'
import userIcon from '../../assets/icons/header/user.svg'
import type { HeaderDropdownProps } from '../../types/dropdown.ts'
import type { Student } from '../../types/user.ts'
import { PROFILE_MENU_ITEMS } from './menuItems.ts'

// ข้อมูลที่เมนูโปรไฟล์รับเข้ามา (ใช้เฉพาะไฟล์นี้)
interface ProfileMenuProps extends HeaderDropdownProps {
  student: Student
  onLogout: () => void
}

// สไตล์ที่ปุ่มในเมนูใช้ร่วมกัน
const itemClass = 'flex h-12 w-full cursor-pointer items-center gap-3 px-4 text-left text-sm hover:bg-primary-soft'

// ปุ่มรูปคน กดแล้วเปิดเมนูโปรไฟล์
export default function ProfileMenu({ student, open, onToggle, onLogout }: ProfileMenuProps) {
  return (
    <div className="size-11">
      <button
        type="button"
        aria-label="เมนูผู้ใช้"
        aria-expanded={open}
        onClick={onToggle}
        className={`flex size-11 cursor-pointer items-center justify-center rounded-full transition-colors duration-300 ${open ? 'bg-primary' : 'bg-primary-soft'}`}
      >
        <img alt="" className="size-6" src={open ? userActiveIcon : userIcon} />
      </button>
      {open && (
        <DropdownCard widthClass="w-[240px]" arrowClass="right-4">
          {/* ชื่อและรหัสนักศึกษา */}
          <div className="px-4 py-3">
            <p className="text-base font-bold">{student.name}</p>
            <p className="text-sm">รหัสนักศึกษา: {student.studentId}</p>
          </div>
          {/* สร้างปุ่มตามรายการใน PROFILE_MENU_ITEMS */}
          <ul className="border-t border-line py-2">
            {PROFILE_MENU_ITEMS.map((item) => (
              <li key={item.label}>
                {/* มีหน้าให้ไปเป็นลิงก์ และปิดเมนูหลังกด ยังไม่มีหน้าเป็นปุ่มเฉย ๆ */}
                {item.path ? (
                  <Link to={item.path} onClick={onToggle} className={itemClass}>
                    <img alt="" className="size-5" src={item.icon} />
                    {item.label}
                  </Link>
                ) : (
                  <button type="button" className={itemClass}>
                    <img alt="" className="size-5" src={item.icon} />
                    {item.label}
                  </button>
                )}
              </li>
            ))}
          </ul>
          <button type="button" onClick={onLogout} className={`${itemClass} border-t border-line font-bold text-danger`}>ออกจากระบบ</button>
        </DropdownCard>
      )}
    </div>
  )
}

import { NavLink } from 'react-router'

// ข้อมูลที่ปุ่มเมนูรับเข้ามา: ข้อความ และ URL ของหน้าที่จะไป (ใช้เฉพาะไฟล์นี้)
interface NavButtonProps {
  label: string
  to: string
}

// ปุ่มเมนู 1 ปุ่ม ถ้าเปิดหน้านี้อยู่จะเป็นพื้นสีส้มตัวหนา ถ้าไม่ใช่จะเป็นตัวหนังสือสีเทาไม่หนา
// NavLink เช็กจาก URL ให้เองว่าเปิดหน้านี้อยู่ไหม แล้วบอกมาทาง isActive
export default function NavButton({ label, to }: NavButtonProps) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex h-10 min-w-[118px] items-center justify-center whitespace-nowrap rounded-full px-4 text-base transition-colors duration-300 ${
          isActive ? 'bg-primary font-bold text-white shadow-[0px_4px_16.2px_0px_#00000026]' : 'text-muted hover:text-primary'
        }`
      }
    >
      {label}
    </NavLink>
  )
}

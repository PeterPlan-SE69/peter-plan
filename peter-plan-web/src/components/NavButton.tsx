// ข้อมูลที่ปุ่มเมนูรับเข้ามา: ข้อความ, ถูกเลือกอยู่ไหม, และจะทำอะไรเมื่อกด (ใช้เฉพาะไฟล์นี้)
interface NavButtonProps {
  label: string
  active: boolean
  onClick: () => void
}

// ปุ่มเมนู 1 ปุ่ม ถ้าถูกเลือกจะเป็นพื้นสีส้มตัวหนา ถ้าไม่ถูกเลือกจะเป็นตัวหนังสือสีเทาไม่หนา
export default function NavButton({ label, active, onClick }: NavButtonProps) {
  return (
    <button
      type="button"
      aria-current={active ? 'page' : undefined}
      onClick={onClick}
      className={`h-10 min-w-[118px] cursor-pointer whitespace-nowrap rounded-full px-4 text-base transition-colors duration-300 ${
        active ? 'bg-primary font-bold text-white shadow-[0px_4px_16.2px_0px_#00000026]' : 'text-muted hover:text-primary'
      }`}
    >
      {label}
    </button>
  )
}

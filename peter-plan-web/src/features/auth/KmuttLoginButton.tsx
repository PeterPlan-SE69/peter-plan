import kmuttLogo from '../../assets/login/kmutt-logo.png'

// ข้อมูลที่ปุ่มรับเข้ามา (ใช้เฉพาะไฟล์นี้)
interface KmuttLoginButtonProps {
  onClick: () => void
}

// ปุ่มเข้าสู่ระบบด้วยบัญชี KMUTT
// API (SSO): กดแล้วต้องพาไปหน้า SSO ของมหาวิทยาลัย โค้ดส่วนนี้อยู่ที่ฟังก์ชัน login ใน App.tsx
// เว็บเราไม่มีช่องกรอกรหัสผ่าน ผู้ใช้กรอกที่หน้าของมหาวิทยาลัยเท่านั้น
export default function KmuttLoginButton({ onClick }: KmuttLoginButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="relative flex h-[50px] w-full max-w-[366px] cursor-pointer items-center justify-center rounded-full border border-field-border bg-surface px-14 text-lg whitespace-nowrap max-[374px]:pr-3 max-[374px]:pl-15 max-[374px]:text-base text-ink transition-colors hover:bg-field lg:text-xl"
    >
      {/* โลโก้ชิดซ้ายแบบลอย เพื่อให้ข้อความอยู่กลางปุ่มจริงๆ (จอเล็กมากจะขยับข้อความหลบโลโก้) */}
      <img alt="" className="absolute left-4 h-[46px] w-[41px]" src={kmuttLogo} />
      เข้าสู่ระบบด้วย KMUTT
    </button>
  )
}

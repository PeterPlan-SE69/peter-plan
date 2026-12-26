import LoginCard from '../features/auth/LoginCard.tsx'

// ข้อมูลที่หน้าเข้าสู่ระบบรับเข้ามา (ใช้เฉพาะไฟล์นี้)
interface LoginPageProps {
  onLogin: () => void
}

// หน้าเข้าสู่ระบบ: พื้นหลังไล่สีส้มเต็มหน้า และการ์ดอยู่ตรงกลาง
export default function LoginPage({ onLogin }: LoginPageProps) {
  return (
    // สีไล่ระดับใช้รหัสตาม Figma ส่วนองศาของมือถือกับจอคอมไม่เท่ากัน
    <div className="flex flex-1 items-center justify-center bg-linear-[165deg,#fec459_0%,#fe9c3c_35%,#ff6b1a_97%] px-5 py-10 lg:bg-linear-[138deg,#fec459_0%,#fe9c3c_35%,#ff6b1a_97%]">
      <LoginCard onLogin={onLogin} />
    </div>
  )
}

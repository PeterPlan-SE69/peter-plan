import mascot from '../../assets/login/mascot.svg'
import { BRAND_PARTS } from '../../components/brand.ts'
import KmuttLoginButton from './KmuttLoginButton.tsx'

// ข้อมูลที่การ์ดเข้าสู่ระบบรับเข้ามา (ใช้เฉพาะไฟล์นี้)
interface LoginCardProps {
  onLogin: () => void
}

// การ์ดเข้าสู่ระบบ
// จอคอม: แบ่งครึ่งเท่ากัน ซ้ายเป็นปุ่มเข้าสู่ระบบ ขวาเป็นมาสคอต
// มือถือ: เรียงลงมาคอลัมน์เดียว มาสคอตอยู่บน ปุ่มอยู่ล่าง
export default function LoginCard({ onLogin }: LoginCardProps) {
  return (
    <div className="flex min-h-[456px] w-full max-w-[400px] flex-col justify-center gap-12 overflow-hidden rounded-3xl border border-surface/60 bg-surface/20 px-5 py-10 shadow-[0px_4px_10px_0px_#00000040] lg:h-[586px] lg:max-h-[calc(100dvh-145px)] lg:min-h-[400px] lg:max-w-[925px] lg:flex-row lg:gap-0 lg:p-0">
      {/* ส่วนเข้าสู่ระบบ */}
      <section className="flex flex-col items-center justify-center lg:w-1/2 lg:bg-surface/50 lg:px-12">
        {/* มือถือไม่โชว์หัวข้อตามดีไซน์ แต่โปรแกรมอ่านหน้าจอยังอ่านได้ */}
        <h1 className="sr-only text-4xl font-bold text-ink lg:not-sr-only lg:mb-12">เข้าสู่ระบบ</h1>
        <KmuttLoginButton onClick={onLogin} />
        <p className="mt-4 text-sm text-surface lg:mt-6 lg:text-ink">สำหรับนักศึกษา มจธ. เท่านั้น</p>
      </section>
      {/* มาสคอตและชื่อเว็บ บนมือถือย้ายขึ้นไปอยู่ด้านบน (order-first) */}
      <section className="order-first flex flex-col items-center justify-center lg:order-none lg:w-1/2">
        <img alt="" className="w-32 lg:w-[225px]" src={mascot} />
        <p className="mt-3 text-4xl font-bold text-surface lg:mt-6 lg:text-6xl">
          {BRAND_PARTS[0]}
          <span className="text-primary">{BRAND_PARTS[1]}</span>
        </p>
      </section>
    </div>
  )
}

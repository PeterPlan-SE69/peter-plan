import type { PageNavigationProps } from '../../types/navigation.ts'
import FooterColumn from './FooterColumn.tsx'
import { FOOTER_BRAND, FOOTER_COLUMNS } from './footerContent.ts'
import ResponsiveText from './ResponsiveText.tsx'

// คอลัมน์ตาม Figma: มือถือ 2 คอลัมน์, จอคอม 3 คอลัมน์
const gridClass = 'grid grid-cols-[184fr_166fr] lg:grid-cols-[570fr_347fr_347fr]'

// กรอบของข้อความ กว้างไม่เกิน 1440px และอยู่กลางจอ
const containerClass = 'mx-auto w-full max-w-[1440px] px-5 lg:px-6 xl:px-[88px]'

// ส่วนท้ายของเว็บ
export default function Footer({ onNavigate }: PageNavigationProps) {
  const { name, description, tagline, slogan, mobileTagline, mobileSlogan } = FOOTER_BRAND

  return (
    <footer className="bg-[#fafafa] text-subtle lg:bg-white">
      {/* แถวบน: ชื่อเว็บ และคอลัมน์ลิงก์ (เส้นคั่นอยู่กรอบนอก จึงยาวเต็มจอ) */}
      <div className="border-t border-[#e0e4e9] lg:border-divider">
        <div className={`${containerClass} ${gridClass} content-start pt-[27px] lg:min-h-[218px] lg:pt-[31px]`}>
          <div className="col-span-2 lg:col-span-1">
            <p className="text-xl leading-6 font-bold text-primary lg:text-[28px] lg:leading-[42px]">{name}</p>
            <p className="mt-3 text-sm leading-[20.5px] whitespace-pre-line lg:mt-3.5 lg:text-base lg:leading-6">
              <ResponsiveText desktop={tagline} mobile={mobileTagline} />
            </p>
          </div>
          {FOOTER_COLUMNS.map((column) => (
            <FooterColumn key={column.title} column={column} onNavigate={onNavigate} />
          ))}
        </div>
      </div>

      {/* แถวล่าง: ข้อความปิดท้าย มือถือเส้นคั่นเว้นขอบ, จอคอมเส้นยาวเต็มจอ */}
      <div className="mt-[15px] lg:mt-0 lg:border-t lg:border-divider">
        <div className={containerClass}>
          <div className={`${gridClass} border-t border-[#e0e4e9] pt-3 pb-9 text-sm leading-[21px] lg:border-t-0 lg:pt-[18px] lg:pb-6 lg:text-xs lg:leading-[18px]`}>
            <p className="col-span-2">
              {name} <span className="lg:px-1">/</span> {description}
            </p>
            <p className="col-span-2 lg:col-span-1">
              <ResponsiveText desktop={slogan} mobile={mobileSlogan} />
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

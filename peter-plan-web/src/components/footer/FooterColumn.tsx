import { Fragment } from 'react'
import { Link } from 'react-router'
import type { FooterColumnData } from './footerContent.ts'
import ResponsiveText from './ResponsiveText.tsx'

// ข้อมูลที่คอลัมน์ footer รับเข้ามา (ใช้เฉพาะไฟล์นี้)
interface FooterColumnProps {
  column: FooterColumnData
}

// มือถือ: 1 ลิงก์ต่อ 1 บรรทัด, จอคอม: เรียงต่อกันในบรรทัดเดียว
const linkClass = 'block w-fit hover:text-primary lg:inline'

// คอลัมน์ลิงก์ใน footer: หัวข้อด้านบน ลิงก์ด้านล่าง
export default function FooterColumn({ column }: FooterColumnProps) {
  return (
    <div className="mt-[18px] lg:mt-0 lg:pt-1">
      <h2 className="text-base leading-6 font-bold text-ink lg:text-heading">{column.title}</h2>
      <ul className="mt-1 text-sm leading-[28.8px] lg:mt-4 lg:leading-[21px]">
        {column.rows.map((row) => (
          <li key={row[0].label}>
            {row.map(({ label, mobileLabel, href, path }, index) => {
              const text = <ResponsiveText desktop={label} mobile={mobileLabel} />

              return (
                <Fragment key={label}>
                  {/* คั่นลิงก์ในบรรทัดเดียวกันด้วยจุด */}
                  {index > 0 && <span className="hidden lg:inline"> · </span>}
                  {path ? (
                    <Link to={path} className={linkClass}>
                      {text}
                    </Link>
                  ) : (
                    // ลิงก์ภายนอก เปิดในแท็บใหม่
                    <a href={href} target="_blank" rel="noreferrer" className={linkClass}>
                      {text}
                    </a>
                  )}
                </Fragment>
              )
            })}
          </li>
        ))}
      </ul>
    </div>
  )
}

import type { ReactNode } from 'react'
import { BRAND_NAME } from '../../components/brand.ts'

// กรอบหน้าเว็บจำลองบนจอคอม พร้อมแถบเมนูด้านบน ใช้กับภาพประกอบทั้ง 2 ภาพ
// ขนาดข้างในใช้หน่วย em ทั้งหมด และ em ขึ้นกับความกว้างของกรอบ (cqw) ภาพจึงย่อขยายได้ทั้งภาพเหมือนรูปถ่าย
// 1em = 7px ตอนที่กรอบกว้าง 574px
export default function PreviewFrame({ active, children }: { active: string; children: ReactNode }) {
  return (
    <div className="@container">
      <div className="aspect-[574/380] overflow-hidden rounded-3xl bg-[#f5f5f5] text-[1.22cqw] leading-[1.4] text-ink shadow-[0px_8px_20px_#0000001a]">
        <div className="flex h-[5em] items-center gap-[2.6em] border-b border-field-border/60 bg-surface px-[6em]">
          <span className="mr-auto text-[1.4em] font-bold text-primary">{BRAND_NAME}</span>
          {['คลังวิชาเรียน', 'วางแผนตารางเรียน', 'เอกสารคำร้อง'].map((label) => (
            <span key={label} className={`font-bold ${label === active ? 'rounded-full bg-primary px-[2.4em] py-[0.7em] text-surface' : ''}`}>
              {label}
            </span>
          ))}
          <span className="size-[2.8em] rounded-full bg-primary-soft" />
        </div>
        {children}
      </div>
    </div>
  )
}

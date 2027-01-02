import type { ReactNode } from 'react'
import Mascot from '../documents/Mascot.tsx'

// ตัวการ์ตูนพูดในกล่องคำพูด และคำอธิบายสีเทาข้างใต้ (ไม่ใส่ description = ไม่มีคำอธิบาย)
export default function MascotMessage({ title, description }: { title: string; description?: ReactNode }) {
  return (
    <div className="flex items-start gap-3 lg:gap-6">
      <Mascot small />
      <div className="min-w-0">
        <div className="relative inline-block rounded-3xl border border-divider bg-white px-5 py-2 lg:px-6">
          {/* หางของกล่องคำพูด ชี้ไปหาตัวการ์ตูน */}
          <svg aria-hidden="true" viewBox="0 0 16 14" className="absolute bottom-1 -left-[7px] h-3.5 w-4 fill-white stroke-divider">
            <path d="M8 0 L1 13 L16 13" />
          </svg>
          <h1 className="relative text-lg font-bold text-ink">{title}</h1>
        </div>
        {description && <p className="mt-1.5 text-subtle lg:pl-6">{description}</p>}
      </div>
    </div>
  )
}

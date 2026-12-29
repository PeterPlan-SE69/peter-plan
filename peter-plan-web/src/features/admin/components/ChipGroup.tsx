import type { ReactNode } from 'react'

// กลุ่มตัวเลือกที่มีหัวข้อกำกับ
export default function ChipGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-2 text-base font-bold">{label}</legend>
      <div className="flex flex-wrap gap-2.5">{children}</div>
    </fieldset>
  )
}

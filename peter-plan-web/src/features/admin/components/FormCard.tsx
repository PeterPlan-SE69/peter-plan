import type { FormEventHandler, ReactNode } from 'react'

interface FormCardProps {
  title: string
  submitLabel: string
  onSubmit: FormEventHandler<HTMLFormElement>
  children: ReactNode
}

// การ์ดฟอร์ม: หัวข้อ, ช่องกรอก, เส้นแบ่ง และปุ่มส่งสีส้ม
export default function FormCard({ title, submitLabel, onSubmit, children }: FormCardProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="mt-9 rounded-3xl border border-divider bg-surface px-5 pt-6 pb-6 shadow-[0px_4px_10px_0px_#0000001a] lg:px-[37px]"
    >
      <h2 className="mb-4 text-2xl font-semibold text-primary">{title}</h2>
      {children}
      <div className="mt-6 border-t border-divider pt-4">
        <button
          type="submit"
          className="h-[37px] min-w-[114px] cursor-pointer rounded-full bg-[#ff6b1a] px-4 text-base font-semibold text-white transition-colors hover:bg-primary"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  )
}

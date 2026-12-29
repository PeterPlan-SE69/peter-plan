import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react'

const controlClass =
  'w-full border border-field-border bg-field px-[18px] text-base text-heading placeholder:text-subtle focus:border-field-focus rounded-3xl'
const labelClass = 'mb-1 block text-base leading-5 font-semibold'

// ช่องกรอกบรรทัดเดียวพร้อมป้ายชื่อ (รับ props ของ <input> ได้ทุกตัว)
export function TextField({ label, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="block">
      <span className={labelClass}>{label}</span>
      <input className={`${controlClass} h-[38px]`} {...props} />
    </label>
  )
}

// ช่องข้อความหลายบรรทัด: กรอบโค้งอยู่ชั้นนอก แถบเลื่อนจึงไม่ล้นมุม
// สูงขึ้นตามข้อความ (field-sizing-content) จนถึงค่าสูงสุดแล้วจึงเลื่อน
export function TextAreaField({ label, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string }) {
  return (
    <label className="block">
      <span className={labelClass}>{label}</span>
      <span className="block rounded-3xl border border-field-border bg-field py-3 pr-2 focus-within:border-field-focus">
        <textarea
          className="block field-sizing-content max-h-[192px] min-h-[77px] w-full resize-none bg-transparent px-[18px] text-base wrap-anywhere text-heading outline-none placeholder:text-subtle [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-field-border"
          {...props}
        />
      </span>
    </label>
  )
}

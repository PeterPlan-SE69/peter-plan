// ปุ่มตัดสินรีวิว ใช้ทั้งในแถวที่กางออกและแถบเลือกหลายรายการ
export default function ReviewActions({ onApprove, onRemove }: { onApprove: () => void; onRemove: () => void }) {
  const buttonClass = 'h-7 cursor-pointer rounded-lg border bg-white px-3 text-sm font-bold'
  return (
    <div className="flex gap-1">
      <button type="button" onClick={onApprove} className={`${buttonClass} border-subtle hover:bg-field`}>
        ผ่าน ไม่พบปัญหา
      </button>
      <button type="button" onClick={onRemove} className={`${buttonClass} min-w-14 border-[#a31b12] text-[#a31b12] hover:bg-[#fde3df]`}>
        ลบ
      </button>
    </div>
  )
}

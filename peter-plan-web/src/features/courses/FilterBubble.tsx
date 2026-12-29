import Mascot from '../documents/Mascot.tsx'

// มือถือเท่านั้น: ตัวการ์ตูนเกาะอยู่บนการ์ดตัวกรอง และบอกว่าทำอะไรได้
export default function FilterBubble({ editing }: { editing: boolean }) {
  return (
    <div className="flex items-end gap-2 pl-3 lg:hidden">
      <Mascot small />
      <p className="relative mb-2.5 flex-1 rounded-3xl border border-divider bg-white px-2 py-1 text-center text-sm leading-[19px] text-ink">
        {/* หางของกล่องคำพูด ชี้ไปหาตัวการ์ตูน */}
        <span aria-hidden="true" className="absolute bottom-2 -left-[5px] size-2.5 rotate-45 border-b border-l border-divider bg-white" />
        {editing ? (
          <>
            คุณสามารถค้นหาวิชาเรียนจากการดู <strong className="text-primary">“โครงสร้างหลักสูตร”</strong> ได้เช่นกันครับ!
          </>
        ) : (
          <>
            ต้องการดูหลักสูตรอื่น กด <strong>“แก้ไข”</strong> ได้เลยครับ
          </>
        )}
      </p>
    </div>
  )
}

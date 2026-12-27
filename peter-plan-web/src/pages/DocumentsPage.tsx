import ContactSection from '../features/documents/ContactSection.tsx'
import DocumentGuide from '../features/documents/DocumentGuide.tsx'
import Mascot from '../features/documents/Mascot.tsx'
import { SAMPLE_CONTACT_GROUPS } from '../features/documents/sampleContacts.ts'

// หน้า "เอกสารคำร้อง": ขั้นตอนการส่งเอกสาร และรายชื่อผู้ติดต่อของแต่ละภาค
// เขียนแบบมือถือก่อน แล้วใช้ lg: (จอ 1024px ขึ้นไป) ปรับเป็นแบบจอคอม
export default function DocumentsPage() {
  return (
    <div className="bg-[#f5f6f8] px-4 pt-5 pb-7 lg:bg-[#f5f5f5] lg:px-6 lg:pt-10 lg:pb-16 xl:px-[108px]">
      <div className="mx-auto flex max-w-[1224px] flex-col gap-5 lg:block">
        {/* หัวข้อหน้า: เห็นเฉพาะมือถือ จอคอมซ่อนไว้ให้โปรแกรมอ่านหน้าจอ */}
        <h1 className="text-2xl leading-[32.4px] font-bold text-heading lg:sr-only">เอกสารคำร้อง</h1>

        {/* จอคอม: ตัวการ์ตูนตัวใหญ่ + กล่องคำพูด อยู่เหนือการ์ด */}
        <div className="hidden items-start gap-6 lg:flex lg:pl-5">
          <Mascot />
          <p className="mt-6 flex-1 rounded-[40px] border-[1.5px] border-[#e0e0e0] bg-white px-7 pt-3.5 pb-4 text-xl font-semibold text-ink drop-shadow-[0px_4px_8px_#00000014]">
            เอกสารต่างๆ ทำยังไงนะ?
          </p>
        </div>

        {/* การ์ดหลัก: มือถือไม่มีพื้นหลัง (ของข้างในเป็นการ์ดของตัวเอง)
            จอคอมเป็นการ์ดสีเทาอ่อนครอบทั้งหมด -mt ให้ทับคางตัวการ์ตูนเล็กน้อย */}
        <div className="relative flex flex-col gap-5 lg:-mt-[5px] lg:block lg:rounded-[23px] lg:bg-[#f7f7f7] lg:pt-10 lg:pr-8 lg:pb-8 lg:pl-6 lg:shadow-[1px_7px_9.15px_0px_#00000040]">
          <DocumentGuide />
          <div className="lg:mt-9">
            <ContactSection groups={SAMPLE_CONTACT_GROUPS} />
          </div>
        </div>
      </div>
    </div>
  )
}

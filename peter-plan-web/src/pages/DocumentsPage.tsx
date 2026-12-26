import howToSubmitImage from '../assets/images/how-to-submit.png'
import ContactSection from '../features/documents/ContactSection.tsx'
import Mascot from '../features/documents/Mascot.tsx'
import { SAMPLE_CONTACT_GROUPS } from '../features/documents/sampleContacts.ts'

// หน้า "เอกสารคำร้อง": ขั้นตอนการส่งเอกสาร และรายชื่อผู้ติดต่อของแต่ละภาค
export default function DocumentsPage() {
  return (
    <div className="bg-[#f5f5f5] px-4 pt-6 pb-16 sm:pt-10 lg:px-6 xl:px-[108px]">
      <div className="mx-auto max-w-[1224px]">
        {/* ตัวการ์ตูน + กล่องคำพูด */}
        <div className="flex items-start gap-6 lg:pl-5">
          <div className="hidden sm:block">
            <Mascot />
          </div>
          <h1 className="mt-6 mb-6 flex-1 rounded-[40px] border-[1.5px] border-[#e0e0e0] bg-white px-5 pt-3 pb-3.5 text-lg sm:px-7 sm:pt-3.5 sm:pb-4 sm:text-xl font-semibold text-ink drop-shadow-[0px_4px_8px_#00000014] sm:mb-0">
            เอกสารต่างๆ ทำยังไงนะ?
          </h1>
        </div>

        {/* การ์ดหลัก: -mt ให้ทับคางตัวการ์ตูนเล็กน้อยเหมือนใน Figma */}
        <div className="relative rounded-[23px] bg-[#f7f7f7] px-4 pt-6 pb-8 sm:pt-10 shadow-[1px_7px_9.15px_0px_#00000040] sm:-mt-[5px] lg:pr-8 lg:pl-6">
          <img
            src={howToSubmitImage}
            alt="วิธีส่งเอกสาร: 1. กรอกข้อมูลคำร้อง 2. แนบเอกสารประกอบ 3. ส่งคำร้องไปยังภาควิชา 4. รอการอนุมัติ"
            className="mx-auto aspect-[1043/583] w-full max-w-[900px] border-4 border-[#fec459] sm:border-8 object-cover"
          />
          <div className="mt-8 sm:mt-9">
            <ContactSection groups={SAMPLE_CONTACT_GROUPS} />
          </div>
        </div>
      </div>
    </div>
  )
}

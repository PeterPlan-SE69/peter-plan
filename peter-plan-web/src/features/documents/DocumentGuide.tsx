import desktopImage from '../../assets/images/how-to-submit.png'
import mobileImage from '../../assets/images/how-to-submit-mobile.jpg'
import speechBubble from '../../assets/icons/documents/mobile/speech-bubble.svg'
import Mascot from './Mascot.tsx'

// รูปขั้นตอนการส่งเอกสาร
// มือถือ: การ์ดสีขาว มีตัวการ์ตูนตัวเล็กกับกล่องคำพูดอยู่ด้านบนรูป
// จอคอม: แสดงแค่รูป (ตัวการ์ตูนตัวใหญ่อยู่ใน DocumentsPage)
export default function DocumentGuide() {
  return (
    <div className="rounded-3xl bg-white px-4 pt-[22px] pb-[30px] shadow-[0px_4px_10px_0px_#0000001a] lg:rounded-none lg:bg-transparent lg:p-0 lg:shadow-none">
      <div className="flex items-start lg:hidden">
        <Mascot small />
        {/* ห่างจากตัวการ์ตูน 8px บับเบิ้ลกว้างได้ถึง 267.5px และหดลงเองถ้าจอแคบ */}
        <div className="relative mt-px ml-2 min-w-0 max-w-[267.5px] flex-1">
          <img alt="" src={speechBubble} className="h-[35px] w-full" />
          {/* จอแคบกว่า 375px ใช้ตัวหนังสือเล็กลง จะได้ไม่ตกบรรทัด */}
          <p className="absolute inset-0 flex items-center justify-center text-base whitespace-nowrap text-ink min-[375px]:text-xl">เอกสารต่าง ๆ ทำยังไงนะ</p>
        </div>
      </div>

      {/* ใช้รูปคนละไฟล์ตามขนาดจอ เหมือนใน Figma */}
      <picture>
        <source media="(min-width: 1024px)" srcSet={desktopImage} />
        <img
          src={mobileImage}
          alt="วิธีส่งเอกสาร: 1. กรอกข้อมูลคำร้อง 2. แนบเอกสารประกอบ 3. ส่งคำร้องไปยังภาควิชา 4. รอการอนุมัติ"
          className="mt-[19px] aspect-[326/178] w-full rounded-xl border-4 border-primary object-cover lg:mx-auto lg:mt-0 lg:aspect-[1043/583] lg:max-w-[900px] lg:rounded-none lg:border-8 lg:border-[#fec459]"
        />
      </picture>
    </div>
  )
}

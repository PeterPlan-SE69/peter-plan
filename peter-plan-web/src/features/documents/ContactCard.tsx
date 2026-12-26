import fileIcon from '../../assets/icons/documents/file.svg'
import mobilePhoneIcon from '../../assets/icons/documents/mobile/phone.svg'
import desktopPhoneIcon from '../../assets/icons/documents/phone.svg'
import pinIcon from '../../assets/icons/documents/pin.svg'
import type { Contact } from '../../types/document.ts'

// รายชื่อผู้ติดต่อ 1 กลุ่ม
// มือถือ: แต่ละคนเป็นการ์ดสีขาวแยกกัน ไฟล์เป็นแถบสีส้มเต็มความกว้าง
// จอคอม: เรียงต่อกันคั่นด้วยเส้นตรง ไฟล์เป็นป้ายสีส้มชิดขวา (กรอบโค้งอยู่ที่ ContactSection)
export default function ContactCard({ contacts }: { contacts: Contact[] }) {
  return (
    <ul className="flex flex-col gap-5 lg:gap-0 lg:divide-y lg:divide-[#eee]">
      {contacts.map((contact) => (
        <li
          key={`${contact.faculty}-${contact.department ?? ''}`}
          className="flex flex-col gap-3 rounded-lg bg-white p-4 lg:flex-row lg:items-start lg:justify-between lg:rounded-none lg:px-6 lg:py-5"
        >
          <div className="flex flex-col gap-3 lg:gap-1">
            <p className="flex items-start gap-3 leading-[26.4px] font-semibold text-heading lg:items-center lg:gap-2 lg:text-lg lg:leading-normal lg:font-bold lg:text-[#222]">
              <img alt="" src={pinIcon} className="mt-[3px] size-5 shrink-0 lg:mt-0 lg:size-[18px]" />
              {contact.faculty} {contact.department}
            </p>
            <p className="flex items-start gap-3 text-sm leading-[23.1px] text-[#3b475c] lg:items-center lg:gap-2 lg:text-base lg:leading-normal lg:text-[#666]">
              <img alt="" src={mobilePhoneIcon} className="size-5 shrink-0 lg:hidden" />
              {/* mx-px: ไอคอน 16px + ขอบข้างละ 1px = กว้าง 18px เท่าหมุด ข้อความจึงเริ่มตรงกับบรรทัดบน */}
              <img alt="" src={desktopPhoneIcon} className="mx-px hidden size-4 shrink-0 lg:block" />
              Tel. {contact.phone} | {contact.person}
            </p>
          </div>

          {/* ไฟล์คำร้อง กดแล้วดาวน์โหลด */}
          <div className="flex flex-col gap-3 lg:items-end lg:gap-2">
            {contact.files.map((file) => (
              <a
                key={file.name}
                href={file.url}
                download
                className="flex min-h-11 items-center gap-3 rounded-lg bg-[#fff5ef] p-3 text-sm leading-[23.1px] font-semibold text-primary hover:underline lg:min-h-0 lg:gap-2 lg:rounded-md lg:px-4 lg:py-1 lg:text-[13px] lg:leading-normal"
              >
                <img alt="" src={fileIcon} className="size-5 shrink-0 lg:size-4" />
                {file.name}
              </a>
            ))}
          </div>
        </li>
      ))}
    </ul>
  )
}

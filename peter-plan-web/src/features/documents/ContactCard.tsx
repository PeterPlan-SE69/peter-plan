import fileIcon from '../../assets/icons/documents/file.svg'
import phoneIcon from '../../assets/icons/documents/phone.svg'
import pinIcon from '../../assets/icons/documents/pin.svg'
import type { Contact } from '../../types/document.ts'

// รายชื่อผู้ติดต่อ 1 กลุ่ม เรียงกัน คั่นด้วยเส้นตรง (กรอบโค้งอยู่ที่ ContactSection)
export default function ContactCard({ contacts }: { contacts: Contact[] }) {
  return (
    <ul className="divide-y divide-[#eee]">
      {contacts.map((contact) => (
        <li
          key={`${contact.faculty}-${contact.department}`}
          className="flex flex-wrap items-start justify-between gap-3 px-4 py-5 sm:px-6 sm:py-5"
        >
          <div className="flex flex-col gap-1">
            <p className="flex items-center gap-2 text-base font-bold text-[#222] sm:text-lg">
              <img alt="" src={pinIcon} className="size-[18px] shrink-0" />
              {contact.faculty} {contact.department}
            </p>
            <p className="flex items-center gap-2 pl-[26px] text-sm text-[#666] sm:text-base">
              <img alt="" src={phoneIcon} className="size-4 shrink-0" />
              Tel. {contact.phone} | {contact.person}
            </p>
          </div>
          {/* ป้ายไฟล์คำร้อง กดแล้วดาวน์โหลด */}
          <a
            href={contact.fileUrl}
            download
            className="flex items-center gap-2 rounded-md bg-[#fff5ef] px-4 py-1 text-[13px] font-semibold text-primary hover:underline"
          >
            <img alt="" src={fileIcon} className="size-4" />
            {contact.fileName}
          </a>
        </li>
      ))}
    </ul>
  )
}

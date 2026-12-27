import { useState } from 'react'
import phoneIcon from '../../assets/icons/documents/phone-large.svg'
import type { ContactGroup } from '../../types/document.ts'
import ContactCard from './ContactCard.tsx'
import FilterSelect from './FilterSelect.tsx'

// ตัดค่าซ้ำออก แล้วเรียงตามตัวอักษร
const unique = (values: string[]) => [...new Set(values)].sort((a, b) => a.localeCompare(b, 'th'))

// ส่วน "ติดต่อ": ตัวกรองคณะ/ภาค และการ์ดรายชื่อผู้ติดต่อ
export default function ContactSection({ groups }: { groups: ContactGroup[] }) {
  // ค่าว่าง = ไม่กรอง
  const [faculty, setFaculty] = useState('')
  const [department, setDepartment] = useState('')

  const allContacts = groups.flatMap((group) => group.contacts)
  const facultyOptions = unique(allContacts.map((contact) => contact.faculty))
  // ตัวเลือกภาค แสดงเฉพาะภาคของคณะที่เลือก (ถ้าเลือกคณะไว้)
  const departmentOptions = unique(
    allContacts
      .filter((contact) => !faculty || contact.faculty === faculty)
      .flatMap((contact) => (contact.department ? [contact.department] : [])),
  )

  // เปลี่ยนคณะแล้วล้างภาคที่เลือกไว้ เพราะภาคเดิมอาจไม่อยู่ในคณะใหม่
  const changeFaculty = (value: string) => {
    setFaculty(value)
    setDepartment('')
  }

  // กรองรายชื่อในแต่ละการ์ด และซ่อนการ์ดที่ไม่เหลือใครเลย
  const filteredGroups = groups
    .map((group) => ({
      ...group,
      contacts: group.contacts.filter(
        (contact) =>
          (!faculty || contact.faculty === faculty) && (!department || contact.department === department),
      ),
    }))
    .filter((group) => group.contacts.length > 0)

  return (
    <section>
      {/* มือถือ: หัวข้ออยู่บรรทัดเดียว ตัวกรองอยู่บรรทัดถัดไป / จอคอม: อยู่แถวเดียวกัน */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center">
        <h2 className="flex items-center gap-2 text-xl leading-[32.4px] font-bold text-ink lg:text-[28px] lg:leading-normal">
          <img alt="" src={phoneIcon} className="hidden size-6 lg:block" />
          ติดต่อ
        </h2>
        <div className="flex gap-3 lg:gap-5">
          <FilterSelect label="คณะ" options={facultyOptions} value={faculty} onChange={changeFaculty} />
          {/* ซ่อนตัวกรองภาค ถ้าคณะที่เลือกไม่มีภาค */}
          {departmentOptions.length > 0 && (
            <FilterSelect label="ภาค" options={departmentOptions} value={department} onChange={setDepartment} />
          )}
        </div>
      </div>

      {/* มือถือ: การ์ดแยกใบ ห่างกัน 20px
          จอคอม: กรอบขาวกรอบเดียวครอบทุกกลุ่ม มุมโค้งแค่ด้านนอก ระหว่างกลุ่มเป็นเส้นตรง */}
      <div className="mt-5 flex flex-col gap-5 lg:mt-4 lg:gap-0 lg:divide-y lg:divide-[#eee] lg:overflow-hidden lg:rounded-xl lg:border lg:border-[#e8e8e8] lg:bg-white">
        {filteredGroups.map((group) => (
          <ContactCard key={group.id} contacts={group.contacts} />
        ))}
        {filteredGroups.length === 0 && <p className="py-10 text-center text-xl text-[#666]">ไม่พบผู้ติดต่อ</p>}
      </div>
    </section>
  )
}

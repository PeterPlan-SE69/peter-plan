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
    allContacts.filter((contact) => !faculty || contact.faculty === faculty).map((contact) => contact.department),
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
      <div className="flex flex-wrap items-center gap-3 sm:gap-5">
        <h2 className="flex items-center gap-2 text-2xl font-bold sm:text-[28px] text-ink">
          <img alt="" src={phoneIcon} className="size-6" />
          ติดต่อ
        </h2>
        <FilterSelect label="คณะ" options={facultyOptions} value={faculty} onChange={changeFaculty} />
        <FilterSelect label="ภาค" options={departmentOptions} value={department} onChange={setDepartment} />
      </div>

      {/* กรอบขาวกรอบเดียวครอบทุกกลุ่ม: มุมโค้งแค่ด้านนอก ระหว่างกลุ่มเป็นเส้นตรง */}
      <div className="mt-4 divide-y divide-[#eee] overflow-hidden rounded-xl border border-[#e8e8e8] bg-white">
        {filteredGroups.map((group) => (
          <ContactCard key={group.id} contacts={group.contacts} />
        ))}
        {filteredGroups.length === 0 && <p className="py-10 text-center text-xl text-[#666]">ไม่พบผู้ติดต่อ</p>}
      </div>
    </section>
  )
}

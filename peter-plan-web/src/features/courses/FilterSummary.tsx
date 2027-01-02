import { COURSE_TYPES } from './courseTypes.ts'
import type { CatalogFilters } from './useCatalogFilters.ts'

// ชื่อหน่วยงานที่ไม่ต้องเติมคำว่า "คณะ" ข้างหน้า
const NOT_FACULTY = /^(โครงการ|สถาบัน|วิทยาลัย)/

// มือถือเท่านั้น: การ์ดสรุปว่าเลือกอะไรไว้ กด "แก้ไข" เพื่อกลับไปเลือกใหม่
export default function FilterSummary({ filters, onEdit }: { filters: CatalogFilters; onEdit: () => void }) {
  const { faculty, department, major, year, types } = filters
  // ป้ายที่จะแสดง ค่าที่ไม่ได้เลือกจะถูกตัดออก
  const chips = [
    faculty && (NOT_FACULTY.test(faculty.name) ? faculty.name : `คณะ${faculty.name}`),
    department && `ภาค${department.name}`,
    major && `สาขา${major.name}`,
    year && `ชั้นปี ${year}`,
    // แสดงประเภทวิชาเฉพาะตอนที่ไม่ได้เลือกครบทุกประเภท
    ...(types.length < COURSE_TYPES.length ? COURSE_TYPES.filter((item) => types.includes(item.type)).map((item) => item.label) : []),
  ].filter((chip) => chip !== undefined)

  return (
    <section aria-label="หลักสูตรที่เลือก" className="rounded-3xl border border-field-border bg-surface text-ink shadow-[0px_4px_8px_#0000001a] lg:hidden">
      <div className="flex h-[50px] items-center justify-between rounded-t-[23px] bg-filter px-5 text-surface">
        <h2 className="text-xl font-bold">เลือกโครงสร้างหลักสูตร</h2>
        <button type="button" onClick={onEdit} className="-mr-2 min-h-11 cursor-pointer px-2 font-bold underline underline-offset-4">
          แก้ไข
        </button>
      </div>
      <ul className="flex flex-wrap gap-2 px-5 pt-4 pb-5">
        {chips.map((chip) => (
          <li key={chip} className="rounded-[14px] border border-field-border px-3 py-0.5">
            {chip}
          </li>
        ))}
      </ul>
    </section>
  )
}

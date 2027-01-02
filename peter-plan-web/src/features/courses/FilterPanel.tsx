import type { ReactNode } from 'react'
import Dropdown from '../../components/Dropdown.tsx'
import { COURSE_TYPES } from './courseTypes.ts'
import { sampleFaculties } from './sampleFaculties.ts'
import { YEARS } from './useCatalogFilters.ts'
import type { CatalogFilters } from './useCatalogFilters.ts'

// แปลงคณะ ภาควิชา หรือสาขา เป็นตัวเลือกของ dropdown
const toOptions = (items: { id: string; name: string }[]) => items.map((item) => ({ value: item.id, label: item.name }))

// ชื่อช่องและ dropdown 1 ช่อง
function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p aria-hidden="true" className="mb-0.5">{label}</p>
      {children}
    </div>
  )
}

// การ์ดตัวกรองด้านซ้าย: เลือกคณะ -> ภาควิชา -> สาขา -> ชั้นปี และประเภทวิชา
// มือถือ: มีปุ่ม "ดูหลักสูตร" ปิดท้าย จอคอม: รายวิชาเปลี่ยนตามทันที จึงไม่มีปุ่ม
export default function FilterPanel({ filters, onSubmit }: { filters: CatalogFilters; onSubmit: () => void }) {
  const { faculty, department, majors, major, year, types } = filters
  const departments = faculty?.departments ?? []

  // บอกเหตุผลเมื่อช่องกดไม่ได้ ผู้ใช้จะได้รู้ว่าต้องทำอะไรต่อ
  const departmentHint = !faculty ? 'เลือกคณะก่อน' : departments.length > 0 ? '' : 'ไม่มีภาควิชา'
  let majorHint = ''
  if (!faculty) majorHint = 'เลือกคณะก่อน'
  else if (departments.length > 0 && !department) majorHint = 'เลือกภาควิชาก่อน'
  else if (majors.length === 0) majorHint = 'ยังไม่มีข้อมูลสาขา'

  return (
    <section aria-label="เลือกโครงสร้างหลักสูตร" className="w-full shrink-0 rounded-3xl border border-field-border bg-surface text-ink shadow-[0px_4px_8px_#0000001a] lg:w-[300px]">
      <h2 className="flex h-[50px] items-center rounded-t-[23px] bg-filter px-7 text-xl font-bold text-surface lg:text-base">เลือกโครงสร้างหลักสูตร</h2>
      <div className="px-[27px] pt-5 pb-7">
        <div className="flex flex-col gap-4">
          <Field label="เลือกคณะ">
            <Dropdown label="เลือกคณะ" options={toOptions(sampleFaculties)} value={faculty?.id} onChange={filters.setFaculty} />
          </Field>
          <Field label="เลือกภาควิชา">
            <Dropdown label="เลือกภาควิชา" options={toOptions(departments)} value={department?.id} onChange={filters.setDepartment} placeholder={departmentHint} disabled={departments.length === 0} />
          </Field>
          <Field label="เลือกสาขา">
            <Dropdown label="เลือกสาขา" options={toOptions(majors)} value={major?.id} onChange={filters.setMajor} placeholder={majorHint} disabled={majors.length === 0} />
          </Field>
        </div>

        {/* ชั้นปี: เลือกได้หลังจากเลือกสาขาแล้ว */}
        <fieldset disabled={!major} className="mt-9">
          <legend className="mb-1 font-bold">เลือกชั้นปี</legend>
          <div className={`relative grid h-[42px] grid-cols-4 rounded-full border border-field-border ${major ? 'bg-surface' : 'bg-field text-subtle'}`}>
            {/* แถบสีส้ม เลื่อนไปใต้ชั้นปีที่เลือก */}
            {year && (
              <span
                aria-hidden="true"
                className="absolute inset-y-px left-0 w-1/4 rounded-full bg-primary shadow-[0px_4px_8px_#0000001f] duration-300 ease-out motion-safe:transition-transform"
                style={{ transform: `translateX(${YEARS.indexOf(year) * 100}%)` }}
              />
            )}
            {YEARS.map((item) => (
              <label
                key={item}
                className={`relative flex items-center justify-center rounded-full motion-safe:transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary ${
                  item === year ? 'font-bold text-surface' : major ? 'cursor-pointer hover:text-primary' : 'cursor-not-allowed'
                }`}
              >
                <input type="radio" name="year" aria-label={`ชั้นปีที่ ${item}`} checked={item === year} onChange={() => filters.setYear(item)} className="sr-only" />
                {item}
              </label>
            ))}
          </div>
        </fieldset>

        {/* ประเภทวิชา: ติ๊กได้หลายข้อ */}
        <fieldset className="mt-9">
          <legend className="mb-1 font-bold">เลือกประเภทวิชา</legend>
          {COURSE_TYPES.map(({ type, label }) => (
            <label key={type} className="flex min-h-8 cursor-pointer items-center gap-4 rounded-lg px-1.5 hover:bg-hover">
              <input type="checkbox" checked={types.includes(type)} onChange={() => filters.toggleType(type)} className="size-4 cursor-pointer accent-ink" />
              {label}
            </label>
          ))}
        </fieldset>

        {/* มือถือเท่านั้น: กดได้เมื่อเลือกครบแล้ว */}
        <div className="-mx-3 mt-7 lg:hidden">
          <button
            type="button"
            disabled={!year}
            onClick={onSubmit}
            className="h-12 w-full cursor-pointer rounded-full bg-primary font-bold text-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-safe:transition-colors disabled:cursor-not-allowed disabled:bg-field-border disabled:text-subtle"
          >
            ดูหลักสูตร
          </button>
          {!year && <p className="mt-2 text-center text-sm text-subtle">เลือกสาขาและชั้นปีก่อน แล้วกดดูหลักสูตร</p>}
        </div>
      </div>
    </section>
  )
}

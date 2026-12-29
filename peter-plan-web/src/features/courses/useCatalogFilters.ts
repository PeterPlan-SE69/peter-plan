import { useSearchParams } from 'react-router'
import type { CourseType } from '../../types/course.ts'
import type { Major } from '../../types/faculty.ts'
import { COURSE_TYPES } from './courseTypes.ts'
import { sampleFaculties } from './sampleFaculties.ts'

export const YEARS = [1, 2, 3, 4]

// ตัวกรองของหน้าคลังวิชาเรียน เก็บไว้ใน URL เช่น /courses?faculty=science&major=applied-cs&year=3
// รีเฟรช กดย้อนกลับ หรือส่งลิงก์ให้เพื่อน จึงยังเห็นตัวกรองเดิม
// onEdit: เรียกเมื่อผู้ใช้แก้ค่าในการ์ดตัวกรอง (ไม่รวมภาคเรียน ซึ่งอยู่นอกการ์ด)
export function useCatalogFilters(onEdit: () => void) {
  const [params, setParams] = useSearchParams()

  // แปลงค่าใน URL เป็นข้อมูลจริง ถ้าค่าไม่ถูกต้องถือว่ายังไม่ได้เลือก
  const faculty = sampleFaculties.find((item) => item.id === params.get('faculty'))
  const department = faculty?.departments?.find((item) => item.id === params.get('department'))
  // คณะที่ไม่มีภาควิชา ใช้สาขาของคณะได้เลย
  const majors: Major[] = (faculty?.departments ? department?.majors : faculty?.majors) ?? []
  const major = majors.find((item) => item.id === params.get('major'))
  const year = major ? YEARS.find((item) => String(item) === params.get('year')) : undefined
  const term = [1, 2].find((item) => String(item) === params.get('term'))
  // ไม่มีค่าใน URL = เลือกทุกประเภท
  const types = COURSE_TYPES.map((item) => item.type).filter((type) => params.get('types')?.split(',').includes(type) ?? true)

  // แก้ค่าใน URL (undefined = ลบออก)
  // replace: ไม่เพิ่มประวัติทุกครั้งที่กรอง กดย้อนกลับครั้งเดียวจึงออกจากหน้านี้ได้
  // keepScroll: บอก App.tsx ว่าไม่ต้องเลื่อนกลับไปบนสุด
  const change = (changes: Record<string, string | undefined>) => {
    const next = new URLSearchParams(params)
    for (const [key, value] of Object.entries(changes)) {
      if (value === undefined) next.delete(key)
      else next.set(key, value)
    }
    setParams(next, { replace: true, state: { keepScroll: true } })
  }

  const edit = (changes: Record<string, string | undefined>) => {
    onEdit()
    change(changes)
  }

  // มีสาขาเดียวก็เลือกให้เลย ผู้ใช้จะได้ไม่ต้องกดซ้ำ
  const onlyMajor = (list?: Major[]) => (list?.length === 1 ? list[0].id : undefined)

  return {
    faculty,
    department,
    majors,
    major,
    year,
    term,
    types,
    // เปลี่ยนคณะหรือภาควิชาแล้ว ตัวเลือกที่อยู่ข้างใต้ต้องเลือกใหม่
    // เลือกคณะตอนดูวิชาที่บันทึกไว้ จะกลับมาดูตามโครงสร้างหลักสูตร (ลบ view และ from)
    setFaculty: (id: string) =>
      edit({ faculty: id, department: undefined, major: onlyMajor(sampleFaculties.find((item) => item.id === id)?.majors), view: undefined, from: undefined }),
    setDepartment: (id: string) =>
      edit({ department: id, major: onlyMajor(faculty?.departments?.find((item) => item.id === id)?.majors) }),
    setMajor: (id: string) => edit({ major: id }),
    setYear: (value: number) => edit({ year: String(value) }),
    setTerm: (value: string) => change({ term: value || undefined }),
    toggleType: (type: CourseType) => {
      const next = types.includes(type) ? types.filter((item) => item !== type) : [...types, type]
      edit({ types: next.length === COURSE_TYPES.length ? undefined : next.join(',') })
    },
  }
}

export type CatalogFilters = ReturnType<typeof useCatalogFilters>

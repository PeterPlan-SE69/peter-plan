import { useState } from 'react'
import CourseSearchBar from '../features/courses/CourseSearchBar.tsx'
import { searchCourses } from '../features/courses/searchCourses.ts'

// หน้าคลังวิชาเรียน ตอนนี้มีแถบค้นหาและผลค้นหา
export default function CourseSearchPage() {
  // เก็บคำค้นหาไว้ที่หน้า แล้วใช้หารายการวิชา
  // API: ส่ง query (ชื่อหรือรหัสวิชา) ไปค้นหา แล้วรับรายการวิชากลับมาแสดง
  const [query, setQuery] = useState('')

  return (
    <div className="mx-auto w-full max-w-[1260px] px-4 pt-5 pb-8 lg:pt-8 lg:pb-14">
      <CourseSearchBar query={query} onQueryChange={setQuery} results={searchCourses(query)} />
    </div>
  )
}

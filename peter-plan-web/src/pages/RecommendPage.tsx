import { useState } from 'react'
import { useSearchParams } from 'react-router'
import ExploreCategories from '../features/recommend/ExploreCategories.tsx'
import { findCoursesByCodes } from '../features/recommend/findCoursesByCodes.ts'
import RecommendIntro from '../features/recommend/RecommendIntro.tsx'
import RecommendedCourses from '../features/recommend/RecommendedCourses.tsx'
import RelatedCourses from '../features/recommend/RelatedCourses.tsx'
import { sampleExploreCategories, sampleRecommendations, sampleRelatedCourseCodes, sampleRelatedSource } from '../features/recommend/mockdataRecommendations.ts'

// สถานะบันทึกในแต่ละส่วนแยกจากกัน และอยู่เฉพาะหน้านี้
export default function RecommendPage() {
  const [savedBySection, setSavedBySection] = useState({
    recommended: [] as string[],
    related: [] as string[],
    categories: [] as string[],
  })
  const [dismissedCodes, setDismissedCodes] = useState<string[]>([])
  // หมวดที่เปิดไว้ตอนเข้าหน้า มาจาก URL เช่น ?category=gen (ลิงก์จากหน้าแรก) ถ้าไม่มีให้เปิดหมวดแรก
  const [params] = useSearchParams()
  const [selectedCategory, setSelectedCategory] = useState(params.get('category') ?? sampleExploreCategories[0].id)

  const toggleSaved = (section: keyof typeof savedBySection, code: string) => {
    setSavedBySection((current) => {
      const codes = current[section]
      return {
        ...current,
        [section]: codes.includes(code) ? codes.filter((item) => item !== code) : [...codes, code],
      }
    })
  }
  const dismissCourse = (code: string) => setDismissedCodes((current) => [...current, code])
  const relatedCourses = findCoursesByCodes(sampleRecommendations, sampleRelatedCourseCodes)

  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-4 py-5 lg:gap-14 lg:px-10 lg:py-8">
      <RecommendIntro />
      <RecommendedCourses courses={sampleRecommendations.slice(0, 4)} dismissedCodes={dismissedCodes} savedCodes={savedBySection.recommended} onToggleSaved={(code) => toggleSaved('recommended', code)} onDismiss={dismissCourse} onReset={() => setDismissedCodes([])} />
      <RelatedCourses courses={relatedCourses} source={sampleRelatedSource} savedCodes={savedBySection.related} onToggleSaved={(code) => toggleSaved('related', code)} />
      <ExploreCategories categories={sampleExploreCategories} selectedId={selectedCategory} courses={sampleRecommendations} savedCodes={savedBySection.categories} onSelect={setSelectedCategory} onToggleSaved={(code) => toggleSaved('categories', code)} />
    </div>
  )
}

import CategorySection from '../features/landing/CategorySection.tsx'
import DocumentsSection from '../features/landing/DocumentsSection.tsx'
import FeatureCards from '../features/landing/FeatureCards.tsx'
import HeroSection from '../features/landing/HeroSection.tsx'
import NewsSection from '../features/landing/NewsSection.tsx'
import PlannerSection from '../features/landing/PlannerSection.tsx'
import ReviewSection from '../features/landing/ReviewSection.tsx'
import { sampleNews } from '../features/landing/sampleNews.ts'

// หน้าแรก: แนะนำว่าเว็บทำอะไรได้ และพาไปหน้าต่างๆ เห็นเหมือนกันทั้งคนที่ล็อกอินและยังไม่ล็อกอิน
// มือถือพื้นสีเดียวทั้งหน้า จอคอมพื้นสลับสีขาวกับเทาอ่อนให้เห็นว่าเป็นคนละส่วน
export default function LandingPage() {
  return (
    <div className="flex-1 bg-page lg:bg-white">
      <HeroSection />
      <div className="lg:mt-10 lg:bg-surface">
        <FeatureCards />
        <NewsSection news={sampleNews} />
      </div>
      <CategorySection />
      <div className="lg:bg-surface">
        <ReviewSection />
        <PlannerSection />
      </div>
      <DocumentsSection />
    </div>
  )
}

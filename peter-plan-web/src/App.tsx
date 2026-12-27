import { useState } from 'react'
import Footer from './components/footer/Footer.tsx'
import RecommendPage from './pages/RecommendPage.tsx'
import Navbar from './components/Navbar.tsx'
import { sampleAnnouncements } from './features/notifications/announcements.ts'
import { sampleStudent } from './features/profile/sampleStudent.ts'
import CourseSearchPage from './pages/CourseSearchPage.tsx'
import type { PageId } from './types/navigation.ts'

// จุดรวมของหน้าเว็บ: จำว่าเลือกเมนูไหนอยู่ แล้วส่งข้อมูลลงไปให้ Navbar และ Footer
export default function App() {
  // activePage คือเมนูที่เลือกอยู่ เริ่มต้นที่หน้าแรก
  const [activePage, setActivePage] = useState<PageId>('home')

  // กดเมนูจาก footer แล้วเลื่อนกลับขึ้นบนสุด
  const navigateFromFooter = (page: PageId) => {
    setActivePage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="flex min-h-screen flex-col bg-white font-sans">
      <Navbar
        activePage={activePage}
        onNavigate={setActivePage}
        announcements={sampleAnnouncements}
        student={sampleStudent}
      />
      {/* แสดงเนื้อหาตามเมนูที่เลือก โดยใช้ Navbar และ Footer ร่วมกัน */}
      <main className="flex-1">
        {activePage === 'catalog' && <CourseSearchPage />}
        {activePage === 'recommend' && <RecommendPage />}
      </main>
      <Footer onNavigate={navigateFromFooter} />
    </div>
  )
}

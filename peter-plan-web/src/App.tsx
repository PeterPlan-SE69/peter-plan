import { useState } from 'react'
import Footer from './components/footer/Footer.tsx'
import Navbar from './components/Navbar.tsx'
import { sampleAnnouncements } from './features/notifications/announcements.ts'
import { sampleStudent } from './features/profile/sampleStudent.ts'
import DocumentsPage from './pages/DocumentsPage.tsx'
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
      {/* เนื้อหาของหน้าที่เลือก และดัน footer ลงไปล่างสุด (หน้าอื่นยังไม่ได้ทำ) */}
      <main className="flex-1">{activePage === 'documents' && <DocumentsPage />}</main>
      <Footer onNavigate={navigateFromFooter} />
    </div>
  )
}

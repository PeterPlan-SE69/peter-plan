import { useState } from 'react'
import Footer from './components/footer/Footer.tsx'
import Navbar from './components/Navbar.tsx'
import { sampleAnnouncements } from './features/notifications/announcements.ts'
import { sampleStudent } from './features/profile/sampleStudent.ts'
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
      {/* พื้นที่เนื้อหาของแต่ละหน้า ยังว่างอยู่ และดัน footer ลงไปล่างสุด */}
      <main className="flex-1" />
      <Footer onNavigate={navigateFromFooter} />
    </div>
  )
}

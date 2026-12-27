import { useState } from 'react'
import Footer from './components/footer/Footer.tsx'
import RecommendPage from './pages/RecommendPage.tsx'
import Navbar from './components/Navbar.tsx'
import { sampleAnnouncements } from './features/notifications/announcements.ts'
import { sampleStudent } from './features/profile/sampleStudent.ts'
import DocumentsPage from './pages/DocumentsPage.tsx'
import CourseSearchPage from './pages/CourseSearchPage.tsx'
import LoginPage from './pages/LoginPage.tsx'
import type { PageId } from './types/navigation.ts'
import type { Student } from './types/user.ts'

// จุดรวมของหน้าเว็บ: จำว่าเลือกเมนูไหนอยู่ แล้วส่งข้อมูลลงไปให้ Navbar และ Footer
export default function App() {
  // activePage คือเมนูที่เลือกอยู่ เริ่มต้นที่หน้าแรก
  const [activePage, setActivePage] = useState<PageId>('home')
  // ผู้ใช้ที่ล็อกอินอยู่ ถ้าเป็น null แปลว่ายังไม่ได้เข้าสู่ระบบ
  // API (SSO): ตอนเปิดเว็บ และตอนที่ SSO ส่งผู้ใช้กลับมา ให้ถาม backend ว่าใครล็อกอินอยู่
  // ถ้ามีให้ใส่ข้อมูลใน student ถ้าไม่มีให้เป็น null ตอนนี้รีเฟรชหน้าแล้วสถานะจะหาย
  const [student, setStudent] = useState<Student | null>(null)

  // API (SSO): จุดเริ่มเข้าสู่ระบบด้วย SSO ของมหาวิทยาลัย ตอนนี้ใช้ข้อมูลตัวอย่างไปก่อน
  // 1. เปลี่ยน 2 บรรทัดข้างล่างเป็นพาผู้ใช้ไปหน้า SSO ของ KMUTT (ใช้ลิงก์จาก backend)
  // 2. ล็อกอินเสร็จ SSO ส่งผู้ใช้กลับมา แล้ว backend เป็นคนตรวจสอบกับ SSO
  // 3. หน้าเว็บขอข้อมูลผู้ใช้จาก backend: ชื่อ และรหัสนักศึกษา (รูปแบบดูที่ types/user.ts)
  // ถ้าล็อกอินไม่สำเร็จ หรือไม่ใช่นักศึกษา มจธ. ต้องได้สถานะกลับมาเพื่อแจ้งผู้ใช้ (ยังไม่มีดีไซน์)
  const login = () => {
    setStudent(sampleStudent)
    setActivePage('home')
  }

  // API (SSO): ให้แจ้ง backend ว่าออกจากระบบด้วย และตกลงกันว่าต้องออกจาก SSO ของมหาวิทยาลัยด้วยไหม
  const logout = () => {
    setStudent(null)
    setActivePage('login')
  }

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
        student={student}
        onLogout={logout}
      />
      {/* พื้นที่เนื้อหาของแต่ละหน้า และดัน footer ลงไปล่างสุด ตอนนี้มีหน้าคลังวิชาเรียนและหน้าเข้าสู่ระบบ */}
      <main className="flex flex-1 flex-col">
        {activePage === 'catalog' && <CourseSearchPage />}
        {activePage === 'login' && <LoginPage onLogin={login} />}
        {activePage === 'recommend' && <RecommendPage />}
        {activePage === 'documents' && <DocumentsPage />}
      </main>
      {/* หน้าเข้าสู่ระบบไม่มี footer ตามดีไซน์ */}
      {activePage !== 'login' && <Footer onNavigate={navigateFromFooter} />}
    </div>
  )
}

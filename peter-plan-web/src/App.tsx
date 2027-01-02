import { useEffect, useState } from 'react'
import { Navigate, Route, Routes, useLocation, useMatch, useNavigate, useNavigationType } from 'react-router'
import Footer from './components/footer/Footer.tsx'
import RecommendPage from './pages/RecommendPage.tsx'
import Navbar from './components/Navbar.tsx'
import { sampleAnnouncements } from './features/notifications/announcements.ts'
import { sampleSavedCodes } from './features/courses/sampleCourses.ts'
import { sampleStudent } from './features/profile/sampleStudent.ts'
import { PATHS } from './paths.ts'
import DocumentsPage from './pages/DocumentsPage.tsx'
import CourseDetailPage from './pages/CourseDetailPage.tsx'
import CourseSearchPage from './pages/CourseSearchPage.tsx'
import LoginPage from './pages/LoginPage.tsx'
import LandingPage from './pages/LandingPage.tsx'
import type { Student } from './types/user.ts'

// จุดรวมของหน้าเว็บ: ดูจาก URL ว่าต้องแสดงหน้าไหน (รายชื่อ URL อยู่ที่ paths.ts)
export default function App() {
  const navigate = useNavigate()
  const location = useLocation()
  const navigationType = useNavigationType()
  const isLoginPage = useMatch(PATHS.login) !== null
  // ผู้ใช้ที่ล็อกอินอยู่ ถ้าเป็น null แปลว่ายังไม่ได้เข้าสู่ระบบ
  // API (SSO): ตอนเปิดเว็บ และตอนที่ SSO ส่งผู้ใช้กลับมา ให้ถาม backend ว่าใครล็อกอินอยู่
  // ถ้ามีให้ใส่ข้อมูลใน student ถ้าไม่มีให้เป็น null ตอนนี้รีเฟรชหน้าแล้วสถานะจะหาย
  const [student, setStudent] = useState<Student | null>(null)

  // รหัสวิชาที่บันทึกไว้ เก็บที่นี่เพราะหน้าคลังและหน้ารายละเอียดวิชาใช้ร่วมกัน
  // API: ดึงรายการของผู้ใช้ที่ล็อกอินอยู่ ตอนนี้เป็นข้อมูลตัวอย่าง และรีเฟรชแล้วจะกลับเป็นค่าเดิม
  const [savedCodes, setSavedCodes] = useState(sampleSavedCodes)

  // บันทึก หรือเอาออกถ้าบันทึกไว้แล้ว
  // API: ส่งรหัสวิชาไปให้ backend บันทึกหรือลบด้วย
  const toggleSaved = (code: string) =>
    setSavedCodes((codes) => (codes.includes(code) ? codes.filter((item) => item !== code) : [...codes, code]))

  // API (SSO): จุดเริ่มเข้าสู่ระบบด้วย SSO ของมหาวิทยาลัย ตอนนี้ใช้ข้อมูลตัวอย่างไปก่อน
  // 1. เปลี่ยนบรรทัดข้างล่างเป็นพาผู้ใช้ไปหน้า SSO ของ KMUTT (ใช้ลิงก์จาก backend)
  // 2. ล็อกอินเสร็จ SSO ส่งผู้ใช้กลับมา แล้ว backend เป็นคนตรวจสอบกับ SSO
  // 3. หน้าเว็บขอข้อมูลผู้ใช้จาก backend: ชื่อ และรหัสนักศึกษา (รูปแบบดูที่ types/user.ts)
  // ถ้าล็อกอินไม่สำเร็จ หรือไม่ใช่นักศึกษา มจธ. ต้องได้สถานะกลับมาเพื่อแจ้งผู้ใช้ (ยังไม่มีดีไซน์)
  const login = () => {
    // พอมี student แล้ว Route ของหน้า login ด้านล่างจะพาไปหน้าแรกเอง
    setStudent(sampleStudent)
  }

  // API (SSO): ให้แจ้ง backend ว่าออกจากระบบด้วย และตกลงกันว่าต้องออกจาก SSO ของมหาวิทยาลัยด้วยไหม
  const logout = () => {
    setStudent(null)
    navigate(PATHS.login)
  }

  // กดลิงก์ไปหน้าใหม่แล้วเริ่มที่บนสุดของหน้า
  // POP = กดย้อนกลับ/ไปข้างหน้า หรือรีเฟรช ปล่อยให้เบราว์เซอร์จำตำแหน่งเดิมเอง
  // keepScroll = แค่เปลี่ยนตัวกรองหรือแท็บในหน้าเดิม ไม่ต้องเลื่อน
  useEffect(() => {
    if (navigationType !== 'POP' && !location.state?.keepScroll) window.scrollTo(0, 0)
  }, [location, navigationType])

  // ลิงก์ที่มี # เช่น /recommend#explore-heading ให้เลื่อนไปที่ส่วนนั้นของหน้า (id ตรงกับข้อความหลัง #)
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView()
  }, [location])

  return (
    <div className="flex min-h-screen flex-col bg-white font-sans">
      <Navbar announcements={sampleAnnouncements} student={student} onLogout={logout} />
      {/* พื้นที่เนื้อหาของแต่ละหน้า และดัน footer ลงไปล่างสุด */}
      <main className="flex flex-1 flex-col">
        {/* 1 Route = 1 หน้า: path คือ URL, element คือหน้าที่จะแสดง */}
        <Routes>
          <Route path={PATHS.home} element={<LandingPage />} />
          {/* หน้าวางแผนตารางเรียนยังไม่ได้ทำ มีหน้าแล้วให้เปลี่ยน null เป็นหน้านั้น */}
          <Route path={PATHS.planner} element={null} />
          <Route path={PATHS.recommend} element={<RecommendPage />} />
          <Route path={PATHS.catalog} element={<CourseSearchPage savedCodes={savedCodes} onToggleSaved={toggleSaved} />} />
          <Route path={PATHS.courseDetail} element={<CourseDetailPage savedCodes={savedCodes} onToggleSaved={toggleSaved} />} />
          <Route path={PATHS.documents} element={<DocumentsPage />} />
          {/* เข้าสู่ระบบแล้วไม่ต้องเห็นหน้านี้อีก จึงพาไปหน้าแรก (replace = กดย้อนกลับแล้วไม่วนมาหน้านี้) */}
          <Route path={PATHS.login} element={student ? <Navigate to={PATHS.home} replace /> : <LoginPage onLogin={login} />} />
          {/* URL ที่ไม่มีในเว็บ พากลับหน้าแรก */}
          <Route path="*" element={<Navigate to={PATHS.home} replace />} />
        </Routes>
      </main>
      {/* หน้าเข้าสู่ระบบไม่มี footer ตามดีไซน์ */}
      {!isLoginPage && <Footer />}
    </div>
  )
}

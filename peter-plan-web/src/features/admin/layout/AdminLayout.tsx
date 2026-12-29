import { Outlet } from 'react-router'
import AdminMobileNav from './AdminMobileNav.tsx'
import AdminSidebar from './AdminSidebar.tsx'

// โครงของทุกหน้าผู้ดูแล: เมนู (จอกว้างอยู่ซ้าย จอแคบเป็นแฮมเบอร์เกอร์ด้านบน) + เนื้อหาของ route ปัจจุบัน (Outlet)
export default function AdminLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-page font-sans text-heading lg:flex-row">
      <AdminMobileNav />
      <AdminSidebar />
      <main className="min-w-0 flex-1 px-4 pt-6 pb-10 lg:px-[45px] lg:pt-[42px]">
        <div className="max-w-[1008px]">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

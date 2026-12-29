import { Navigate, Route, Routes } from 'react-router'
import AdminBannersPage from '../../../pages/admin/AdminBannersPage.tsx'
import AdminNewsPage from '../../../pages/admin/AdminNewsPage.tsx'
import AdminReviewsPage from '../../../pages/admin/AdminReviewsPage.tsx'
import AdminLayout from './AdminLayout.tsx'

// เส้นทางทั้งหมดใต้ /admin
// API (SSO): ต้องตรวจสิทธิ์ก่อนแสดงหน้าเหล่านี้ (ตอนนี้ใครพิมพ์ URL ก็เข้าได้)
// และ backend ต้องตรวจสิทธิ์ผู้ดูแลทุกคำขอด้วย
export default function AdminRoutes() {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route index element={<Navigate to="news" replace />} />
        <Route path="news" element={<AdminNewsPage />} />
        <Route path="banners" element={<AdminBannersPage />} />
        <Route path="reviews" element={<AdminReviewsPage />} />
        <Route path="*" element={<Navigate to="/admin/news" replace />} />
      </Route>
    </Routes>
  )
}

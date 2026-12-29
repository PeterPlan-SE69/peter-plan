import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router'
import './index.css'
import App from './App.tsx'
import AdminRoutes from './features/admin/layout/AdminRoutes.tsx'

// /admin/* คือหน้าผู้ดูแล (มีเมนูของตัวเอง) ที่เหลือคือหน้าเว็บของนักศึกษา
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/admin/*" element={<AdminRoutes />} />
        <Route path="*" element={<App />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)

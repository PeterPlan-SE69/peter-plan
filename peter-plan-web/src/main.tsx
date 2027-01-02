import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* ครอบทั้งเว็บ เพื่อให้ทุกหน้าใช้ระบบ URL ของ React Router ได้ */}
    {/* useTransitions={false}: ให้หน้าเปลี่ยนตาม URL ทันที ไม่งั้นช่องติ๊กในตัวกรองจะตอบสนองช้า */}
    <BrowserRouter useTransitions={false}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)

// URL ของทุกหน้าในเว็บ อยากเปลี่ยน URL หรือเพิ่มหน้าใหม่ให้แก้ตรงนี้ แล้วไปเพิ่ม Route ใน App.tsx
export const PATHS = {
  home: '/',
  recommend: '/recommend',
  catalog: '/courses',
  // :code คือรหัสวิชา เช่น /courses/CSS335
  courseDetail: '/courses/:code',
  // วิชาที่บันทึกไว้ เปิดจากเมนูโปรไฟล์ (รายการของฉัน)
  saved: '/saved',
  planner: '/planner',
  documents: '/documents',
  login: '/login',
} as const

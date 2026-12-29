import bellIcon from '../../../assets/icons/admin/bell.svg'
import commentIcon from '../../../assets/icons/admin/comment.svg'
import imageIcon from '../../../assets/icons/admin/image.svg'

// เมนูของหน้าผู้ดูแล เพิ่มหน้าใหม่ให้เพิ่มที่นี่ และเพิ่ม route ใน AdminRoutes.tsx
export const ADMIN_NAV_ITEMS = [
  { path: '/admin/news', label: 'โพสต์ข่าวสาร', icon: bellIcon, iconClass: 'mx-px h-6 w-[22px]' },
  { path: '/admin/banners', label: 'ประกาศหน้าแรก', icon: imageIcon, iconClass: 'size-6' },
  { path: '/admin/reviews', label: 'จัดการรีวิว', icon: commentIcon, iconClass: 'size-6' },
]

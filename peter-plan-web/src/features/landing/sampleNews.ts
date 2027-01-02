import environmentDayImage from '../../assets/images/news/environment-day.jpg'
import halloweenImage from '../../assets/images/news/halloween.jpg'
import qsRankingImage from '../../assets/images/news/qs-ranking.jpg'
import type { NewsItem } from '../../types/news.ts'

// ข่าวตัวอย่าง 3 รายการแรกมาจากภาพดีไซน์ ที่เหลือไว้ลองกดดูข่าวสารทั้งหมด
// API: ดึงรายการข่าวจาก backend แทนไฟล์นี้ เรียงจากใหม่ไปเก่า รูปแบบข้อมูลดูที่ types/news.ts
// ข่าวมาจากระบบแอดมิน: แอดมินเพิ่ม แก้ หรือลบข่าวที่ระบบนั้น backend เก็บไว้ แล้วหน้านี้แค่ดึงมาแสดง
export const sampleNews: NewsItem[] = [
  { id: 'halloween', title: 'Happy Halloween!', image: halloweenImage },
  { id: 'qs-ranking', title: 'การจัดอันดับ QS Asia University Rankings 2027 พระจอมเกล้าธนบุรี', image: qsRankingImage },
  { id: 'environment-day', title: 'World Environment Day 5 June', image: environmentDayImage },
  { id: 'add-drop', title: 'ประกาศวันเพิ่ม-ลด เปลี่ยนกลุ่ม' },
  { id: 'withdraw', title: 'ประกาศวันลดรายวิชาปกติ' },
  { id: 'sample', title: 'ข่าวตัวอย่าง' },
]

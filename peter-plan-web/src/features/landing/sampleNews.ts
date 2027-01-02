import environmentDayImage from '../../assets/images/news/environment-day.jpg'
import halloweenImage from '../../assets/images/news/halloween.jpg'
import qsRankingImage from '../../assets/images/news/qs-ranking.jpg'
import type { NewsItem } from '../../types/news.ts'

// ข่าวตัวอย่าง 3 รายการตามภาพดีไซน์
// API: ดึงรูปข่าวที่ถึงเวลาแสดงจาก backend แทนไฟล์นี้ รูปแบบข้อมูลดูที่ types/news.ts
// แอดมินเป็นคนเพิ่มข่าวในหน้าผู้ดูแล (ฟอร์ม "เพิ่มภาพประกาศ") backend เก็บไว้ แล้วหน้านี้แค่ดึงมาแสดง
// แอดมินใส่ลิงก์ปลายทางของรูปได้ด้วย ตอนนี้ยังไม่ได้ใช้ รูปจึงยังกดไม่ได้
export const sampleNews: NewsItem[] = [
  { id: 'halloween', title: 'Happy Halloween!', image: halloweenImage },
  { id: 'qs-ranking', title: 'การจัดอันดับ QS Asia University Rankings 2027 พระจอมเกล้าธนบุรี', image: qsRankingImage },
  { id: 'environment-day', title: 'World Environment Day 5 June', image: environmentDayImage },
]

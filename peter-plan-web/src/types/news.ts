// ข่าวหรือประกาศ 1 รายการในหน้าแรก
export interface NewsItem {
  id: string
  // หัวข้อข่าว ใช้เป็นคำอธิบายรูปด้วย
  title: string
  // รูปข่าว (URL)
  image: string
}

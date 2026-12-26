import type { ExploreCategory, RecommendedCourse } from '../../types/recommendation.ts'

// ข้อมูลตัวอย่างสำหรับจัดหน้าระหว่างรอ API คำแนะนำและข้อมูลวิชาจริง
export const sampleRecommendations: RecommendedCourse[] = [
  {
    code: 'LNG 211', name: 'ภาษาอังกฤษเพื่อการนำเสนอ', credits: 3, category: 'วิชาเสรี', subject: 'ภาษา',
    reason: 'ต่อยอดจากภาษาอังกฤษเพื่อการสื่อสารที่คุณบันทึก ฝึกพูดนำเสนอเป็นภาษาอังกฤษ และเป็นวิชาเสรีที่คุณยังขาด 3 หน่วยกิต',
    rating: 4.5, reviewCount: 48, tags: ['เติมวิชาเสรี', 'ไม่ชนตาราง'],
  },
  {
    code: 'INT 202', name: 'การวิจัยและทดสอบกับผู้ใช้', credits: 3, category: 'วิชาเลือก', subject: 'ออกแบบ',
    reason: 'ใกล้กับการออกแบบประสบการณ์ผู้ใช้ที่คุณบันทึก และเป็นวิชาเลือกที่ยังขาด',
    rating: 4.6, reviewCount: 32, tags: ['เติมวิชาเลือก', 'ไม่ชนตาราง'],
  },
  {
    code: 'CPE 281', name: 'วิทยาการข้อมูลเบื้องต้น', credits: 3, category: 'วิชาเลือก', subject: 'โปรแกรม',
    reason: 'ต่อยอดจากการเขียนโปรแกรมเบื้องต้นที่คุณบันทึก มีรีวิว 2 รายการ ควรใช้ประกอบการตัดสินใจอย่างระมัดระวัง',
    rating: 4.8, reviewCount: 2, tags: ['เติมวิชาเลือก', 'ไม่ชนตาราง'],
  },
  {
    code: 'DES 230', name: 'การออกแบบสื่อดิจิทัล', credits: 3, category: 'วิชาเลือก', subject: 'ออกแบบ',
    reason: 'ใกล้กับความสนใจด้านการออกแบบของคุณ ยังมีข้อมูลรีวิวไม่เพียงพอ ควรตรวจสอบรายละเอียดก่อนลงทะเบียน',
    rating: null, reviewCount: 0, tags: ['เติมวิชาเลือก'],
  },
  {
    code: 'CSS 335', name: 'วิศวกรรมซอฟต์แวร์', credits: 3, category: 'วิชาเฉพาะ', subject: 'คอมพิวเตอร์',
    reason: 'ต่อยอดพื้นฐานคอมพิวเตอร์สู่การออกแบบและพัฒนาซอฟต์แวร์',
    rating: 4.7, reviewCount: 3, tags: [],
  },
  {
    code: 'IT 103', name: 'ฐานข้อมูลเบื้องต้น', credits: 3, category: 'วิชาเฉพาะ', subject: 'คอมพิวเตอร์',
    reason: 'เรียนรู้การออกแบบฐานข้อมูลและการใช้ SQL เบื้องต้น',
    rating: 4.7, reviewCount: 3, tags: [],
  },
  {
    code: 'GEN 111', name: 'มนุษย์กับการดำเนินชีวิตอย่างมีจริยธรรม', credits: 3, category: 'ศึกษาทั่วไป', subject: 'สังคม',
    reason: 'เรียนรู้การใช้เหตุผลและการอยู่ร่วมกันในสังคม',
    rating: 4.4, reviewCount: 12, tags: [],
  },
  {
    code: 'JPN 101', name: 'ภาษาญี่ปุ่นเบื้องต้น', credits: 3, category: 'วิชาเสรี', subject: 'ภาษา',
    reason: 'เริ่มต้นเรียนรู้ภาษาญี่ปุ่นสำหรับผู้ไม่มีพื้นฐาน',
    rating: 4.6, reviewCount: 8, tags: [],
  },
]

// ชุดข้อมูลในแต่ละหมวดอ้างรหัสวิชาจากรายการเดียวกัน เพื่อไม่ต้องทำสำเนาข้อมูล
export const sampleExploreCategories: ExploreCategory[] = [
  { id: 'top', label: 'รีวิวสูงสุด', description: 'คะแนนเฉลี่ยสูง พิจารณาร่วมกับจำนวนผู้รีวิว', courseCodes: ['CPE 281', 'CSS 335', 'IT 103', 'INT 202', 'LNG 211'] },
  { id: 'gen', label: 'ที่สุดของวิชา GEN', description: 'วิชาทั่วไปที่น่าสนใจ', courseCodes: ['GEN 111'] },
  { id: 'english', label: 'ที่สุดของวิชาภาษาอังกฤษ', description: 'วิชาภาษาอังกฤษที่น่าสนใจ', courseCodes: ['LNG 211'] },
  { id: 'language', label: 'ภาษาที่ 3 ที่สำคัญ!', description: 'ตัวอย่างวิชาภาษาที่สาม', courseCodes: ['JPN 101'] },
]

export const sampleRelatedSource = { code: 'CSS 111', name: 'สำรวจวิทยาการคอมพิวเตอร์' }
export const sampleRelatedCourseCodes = ['CSS 335', 'IT 103', 'CPE 281']

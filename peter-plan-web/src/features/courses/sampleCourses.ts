import type { CatalogCourse, CourseSection } from '../../types/course.ts'

// ชื่อกลุ่มที่ใช้ในหน้าวิชาที่บันทึกไว้
const SCIENCE = 'คณะวิทยาศาสตร์'
const GEN = 'GEN'

// เซคตัวอย่างตามภาพดีไซน์ ทั้ง 3 เซคต่างกันแค่เลขเซค
// API: เปลี่ยนเป็นเซคที่เปิดสอนจริงของแต่ละวิชาในเทอมนั้น
const sampleSections: CourseSection[] = [1, 2, 3].map((number) => ({
  number,
  capacity: 27,
  day: 'พฤหัสบดี',
  time: '9:30–12:30',
  room: '402',
  teacher: 'อาจารย์สมชาย นักวิทยาการ',
}))

// ข้อมูลตัวอย่าง (mock data) ตามภาพดีไซน์
// API: เปลี่ยนเป็นรายวิชาจริงจาก backend รูปแบบข้อมูลดูที่ types/course.ts
export const sampleCourses: CatalogCourse[] = [
  { code: 'GEN111', name: 'Man and Ethics of Living', credits: 3, type: 'required', group: GEN },
  { code: 'GEN2xx', name: 'The Philosophy of Sufficiency Economy', credits: 3, type: 'required', group: GEN },
  { code: 'GEN3xx', name: 'Mind Development through Buddhism for a Fulfilling Life', credits: 3, type: 'required', group: GEN },
  { code: 'GEN4xx', name: 'Ethics in Science-based Society', credits: 3, type: 'required', group: GEN },
  { code: 'CSS111', name: 'การสำรวจวิทยาการคอมพิวเตอร์', credits: 3, type: 'required', group: SCIENCE, prerequisites: [] },
  { code: 'CSS112', name: 'การเขียนโปรแกรมคอมพิวเตอร์', credits: 3, type: 'required', group: SCIENCE, prerequisites: [] },
  { code: 'CSS222', name: 'ระบบฐานข้อมูล', credits: 3, type: 'required', group: SCIENCE, prerequisites: ['CSS111'] },
  { code: 'CSS324', name: 'Network computing', credits: 3, type: 'required', group: SCIENCE },
  {
    code: 'CSS335',
    name: 'Software Engineering I',
    nameTh: 'วิศวกรรมซอฟต์แวร์ 1',
    credits: 3,
    type: 'required',
    group: SCIENCE,
    description:
      'ศึกษาเกี่ยวกับหลักการพื้นฐานของวิศวกรรมซอฟต์แวร์ วงจรการพัฒนาซอฟต์แวร์ (Software Development Life Cycle: SDLC) การวิเคราะห์และออกแบบระบบ การจัดการโครงการซอฟต์แวร์ รวมถึงกระบวนการสร้างซอฟต์แวร์ที่มีคุณภาพและเป็นระบบ มีวิชาต่อเนื่อง/คู่ขนานที่เกี่ยวข้องในหลักสูตร: CSS 336 วิศวกรรมซอฟต์แวร์ 2 (Software Engineering II)',
    prerequisites: ['CSS222', 'CSS112'],
    sections: sampleSections,
  },
  { code: 'CSS336', name: 'Software Engineering II', nameTh: 'วิศวกรรมซอฟต์แวร์ 2', credits: 3, type: 'required', group: SCIENCE },
  { code: 'CSS342', name: 'Data science and data engineering', credits: 3, type: 'required', group: SCIENCE },
  // 2 รายการนี้เป็นช่องให้เลือกวิชาเอง ไม่ใช่วิชาจริง
  { code: 'CSS3xx', name: 'วิชาในกลุ่มวิชาเลือก', credits: 3, type: 'elective', group: SCIENCE, isSlot: true },
  { code: 'XXXxxx', name: 'วิชาเลือกเสรี', credits: 3, type: 'free', group: 'วิชาเสรี', isSlot: true },
]

// วิชาที่บันทึกไว้ตอนเปิดเว็บ (ตามภาพดีไซน์)
// API: เปลี่ยนเป็นรายการที่ผู้ใช้คนนี้บันทึกไว้จริง
export const sampleSavedCodes = ['CSS342', 'CSS335', 'GEN111']

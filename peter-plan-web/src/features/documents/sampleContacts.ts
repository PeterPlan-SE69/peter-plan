import type { Contact, ContactGroup } from '../../types/document.ts'

// ผู้ติดต่อ 1 แถว: เบอร์ ชื่อคน และลิงก์ไฟล์ยังเป็นค่าสมมติ จนกว่าจะมีข้อมูลจริง
const contact = (faculty: string, department?: string): Contact => ({
  faculty,
  department,
  phone: '0xx-xxx-xxxx',
  person: 'ชื่อ นามสกุล',
  files: [{ name: 'file.pdf', url: '#' }],
})

// การ์ด 1 ใบต่อ 1 คณะ ใส่รายชื่อภาคถ้ามี ถ้าไม่ใส่จะมีแถวเดียวเป็นของคณะ
const faculty = (id: string, name: string, departments?: string[]): ContactGroup => ({
  id,
  contacts: departments ? departments.map((department) => contact(name, department)) : [contact(name)],
})

// คณะทั้งหมดของ มจธ. ใส่คำว่า "ภาค" นำหน้าชื่อภาคเอง
export const SAMPLE_CONTACT_GROUPS: ContactGroup[] = [
  faculty('engineering', 'วิศวกรรมศาสตร์', [
    'ภาควิศวกรรมเคมี',
    'ภาควิศวกรรมโยธา',
    'ภาควิศวกรรมคอมพิวเตอร์',
    'ภาควิศวกรรมระบบควบคุมและเครื่องมือวัด',
    'ภาควิศวกรรมไฟฟ้า',
    'ภาควิศวกรรมอิเล็กทรอนิกส์และโทรคมนาคม',
    'ภาควิศวกรรมสิ่งแวดล้อม',
    'ภาควิศวกรรมเครื่องกล',
    'ภาควิศวกรรมการผลิต',
    'ภาควิศวกรรมเครื่องมือและวัสดุ',
    'ภาควิศวกรรมอาหาร',
    'ภาควิศวกรรมชีวภาพ',
  ]),
  faculty('science', 'วิทยาศาสตร์', ['ภาคคณิตศาสตร์', 'ภาคจุลชีววิทยา', 'ภาคเคมี', 'ภาคฟิสิกส์']),
  faculty('industrial-education', 'ครุศาสตร์อุตสาหกรรมและเทคโนโลยี'),
  faculty('information-technology', 'เทคโนโลยีสารสนเทศ'),
  faculty('architecture', 'สถาปัตยกรรมศาสตร์และการออกแบบ'),
  faculty('energy', 'พลังงานสิ่งแวดล้อมและวัสดุ'),
  faculty('liberal-arts', 'ศิลปศาสตร์'),
  faculty('bioresources', 'ทรัพยากรชีวภาพและเทคโนโลยี'),
]

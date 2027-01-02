import type { Faculty, Major } from '../../types/faculty.ts'

// สร้างสาขา 1 สาขา
const major = (id: string, name: string): Major => ({ id, name })

// คณะ ภาควิชา และสาขาทั้งหมดใน dropdown
// คณะที่ไม่มีภาควิชาให้ใส่ majors แทน departments
// API: ถ้า backend มีข้อมูลนี้ ให้ดึงมาแทนไฟล์นี้ รูปแบบดูที่ types/faculty.ts
export const sampleFaculties: Faculty[] = [
  {
    id: 'engineering',
    name: 'วิศวกรรมศาสตร์',
    departments: [
      { id: 'cpe', name: 'วิศวกรรมคอมพิวเตอร์', majors: [major('computer-eng', 'วิศวกรรมคอมพิวเตอร์ (ไทย / นานาชาติ)'), major('health-data', 'วิทยาศาสตร์ข้อมูลสุขภาพ (Health Data Science)')] },
      { id: 'che', name: 'วิศวกรรมเคมี', majors: [major('chemical-eng', 'วิศวกรรมเคมี (ไทย / นานาชาติ)')] },
      { id: 'me', name: 'วิศวกรรมเครื่องกล', majors: [major('mechanical-eng', 'วิศวกรรมเครื่องกล'), major('automotive-eng', 'วิศวกรรมยานยนต์')] },
      { id: 'ee', name: 'วิศวกรรมไฟฟ้า', majors: [major('electrical-eng', 'วิศวกรรมไฟฟ้า'), major('power-electronics', 'วิศวกรรมไฟฟ้า (ระบบไฟฟ้า อิเล็กทรอนิกส์ และพลังงาน)')] },
      { id: 'ce', name: 'วิศวกรรมโยธา', majors: [major('civil-eng', 'วิศวกรรมโยธา (ไทย / นานาชาติ)')] },
      { id: 'inc', name: 'วิศวกรรมระบบควบคุมและเครื่องมือวัด', majors: [major('control-eng', 'วิศวกรรมระบบควบคุมและเครื่องมือวัด'), major('automation-eng', 'วิศวกรรมอัตโนมัติ (นานาชาติ)')] },
      { id: 'env', name: 'วิศวกรรมสิ่งแวดล้อม', majors: [major('environmental-eng', 'วิศวกรรมสิ่งแวดล้อม (ไทย / นานาชาติ)')] },
      { id: 'tme', name: 'วิศวกรรมเครื่องมือและวัสดุ', majors: [major('materials-eng', 'วิศวกรรมวัสดุ'), major('smart-manufacturing', 'วิศวกรรมการผลิตอัจฉริยะและเครื่องมือขั้นสูง'), major('automotive-aircraft-parts', 'วิศวกรรมการผลิตชิ้นส่วนยานยนต์และอากาศยานสมัยใหม่')] },
      { id: 'pe', name: 'วิศวกรรมอุตสาหการ', majors: [major('industrial-eng', 'วิศวกรรมอุตสาหการ'), major('mechatronics', 'วิศวกรรมเมคคาทรอนิกส์')] },
      { id: 'ene', name: 'วิศวกรรมอิเล็กทรอนิกส์และโทรคมนาคม', majors: [major('communication-electronics', 'วิศวกรรมไฟฟ้าสื่อสารและอิเล็กทรอนิกส์'), major('electronics-information', 'วิศวกรรมอิเล็กทรอนิกส์และสารสนเทศสื่อสาร (นานาชาติ)')] },
      { id: 'fe', name: 'วิศวกรรมอาหาร', majors: [major('food-eng', 'วิศวกรรมอาหาร')] },
      { id: 'bio', name: 'วิศวกรรมชีวภาพ', majors: [major('biological-eng', 'วิศวกรรมชีวภาพ')] },
    ],
  },
  {
    id: 'science',
    name: 'วิทยาศาสตร์',
    departments: [
      { id: 'mathematics', name: 'คณิตศาสตร์', majors: [major('math', 'คณิตศาสตร์'), major('applied-cs', 'วิทยาการคอมพิวเตอร์ประยุกต์'), major('statistics', 'สถิติและวิทยาการข้อมูล')] },
      { id: 'chemistry', name: 'เคมี', majors: [major('chem', 'เคมี'), major('industrial-chem', 'เคมีอุตสาหกรรม'), major('beauty-chem', 'เคมีเพื่อความงามและสุขภาพ')] },
      { id: 'physics', name: 'ฟิสิกส์', majors: [major('industrial-physics', 'ฟิสิกส์อุตสาหกรรม'), major('medical-physics', 'ฟิสิกส์วัสดุและเครื่องมือทางการแพทย์'), major('theoretical-physics', 'ฟิสิกส์เชิงทฤษฎีและการวิเคราะห์ข้อมูล')] },
      { id: 'microbiology', name: 'จุลชีววิทยา', majors: [major('microbio', 'จุลชีววิทยา'), major('food-science', 'วิทยาศาสตร์และเทคโนโลยีการอาหาร')] },
    ],
  },
  {
    id: 'industrial-education',
    name: 'ครุศาสตร์อุตสาหกรรมและเทคโนโลยี',
    departments: [
      { id: 'edu-civil', name: 'ครุศาสตร์โยธา', majors: [major('civil-edu', 'วิศวกรรมโยธา (ค.อ.บ. 5 ปี)')] },
      { id: 'edu-mechanical', name: 'ครุศาสตร์เครื่องกล', majors: [major('mechanical-edu', 'วิศวกรรมเครื่องกล (ค.อ.บ. 5 ปี)')] },
      { id: 'edu-electrical', name: 'ครุศาสตร์ไฟฟ้า', majors: [major('electrical-edu', 'วิศวกรรมไฟฟ้า (ค.อ.บ. 5 ปี)')] },
      { id: 'edu-production', name: 'ครุศาสตร์อุตสาหการ', majors: [major('industrial-edu', 'วิศวกรรมอุตสาหการ (ค.อ.บ. 5 ปี)'), major('industrial-tech', 'เทคโนโลยีอุตสาหกรรม (ทล.บ.)')] },
      { id: 'printing', name: 'เทคโนโลยีการพิมพ์และบรรจุภัณฑ์', majors: [major('packaging-printing', 'เทคโนโลยีบรรจุภัณฑ์และการพิมพ์')] },
      { id: 'computer-it', name: 'คอมพิวเตอร์และเทคโนโลยีสารสนเทศ', majors: [major('cs-multimedia', 'วิทยาการคอมพิวเตอร์ประยุกต์-มัลติมีเดีย')] },
      { id: 'edu-technology', name: 'เทคโนโลยีและสื่อสารการศึกษา', majors: [major('digital-edu-media', 'เทคโนโลยีดิจิทัลทางการศึกษาและสื่อสารมวลชน')] },
    ],
  },
  {
    id: 'sit',
    name: 'เทคโนโลยีสารสนเทศ (SIT)',
    majors: [major('it', 'เทคโนโลยีสารสนเทศ (IT)'), major('cs', 'วิทยาการคอมพิวเตอร์ (CS - ภาษาอังกฤษ)'), major('dsi', 'นวัตกรรมบริการดิจิทัล (DSI)')],
  },
  {
    id: 'architecture',
    name: 'สถาปัตยกรรมศาสตร์และการออกแบบ (SoA+D - นานาชาติ)',
    majors: [major('architecture', 'สถาปัตยกรรม'), major('interior', 'สถาปัตยกรรมภายใน'), major('design-innovation', 'นวัตกรรมการออกแบบ'), major('communication-design', 'ออกแบบนิเทศศิลป์'), major('landscape', 'ภูมิสถาปัตยกรรม'), major('midi', 'การบูรณาการการออกแบบด้วยพหุปัญญา (MIDI)')],
  },
  { id: 'bioresources', name: 'ทรัพยากรชีวภาพและเทคโนโลยี', majors: [major('bioresources-tech', 'ทรัพยากรชีวภาพและเทคโนโลยี')] },
  // ศิลปศาสตร์ยังไม่มีข้อมูลภาควิชาและสาขา
  { id: 'liberal-arts', name: 'ศิลปศาสตร์', majors: [] },
  {
    id: 'media',
    name: 'โครงการร่วมบริหารหลักสูตรมีเดียอาตส์และเทคโนโลยีมีเดีย',
    majors: [major('media-arts', 'มีเดียอาตส์'), major('media-technology', 'เทคโนโลยีมีเดีย'), major('medical-science-media', 'มีเดียทางการแพทย์และวิทยาศาสตร์')],
  },
  { id: 'fibo', name: 'สถาบันวิทยาการหุ่นยนต์ภาคสนาม (FIBO)', majors: [major('robotics', 'วิศวกรรมหุ่นยนต์และระบบอัตโนมัติ')] },
  {
    id: 'multidisciplinary',
    name: 'วิทยาลัยสหวิทยาการ',
    majors: [major('science-technology', 'วิทยาศาสตร์และเทคโนโลยี'), major('intelligent-systems', 'วิศวกรรมระบบอัจฉริยะ (มจธ. ราชบุรี)'), major('digital-design', 'การออกแบบดิจิทัล / เทคโนโลยีแนวสร้างสรรค์ (นานาชาติ)')],
  },
]

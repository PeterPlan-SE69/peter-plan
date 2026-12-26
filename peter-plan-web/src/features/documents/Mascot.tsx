import largeAntennaLeft from '../../assets/icons/documents/mascot/antenna-left.svg'
import largeAntennaRight from '../../assets/icons/documents/mascot/antenna-right.svg'
import largeEyeLeft from '../../assets/icons/documents/mascot/eye-left.svg'
import largeEyeRight from '../../assets/icons/documents/mascot/eye-right.svg'
import largeHead from '../../assets/icons/documents/mascot/head.svg'
import largePupilLeft from '../../assets/icons/documents/mascot/pupil-left.svg'
import largePupilRight from '../../assets/icons/documents/mascot/pupil-right.svg'
import smallAntennaLeft from '../../assets/icons/documents/mascot-small/antenna-left.svg'
import smallAntennaRight from '../../assets/icons/documents/mascot-small/antenna-right.svg'
import smallEyeLeft from '../../assets/icons/documents/mascot-small/eye-left.svg'
import smallEyeRight from '../../assets/icons/documents/mascot-small/eye-right.svg'
import smallHead from '../../assets/icons/documents/mascot-small/head.svg'
import smallPupilLeft from '../../assets/icons/documents/mascot-small/pupil-left.svg'
import smallPupilRight from '../../assets/icons/documents/mascot-small/pupil-right.svg'

// ชิ้นส่วน 1 ชิ้นของตัวการ์ตูน: รูป และตำแหน่ง/ขนาดเป็น px ตาม Figma
interface Part {
  src: string
  left: number
  top: number
  width: number
  height: number
}

// ตัวใหญ่ (จอคอม) กล่องขนาด 178 x 121
const LARGE: Part[] = [
  { src: largeAntennaLeft, left: 29.4, top: 0.5, width: 43.9, height: 48.3 },
  { src: largeAntennaRight, left: 83.6, top: 0.2, width: 51.9, height: 60.6 },
  { src: largeHead, left: 0, top: 39.8, width: 178, height: 81.1 },
  { src: largeEyeLeft, left: 4.2, top: 77.1, width: 83, height: 43.9 },
  { src: largeEyeRight, left: 84.4, top: 77.1, width: 89.7, height: 43.9 },
  { src: largePupilLeft, left: 10.2, top: 90.3, width: 71.4, height: 30.7 },
  { src: largePupilRight, left: 90.3, top: 88.7, width: 77.1, height: 30.7 },
]

// ตัวเล็ก (มือถือ) กล่องขนาด 64 x 50
const SMALL: Part[] = [
  { src: smallAntennaLeft, left: 9.2, top: 0.3, width: 17.5, height: 20.6 },
  { src: smallAntennaRight, left: 29.3, top: 0, width: 20.2, height: 25.7 },
  { src: smallHead, left: 0, top: 17.1, width: 63.6, height: 32.3 },
  { src: smallEyeLeft, left: 1.5, top: 31.9, width: 29.7, height: 17.5 },
  { src: smallEyeRight, left: 30.2, top: 31.9, width: 32, height: 17.5 },
  { src: smallPupilLeft, left: 3.6, top: 37.2, width: 25.5, height: 12.2 },
  { src: smallPupilRight, left: 32.3, top: 36.5, width: 27.5, height: 12.2 },
]

// ตัวการ์ตูน ประกอบจากรูปย่อยหลายชิ้นวางซ้อนกัน ใส่ small เพื่อใช้ตัวเล็ก
export default function Mascot({ small = false }: { small?: boolean }) {
  const parts = small ? SMALL : LARGE
  return (
    <div aria-hidden="true" className={`relative shrink-0 ${small ? 'h-[50px] w-16' : 'h-[121px] w-[178px]'}`}>
      {parts.map((part) => (
        <img
          key={part.src}
          alt=""
          src={part.src}
          className="absolute"
          style={{ left: part.left, top: part.top, width: part.width, height: part.height }}
        />
      ))}
    </div>
  )
}

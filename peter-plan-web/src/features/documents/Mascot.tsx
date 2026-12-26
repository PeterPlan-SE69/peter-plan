import antennaLeft from '../../assets/icons/documents/mascot/antenna-left.svg'
import antennaRight from '../../assets/icons/documents/mascot/antenna-right.svg'
import eyeLeft from '../../assets/icons/documents/mascot/eye-left.svg'
import eyeRight from '../../assets/icons/documents/mascot/eye-right.svg'
import head from '../../assets/icons/documents/mascot/head.svg'
import pupilLeft from '../../assets/icons/documents/mascot/pupil-left.svg'
import pupilRight from '../../assets/icons/documents/mascot/pupil-right.svg'

// ตัวการ์ตูนที่โผล่หัวอยู่เหนือการ์ด ประกอบจากรูปย่อยหลายชิ้น วางซ้อนกันตามตำแหน่งใน Figma
export default function Mascot() {
  return (
    <div aria-hidden="true" className="relative h-[121px] w-[178px] shrink-0">
      <img alt="" src={antennaLeft} className="absolute top-[0.5px] left-[29.4px] h-[48.3px] w-[43.9px]" />
      <img alt="" src={antennaRight} className="absolute top-[0.2px] left-[83.6px] h-[60.6px] w-[51.9px]" />
      <img alt="" src={head} className="absolute top-[39.8px] left-0 h-[81.1px] w-[178px]" />
      <img alt="" src={eyeLeft} className="absolute top-[77.1px] left-[4.2px] h-[43.9px] w-[83px]" />
      <img alt="" src={eyeRight} className="absolute top-[77.1px] left-[84.4px] h-[43.9px] w-[89.7px]" />
      <img alt="" src={pupilLeft} className="absolute top-[90.3px] left-[10.2px] h-[30.7px] w-[71.4px]" />
      <img alt="" src={pupilRight} className="absolute top-[88.7px] left-[90.3px] h-[30.7px] w-[77.1px]" />
    </div>
  )
}

import categoryIcon from '../../assets/icons/recommend/category.svg'
import bookmarkIcon from '../../assets/icons/profile/bookmark.svg'
import Icon from './Icon.tsx'

const signals = [
  { title: 'วิชาที่คุณบันทึก', description: 'หาวิชาที่ต่อยอดหรือใกล้เคียงกัน', icon: bookmarkIcon },
  { title: 'หมวดที่ยังขาด', description: 'เติมหน่วยกิตที่ยังไม่ครบตามหลักสูตร', icon: categoryIcon },
  { title: 'รีวิวจากเพื่อน', description: 'คะแนนและจำนวนผู้รีวิวของแต่ละวิชา' },
]

export default function RecommendIntro() {
  return (
    <section className="rounded-[24px] bg-[#fdefe0] px-5 py-7 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:rounded-[28px] lg:px-12 lg:py-11" aria-labelledby="recommend-title">
      <div className="max-w-[780px]">
        <h1 id="recommend-title" className="text-2xl leading-[1.4] font-bold text-[#1f1b16] sm:text-3xl lg:text-4xl lg:leading-tight xl:text-5xl">
          แนะนำสำหรับ<span className="text-primary">คุณโดยเฉพาะ</span>
        </h1>
        <p className="mt-3 max-w-[720px] text-[15px] leading-6 text-[#4f4943] lg:mt-4 lg:text-base">
          AI เรียนรู้จากวิชาที่คุณบันทึก หมวดที่ยังขาด และรีวิวจากเพื่อน เพื่อหาวิชาที่ใช่สำหรับเทอมถัดไป
        </p>
        <p className="mt-2 text-sm text-[#72523e]">ข้อมูลตัวอย่าง ยังไม่ได้วิเคราะห์จากข้อมูลจริง</p>
      </div>
      <div className="mt-5 rounded-[18px] bg-white p-[18px] shadow-[0_10px_28px_#783d141a] lg:mt-0 lg:w-2/5 lg:max-w-[420px] lg:shrink-0 lg:p-6">
        <h2 className="font-bold text-[#1f1b16]">พิจารณาจากอะไรบ้าง</h2>
        <ul className="mt-4 space-y-3.5">
          {signals.map((signal) => (
            <li key={signal.title} className="flex items-start gap-3.5">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-[#cc4a12] text-xl text-white" aria-hidden="true">
                {signal.icon ? <Icon src={signal.icon} /> : '★'}
              </span>
              <div>
                <p className="text-[15px] leading-6 font-bold text-[#1f1b16]">{signal.title}</p>
                <p className="text-[13px] leading-5 text-[#5f5a54]">{signal.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

import { Link } from 'react-router'
import documentEditIcon from '../../assets/icons/landing/document-edit.svg'
import { PATHS } from '../../paths.ts'
import Icon from '../recommend/Icon.tsx'
import Arrow from './Arrow.tsx'
import { CONTAINER, SECTION_TITLE } from './layout.ts'

const CARDS = [
  {
    title: 'เอกสารคำร้อง',
    description: 'ค้นหาแบบฟอร์มและเอกสารที่เกี่ยวข้องกับการเรียน พร้อมเตรียมใช้ในขั้นตอนถัดไป',
    linkLabel: 'ดูเอกสารคำร้อง',
    path: PATHS.documents,
  },
  {
    // ข้อมูลติดต่อของแต่ละวิชาอยู่ในหน้ารายละเอียดวิชา จึงเริ่มจากค้นหาวิชาในคลังก่อน
    title: 'สำหรับนักศึกษาที่ต้องการติดต่อเรียนนอกภาค',
    description: 'ค้นหาวิชาที่ต้องการเรียนและดูเงื่อนไขการลง พร้อมกดช่องสำหรับนักศึกษานอกภาค',
    linkLabel: 'ติดต่อเรียนนอกภาค',
    path: PATHS.catalog,
  },
]

// เอกสารคำร้อง และการเรียนวิชานอกภาค
export default function DocumentsSection() {
  return (
    <section aria-labelledby="documents-title" className={`${CONTAINER} pt-12 pb-14 lg:pt-14 lg:pb-12`}>
      <h2 id="documents-title" className={SECTION_TITLE}>
        เรื่องเอกสารและการเรียนนอกภาค ก็เตรียมพร้อมได้
      </h2>
      <p className="mt-2 text-subtle lg:text-lg lg:text-ink">รวมทางไปต่อสำหรับขั้นตอนสำคัญ เพื่อให้คุณไม่ต้องเริ่มหาข้อมูลใหม่ทุกครั้ง</p>
      <ul className="mt-4 grid gap-4 lg:mt-9 lg:grid-cols-2">
        {CARDS.map((card) => (
          <li key={card.title}>
            <Link
              to={card.path}
              className="group flex h-full flex-col rounded-3xl border border-divider bg-surface p-5 focus-visible:outline-2 focus-visible:outline-primary motion-safe:transition hover:border-primary lg:min-h-[235px] lg:rounded-xl lg:border-transparent lg:bg-page lg:px-7 lg:py-6"
            >
              <h3 className="flex items-start gap-2.5 font-bold text-balance text-ink lg:items-center lg:gap-4 lg:text-[22px]">
                <Icon src={documentEditIcon} />
                {card.title}
              </h3>
              <p className="mt-1.5 max-w-[340px] text-sm leading-6 text-subtle lg:mt-5 lg:text-lg lg:leading-[27px]">{card.description}</p>
              <p className="mt-auto flex items-center gap-3 pt-6 font-bold text-primary lg:text-lg">
                {card.linkLabel}
                <Arrow className="size-5 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

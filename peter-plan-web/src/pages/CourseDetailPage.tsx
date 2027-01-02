import { Link, useLocation, useParams, useSearchParams } from 'react-router'
import ContactTab from '../features/courseDetail/ContactTab.tsx'
import CourseHeader from '../features/courseDetail/CourseHeader.tsx'
import { COURSE_TABS } from '../features/courseDetail/courseTabList.ts'
import CourseTabs from '../features/courseDetail/CourseTabs.tsx'
import DetailTab from '../features/courseDetail/DetailTab.tsx'
import SectionsTab from '../features/courseDetail/SectionsTab.tsx'
import { findCourse } from '../features/courses/findCourses.ts'
import { PATHS } from '../paths.ts'
import type { CourseLinkState } from '../types/course.ts'

// ข้อมูลที่หน้ารับเข้ามา (ใช้เฉพาะไฟล์นี้)
interface CourseDetailPageProps {
  savedCodes: string[]
  onToggleSaved: (code: string) => void
}

// หน้ารายละเอียดวิชา เช่น /courses/CSS335 และเลือกแท็บด้วย ?tab=
export default function CourseDetailPage({ savedCodes, onToggleSaved }: CourseDetailPageProps) {
  // รหัสวิชาจาก URL
  // API: ใช้รหัสนี้ขอข้อมูลวิชาจาก backend
  const { code = '' } = useParams()
  const course = findCourse(code)
  const [params, setParams] = useSearchParams()
  const tab = COURSE_TABS.find((item) => item.id === params.get('tab'))?.id ?? 'detail'

  // ที่ที่ผู้ใช้กดเข้ามา ถ้าเปิดลิงก์ตรงๆ จะไม่มี จึงกลับไปหน้าคลังวิชาเรียน
  const from = useLocation().state as Partial<CourseLinkState> | null
  const linkState: CourseLinkState = { backTo: from?.backTo ?? PATHS.catalog, backLabel: from?.backLabel }

  // ไม่มีวิชานี้ หรือเป็นช่องเลือกวิชาที่ไม่มีหน้ารายละเอียด
  if (!course || course.isSlot) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-4 bg-page px-4 py-24 text-center text-ink">
        <h1 className="text-2xl font-bold">ไม่พบรายวิชา {code}</h1>
        <Link to={PATHS.catalog} className="font-bold text-primary underline underline-offset-4">
          กลับไปคลังวิชาเรียน
        </Link>
      </div>
    )
  }

  return (
    <div className="flex-1 bg-page">
      <div className="mx-auto w-full max-w-[1224px] lg:pb-[120px]">
        <CourseHeader
          course={course}
          backTo={linkState.backTo}
          backLabel={linkState.backLabel}
          saved={savedCodes.includes(course.code)}
          onToggleSaved={onToggleSaved}
        />
        {/* การ์ดขาวขึ้นไปทับส่วนหัว มือถือยาวลงไปต่อกับ footer */}
        <div className="relative -mt-8 min-h-[480px] rounded-t-3xl bg-surface px-4 pt-3 pb-10 shadow-[0px_4px_8px_#0000001a] lg:rounded-b-3xl lg:-mt-[90px] lg:min-h-[620px] lg:px-[104px] lg:pt-[34px] lg:pb-24">
          <CourseTabs
            active={tab}
            // replace: กดย้อนกลับแล้วออกจากหน้านี้เลย ไม่ไล่ทีละแท็บ และส่ง linkState ต่อเพื่อให้ลิงก์ย้อนกลับยังใช้ได้
            onChange={(next) => setParams(next === 'detail' ? {} : { tab: next }, { replace: true, state: { ...linkState, keepScroll: true } })}
          />
          {/* key: เปลี่ยนแท็บหรือวิชาแล้วเนื้อหาค่อยๆ ปรากฏ */}
          <div
            key={`${course.code}-${tab}`}
            id="course-tab-panel"
            role="tabpanel"
            aria-labelledby={`tab-${tab}`}
            className="pt-7 duration-300 ease-out motion-safe:transition starting:translate-y-1.5 starting:opacity-0"
          >
            {tab === 'detail' && <DetailTab course={course} linkState={linkState} />}
            {tab === 'sections' && <SectionsTab sections={course.sections} />}
            {/* แท็บรีวิวยังไม่ได้ทำ */}
            {/* API: ต้องใช้รีวิวของวิชานี้ */}
            {tab === 'reviews' && <p className="py-16 text-center text-subtle">ยังไม่มีรีวิวของวิชานี้</p>}
            {tab === 'contact' && <ContactTab />}
          </div>
        </div>
      </div>
    </div>
  )
}

import ratingIcon from '../../assets/icons/recommend/rating.svg'
import type { RecommendedCourse } from '../../types/recommendation.ts'

// รูปแบบคะแนนและจำนวนรีวิว ใช้ร่วมกันทั้งการ์ดและรายการในหมวด
export default function CourseRating({ course }: { course: RecommendedCourse }) {
  return (
    <span className="inline-flex items-center gap-1 text-sm text-[#8a4b00]">
      <img src={ratingIcon} alt="" />
      {course.rating === null ? 'ยังไม่มีรีวิว' : `${course.rating.toFixed(1)} (${course.reviewCount})`}
    </span>
  )
}

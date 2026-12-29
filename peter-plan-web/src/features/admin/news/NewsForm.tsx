import { useState, type FormEvent } from 'react'
import type { NewsCategory, NewsPost } from '../../../types/admin.ts'
import { ChipButton, ChipSelect } from '../components/Chip.tsx'
import ChipGroup from '../components/ChipGroup.tsx'
import { TextAreaField, TextField } from '../components/Field.tsx'
import FormCard from '../components/FormCard.tsx'

const MESSAGE_LIMIT = 500
// API: รายชื่อคณะและชั้นปีควรมาจาก backend
const FACULTIES = ['วิศวกรรมศาสตร์', 'วิทยาศาสตร์', 'เทคโนโลยีสารสนเทศ', 'สถาปัตยกรรมศาสตร์']
const YEARS = ['ปี 1', 'ปี 2', 'ปี 3', 'ปี 4']
const CATEGORIES: NewsCategory[] = ['ทั่วไป', 'สำคัญ']

export default function NewsForm({ onPublish }: { onPublish: (post: NewsPost) => void }) {
  const [title, setTitle] = useState('')
  const [message, setMessage] = useState('')
  const [link, setLink] = useState('')
  const [category, setCategory] = useState<NewsCategory>('สำคัญ')
  // ว่างทั้งคู่ = ส่งถึงทุกคน
  const [faculty, setFaculty] = useState('')
  const [year, setYear] = useState('')
  const [scheduled, setScheduled] = useState(false)
  const [scheduleAt, setScheduleAt] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!title.trim() || !message.trim()) return
    // API: ส่งข้อมูลนี้ให้ backend เพื่อส่งแจ้งเตือน
    onPublish({
      id: crypto.randomUUID(),
      title: title.trim(),
      message: message.trim(),
      link: link.trim(),
      category,
      audience: [faculty, year].filter(Boolean).join(' ') || 'ทุกคน',
      sentAt: scheduled ? scheduleAt : new Date().toISOString(),
      status: scheduled ? 'scheduled' : 'sent',
    })
    setTitle('')
    setMessage('')
    setLink('')
  }

  return (
    <FormCard title="โพสต์ข่าวสารใหม่" submitLabel="ส่งแจ้งเตือน" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-6 xl:flex-row xl:gap-[38px]">
        <div className="flex min-w-0 flex-col gap-3 xl:w-[526px]">
          <TextField
            label="หัวข้อ"
            required
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="เปิดลงทะเบียนภาคเรียนที่ 2/2569 วันที่ 1 ธ.ค."
          />
          <div>
            <TextAreaField
              label="ข้อความ"
              required
              maxLength={MESSAGE_LIMIT}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="ระบบลงทะเบียนเปิดวันที่ 1 ธันวาคม เวลา 09:00"
            />
            <p className="mt-1 text-right text-sm text-subtle">
              {message.length} / {MESSAGE_LIMIT} ตัวอักษร
            </p>
          </div>
          <TextField
            label="ลิงก์ปลายทางเมื่อกดแจ้งเตือน (ไม่บังคับ)"
            value={link}
            onChange={(event) => setLink(event.target.value)}
            placeholder="หน้าวางแผน"
          />
        </div>

        <div className="flex flex-col gap-4">
          <ChipGroup label="ประเภท">
            {CATEGORIES.map((option) => (
              <ChipButton key={option} label={option} active={category === option} onClick={() => setCategory(option)} />
            ))}
          </ChipGroup>
          <ChipGroup label="ผู้รับ">
            <ChipButton
              label="ทุกคน"
              active={!faculty && !year}
              onClick={() => {
                setFaculty('')
                setYear('')
              }}
            />
            <ChipSelect label="เลือกคณะ" options={FACULTIES} value={faculty} onChange={setFaculty} />
            <ChipSelect label="เลือกชั้นปี" options={YEARS} value={year} onChange={setYear} />
          </ChipGroup>
          <ChipGroup label="เวลาส่ง">
            <ChipButton label="ส่งทันที" active={!scheduled} onClick={() => setScheduled(false)} />
            <ChipButton label="ตั้งเวลา" active={scheduled} onClick={() => setScheduled(true)} />
          </ChipGroup>
          {scheduled && (
            <TextField
              label="วันและเวลาที่จะส่ง"
              type="datetime-local"
              required
              value={scheduleAt}
              onChange={(event) => setScheduleAt(event.target.value)}
            />
          )}
        </div>
      </div>
    </FormCard>
  )
}

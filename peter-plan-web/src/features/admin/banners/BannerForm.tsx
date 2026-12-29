import { useState, type FormEvent } from 'react'
import type { Banner } from '../../../types/admin.ts'
import { TextField } from '../components/Field.tsx'
import FormCard from '../components/FormCard.tsx'
import ImageDropzone from './ImageDropzone.tsx'

const EMPTY = { description: '', link: '', startDate: '', startTime: '', endDate: '', endTime: '' }

export default function BannerForm({ onPublish }: { onPublish: (banner: Banner) => void }) {
  const [file, setFile] = useState<File | null>(null)
  const [values, setValues] = useState(EMPTY)
  const [error, setError] = useState('')

  // ผูกช่องกรอกกับค่าใน values ตามชื่อ
  const bind = (name: keyof typeof EMPTY) => ({
    value: values[name],
    onChange: (event: { target: { value: string } }) =>
      setValues((current) => ({ ...current, [name]: event.target.value })),
  })

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const startAt = `${values.startDate}T${values.startTime}`
    const endAt = `${values.endDate}T${values.endTime}`
    if (!file) return setError('กรุณาเลือกภาพประกาศ')
    if (endAt <= startAt) return setError('เวลาสิ้นสุดต้องอยู่หลังเวลาเริ่ม')
    // API: อัปโหลดไฟล์ภาพและข้อมูลนี้ให้ backend
    onPublish({
      id: crypto.randomUUID(),
      description: values.description.trim(),
      link: values.link.trim(),
      startAt,
      endAt,
      status: new Date(startAt) > new Date() ? 'scheduled' : 'sent',
      detail: '',
    })
    setFile(null)
    setValues(EMPTY)
    setError('')
  }

  return (
    <FormCard title="เพิ่มภาพประกาศ" submitLabel="เผยแพร่" onSubmit={handleSubmit}>
      <div className="grid gap-5 xl:grid-cols-[485px_1fr]">
        <ImageDropzone file={file} onChange={setFile} />
        <div className="flex flex-col gap-2">
          <TextField label="คำอธิบาย" required placeholder="เช่น วันประกาศแนะนำการเรียน" {...bind('description')} />
          <TextField label="ลิงก์ปลายทางเมื่อกดที่ภาพ (ไม่บังคับ)" placeholder="ไปหน้าแนะนำ" {...bind('link')} />
          <div className="grid grid-cols-2 gap-x-[30px] gap-y-1">
            <TextField label="แสดงตั้งแต่" type="date" required {...bind('startDate')} />
            <TextField label="ถึง" type="date" required {...bind('endDate')} />
            <TextField label="เวลา" type="time" required {...bind('startTime')} />
            <TextField label="เวลา" type="time" required {...bind('endTime')} />
          </div>
        </div>
      </div>
      {error && (
        <p role="alert" className="mt-3 text-sm text-danger">
          {error}
        </p>
      )}
    </FormCard>
  )
}

import { useEffect, useMemo, useRef, useState, type DragEvent } from 'react'
import uploadIcon from '../../../assets/icons/admin/upload.svg'

const ACCEPTED_TYPES = ['image/jpeg', 'image/png']
const MAX_SIZE = 2 * 1024 * 1024

interface ImageDropzoneProps {
  file: File | null
  onChange: (file: File | null) => void
}

// กล่องเลือกภาพ: ลากมาวางหรือกดเลือกไฟล์ รับ JPG/PNG ไม่เกิน 2 MB
export default function ImageDropzone({ file, onChange }: ImageDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [error, setError] = useState('')
  const previewUrl = useMemo(() => (file ? URL.createObjectURL(file) : ''), [file])

  // คืนหน่วยความจำของภาพตัวอย่างเมื่อเปลี่ยนภาพ
  useEffect(() => {
    if (!previewUrl) return
    return () => URL.revokeObjectURL(previewUrl)
  }, [previewUrl])

  const select = (next: File | undefined) => {
    if (!next) return
    if (!ACCEPTED_TYPES.includes(next.type)) return setError('รองรับเฉพาะ JPG หรือ PNG')
    if (next.size > MAX_SIZE) return setError('ไฟล์ต้องไม่เกิน 2 MB')
    setError('')
    onChange(next)
  }

  const handleDrop = (event: DragEvent) => {
    event.preventDefault()
    select(event.dataTransfer.files[0])
  }

  return (
    <div
      onDragOver={(event) => event.preventDefault()}
      onDrop={handleDrop}
      className="flex min-h-[249px] flex-col items-center justify-center rounded-3xl border border-dashed border-[#767676] bg-page px-4 py-4 text-center"
    >
      {previewUrl ? (
        <img alt="ภาพที่เลือก" className="mb-3 max-h-[160px] rounded-xl object-contain" src={previewUrl} />
      ) : (
        <>
          <img alt="" className="size-8" src={uploadIcon} />
          <p className="mt-1 text-base font-bold">เลือกภาพมาวางที่นี่</p>
        </>
      )}
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="mt-1 h-[37px] cursor-pointer rounded-full border border-heading bg-white px-3 text-base font-bold hover:bg-field"
      >
        เลือกไฟล์จากเครื่อง
      </button>
      <p className="mt-3 text-sm text-subtle">แนะนำ 1600×600 px · JPG หรือ PNG · ไม่เกิน 2 MB</p>
      {error && (
        <p role="alert" className="mt-1 text-sm text-danger">
          {error}
        </p>
      )}
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_TYPES.join(',')}
        className="hidden"
        onChange={(event) => {
          select(event.target.files?.[0])
          event.target.value = ''
        }}
      />
    </div>
  )
}

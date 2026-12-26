interface IconProps {
  src: string
  className?: string
}

// ไอคอนสีเดียวใช้ไฟล์เดียวได้ทุกสถานะ โดยรับสีจาก text color ของตำแหน่งที่ใช้
export default function Icon({ src, className = 'size-6' }: IconProps) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 bg-current mask-contain mask-center mask-no-repeat ${className}`}
      style={{ maskImage: `url("${src}")`, WebkitMaskImage: `url("${src}")` }}
    />
  )
}

import type { Banner } from '../../../types/admin.ts'
import TableCard from '../components/TableCard.tsx'
import { useExpandedRows } from '../components/useExpandedRows.ts'
import BannerRow from './BannerRow.tsx'
import { useDragSort } from './useDragSort.ts'

const COLUMNS = [
  { label: 'ลำดับ', className: 'w-[210px] pl-11' },
  { label: 'คำอธิบาย' },
  { label: 'ช่วงเวลาแสดง', className: 'w-[260px] text-center' },
  { label: 'สถานะ', className: 'w-[100px] text-center' },
  { label: 'จัดการ', className: 'w-[120px] text-center' },
  { label: '', className: 'w-[60px]' },
]

interface BannerTableProps {
  banners: Banner[]
  onChange: (banners: Banner[]) => void
}

export default function BannerTable({ banners, onChange }: BannerTableProps) {
  const rows = useExpandedRows()

  // ย้ายภาพไปตำแหน่งใหม่ ลำดับในรายการคือลำดับที่แสดงบนหน้าแรก
  // API: บันทึกลำดับใหม่ไปที่ backend
  const move = (id: string, to: number) => {
    const from = banners.findIndex((banner) => banner.id === id)
    if (from < 0 || to < 0 || to >= banners.length) return
    const next = [...banners]
    next.splice(to, 0, ...next.splice(from, 1))
    onChange(next)
  }

  const sort = useDragSort((from, to) => move(banners[from].id, to))

  return (
    <TableCard ownBodies title="ภาพประกาศรวม" columns={COLUMNS} isEmpty={banners.length === 0}>
      {banners.map((banner, index) => (
        <BannerRow
          key={banner.id}
          banner={banner}
          order={index + 1}
          expanded={rows.isExpanded(banner.id)}
          onToggle={() => rows.toggle(banner.id)}
          onOpen={() => rows.open(banner.id)}
          onSave={(detail) => onChange(banners.map((item) => (item.id === banner.id ? { ...item, detail } : item)))}
          onDelete={() => {
            if (window.confirm(`ลบ "${banner.description}" ใช่ไหม`)) {
              onChange(banners.filter((item) => item.id !== banner.id))
            }
          }}
          drag={sort.itemProps(index)}
          handleProps={sort.handleProps(index)}
          onMove={(step) => move(banner.id, index + step)}
        />
      ))}
    </TableCard>
  )
}

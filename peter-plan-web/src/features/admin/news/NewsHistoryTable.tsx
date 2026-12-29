import trashIcon from '../../../assets/icons/admin/trash.svg'
import type { NewsPost } from '../../../types/admin.ts'
import { ExpandButton, IconButton } from '../components/RowActions.tsx'
import StatusBadge from '../components/StatusBadge.tsx'
import TableCard from '../components/TableCard.tsx'
import { useExpandedRows } from '../components/useExpandedRows.ts'
import { formatDateTime } from '../formatDate.ts'

const COLUMNS = [
  { label: 'หัวข้อ', className: 'pl-11' },
  { label: 'ประเภท', className: 'w-[130px]' },
  { label: 'ผู้รับ', className: 'w-[130px]' },
  { label: 'ส่งเมื่อ', className: 'w-[210px] text-center' },
  { label: 'สถานะ', className: 'w-[110px] text-center' },
  { label: 'จัดการ', className: 'w-[90px] text-center' },
  { label: '', className: 'w-[70px]' },
]

export default function NewsHistoryTable({ posts, onDelete }: { posts: NewsPost[]; onDelete: (id: string) => void }) {
  const rows = useExpandedRows()

  return (
    <TableCard title="ประวัติการโพสต์" columns={COLUMNS} isEmpty={posts.length === 0}>
      {posts.map((post) => {
        const expanded = rows.isExpanded(post.id)
        return [
          <tr key={post.id} className={`h-[61px] border-t border-divider ${expanded ? 'bg-surface' : ''}`}>
            <td className="truncate pr-2 pl-11">{post.title}</td>
            <td>{post.category}</td>
            <td className="truncate pr-2">{post.audience}</td>
            <td className="text-center">{formatDateTime(post.sentAt)}</td>
            <td className="text-center">
              <StatusBadge status={post.status} />
            </td>
            <td className="text-center">
              <IconButton
                label={`ลบ ${post.title}`}
                icon={trashIcon}
                onClick={() => window.confirm(`ลบ "${post.title}" ใช่ไหม`) && onDelete(post.id)}
              />
            </td>
            <td className="text-center">
              <ExpandButton expanded={expanded} onClick={() => rows.toggle(post.id)} />
            </td>
          </tr>,
          expanded && (
            <tr key={`${post.id}-detail`} className="bg-surface">
              <td colSpan={COLUMNS.length} className="px-11 pb-5">
                <div className="min-h-[100px] rounded-3xl border border-field-border px-6 py-3">
                  <p className="text-sm">เนื้อหาข้อความ</p>
                  <p className="mt-2 text-[15px] whitespace-pre-wrap text-black">{post.message}</p>
                </div>
              </td>
            </tr>
          ),
        ]
      })}
    </TableCard>
  )
}

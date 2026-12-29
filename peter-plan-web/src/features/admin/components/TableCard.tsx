import type { ReactNode } from 'react'

interface TableColumn {
  label: string
  // ความกว้างและการจัดวาง เช่น 'w-[160px] text-center'
  className?: string
}

interface TableCardProps {
  title: string
  columns: TableColumn[]
  // แถวของตาราง (<tr>) ถ้า ownBodies เป็น true ให้ส่ง <tbody> มาเอง
  children: ReactNode
  isEmpty: boolean
  // ใช้กับตารางที่ลากเรียงได้: แต่ละรายการเป็น <tbody> ของตัวเอง
  ownBodies?: boolean
}

// การ์ดตารางรายการ ใช้ทั้งประวัติข่าวและภาพประกาศ จอแคบเลื่อนแนวนอนได้
export default function TableCard({ title, columns, children, isEmpty, ownBodies = false }: TableCardProps) {
  return (
    <section className="mt-10 overflow-hidden rounded-3xl border border-divider bg-surface shadow-[0px_4px_10px_0px_#0000001a]">
      <h2 className="px-11 py-[18px] text-2xl font-semibold text-primary">{title}</h2>
      <div className="overflow-x-auto">
        {/* เส้นคั่นแบบ collapse ไม่เลื่อนตามแถว ตารางที่ลากได้จึงใช้ border-separate แล้วตีเส้นที่ช่อง */}
        <table
          className={`w-full min-w-[860px] table-fixed text-left text-base ${ownBodies ? 'border-separate border-spacing-0 [&_th]:border-y [&_th]:border-[#e9ecf1]' : ''}`}
        >
          <thead className="border-y border-[#e9ecf1] bg-page text-xl text-subtle">
            <tr>
              {columns.map((column) => (
                <th key={column.label} scope="col" className={`h-9 font-bold ${column.className ?? ''}`}>
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          {ownBodies ? children : <tbody className="bg-white">{children}</tbody>}
        </table>
      </div>
      {isEmpty && <p className="bg-white py-6 text-center text-subtle">ยังไม่มีรายการ</p>}
    </section>
  )
}

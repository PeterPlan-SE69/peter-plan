import { useState } from 'react'

// จำว่าแถวไหนกางอยู่ เปิดค้างได้หลายแถว แต่ละแถวปิดเมื่อกดของตัวเองเท่านั้น
export function useExpandedRows() {
  const [expandedIds, setExpandedIds] = useState<string[]>([])

  return {
    isExpanded: (id: string) => expandedIds.includes(id),
    toggle: (id: string) =>
      setExpandedIds((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id])),
    open: (id: string) => setExpandedIds((current) => (current.includes(id) ? current : [...current, id])),
  }
}

// ลูกศร สีตามข้อความรอบๆ: right = → , chevron = > , down = ⌄
const PATHS = {
  right: 'M4 12 H20 M14 6 L20 12 L14 18',
  chevron: 'M9 5 L16 12 L9 19',
  down: 'M5 9 L12 16 L19 9',
}

export default function Arrow({ type = 'right', className = 'size-5' }: { type?: keyof typeof PATHS; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`shrink-0 fill-none stroke-current stroke-2 ${className}`}>
      <path d={PATHS[type]} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

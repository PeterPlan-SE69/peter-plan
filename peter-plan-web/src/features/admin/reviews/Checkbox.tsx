interface CheckboxProps {
  checked: boolean
  onChange: (checked: boolean) => void
  label?: string
}

export default function Checkbox({ checked, onChange, label }: CheckboxProps) {
  return (
    <input
      type="checkbox"
      aria-label={label}
      checked={checked}
      onChange={(event) => onChange(event.target.checked)}
      className="size-3.5 shrink-0 cursor-pointer accent-[#ff6b1a]"
    />
  )
}

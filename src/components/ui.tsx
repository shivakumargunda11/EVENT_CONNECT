export function Pill({
  label,
  tone = 'neutral',
}: {
  label: string
  tone?: 'neutral' | 'accent' | 'success'
}) {
  return <span className={`pill pill-${tone}`}>{label}</span>
}

export function ProgressBar({ value }: { value: number }) {
  return (
    <div className="progress">
      <div className="progress-value" style={{ width: `${value}%` }} />
    </div>
  )
}


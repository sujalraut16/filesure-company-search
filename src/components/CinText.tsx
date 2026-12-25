// Highlights the state code and year inside a CIN, as in the design.
export function CinText({ value }: { value: string }) {
  if (value.length !== 21) return <span className="text-muted">{value}</span>
  return (
    <span className="whitespace-nowrap text-muted tabular-nums">
      {value.slice(0, 6)}
      <b className="text-brand">{value.slice(6, 12)}</b>
      {value.slice(12)}
    </span>
  )
}

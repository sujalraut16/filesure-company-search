interface Props {
  title: string
  detail?: string
}

export function StateMessage({ title, detail }: Props) {
  return (
    <div role="status" className="rounded-lg border border-line p-8 text-center">
      <p className="text-lg font-bold">{title}</p>
      {detail && <p className="mt-1 text-sm text-muted">{detail}</p>}
    </div>
  )
}

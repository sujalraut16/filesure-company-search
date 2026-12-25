import type { CompanyStatus } from '../types/company'

const COLORS: Record<CompanyStatus, string> = {
  Active: 'bg-[#e3f3e9] text-[#135c33]',
  Amalgamated: 'bg-[#ecedf5] text-[#3f4466]',
  'Strike Off': 'bg-[#fdeaea] text-[#8f1f1f]',
  'Under Liquidation': 'bg-[#fdf1dc] text-[#7a4a00]',
}

export function StatusBadge({ status }: { status: CompanyStatus }) {
  return (
    <span className={`inline-block rounded px-2.5 py-1 text-[13px] font-semibold whitespace-nowrap ${COLORS[status]}`}>
      {status}
    </span>
  )
}

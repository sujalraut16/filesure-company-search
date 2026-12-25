import type { Filters } from '../lib/filters'
import { STATUSES } from '../types/company'

interface Props {
  states: string[]
  filters: Filters
  onChange: (filters: Filters) => void
}

const SELECT = 'h-12 min-w-[140px] flex-1 rounded-lg border border-line bg-white px-3 sm:max-w-[220px]'

export function FilterBar({ states, filters, onChange }: Props) {
  return (
    <div className="flex flex-1 flex-wrap gap-3 sm:justify-end">
      <select
        aria-label="State"
        className={SELECT}
        value={filters.state}
        onChange={(event) => onChange({ ...filters, state: event.target.value })}
      >
        <option value="">All states</option>
        {states.map((state) => <option key={state}>{state}</option>)}
      </select>
      <select
        aria-label="Company status"
        className={SELECT}
        value={filters.status}
        onChange={(event) => onChange({ ...filters, status: event.target.value })}
      >
        <option value="">All statuses</option>
        {STATUSES.map((status) => <option key={status}>{status}</option>)}
      </select>
    </div>
  )
}

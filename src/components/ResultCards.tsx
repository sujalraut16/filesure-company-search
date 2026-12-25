import { formatCapital, formatDate } from '../lib/format'
import type { SearchResult } from '../lib/search'
import { CinText } from './CinText'
import { CompanyName } from './CompanyName'
import { StatusBadge } from './StatusBadge'

export function ResultCards({ results }: { results: SearchResult[] }) {
  return (
    <ul className="flex flex-col gap-3 lg:hidden">
      {results.map((result) => {
        const { company } = result
        return (
          <li key={company.companyNumber} className="flex flex-col gap-1.5 rounded-lg border border-line p-3.5 text-sm">
            <div><CompanyName result={result} /></div>
            <div><CinText value={company.companyNumber} /></div>
            <div>{company.state}, incorporated {formatDate(company.incorporated)}</div>
            <div className="flex items-center justify-between gap-3">
              <StatusBadge status={company.status} />
              <span>Capital {formatCapital(company.paidUpCapital)}</span>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

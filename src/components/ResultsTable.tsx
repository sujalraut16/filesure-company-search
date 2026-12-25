import { formatCapital, formatDate } from '../lib/format'
import type { SearchResult } from '../lib/search'
import { CinText } from './CinText'
import { CompanyName } from './CompanyName'
import { StatusBadge } from './StatusBadge'

const HEADINGS = ['Company', 'CIN', 'State', 'Incorporated', 'Paid-up capital', 'Status']

export function ResultsTable({ results }: { results: SearchResult[] }) {
  return (
    <div className="hidden overflow-x-auto lg:block">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr>
            {HEADINGS.map((heading) => (
              <th key={heading} scope="col" className="px-3 py-2.5 text-left text-[13px] font-semibold text-muted">
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {results.map((result) => {
            const { company } = result
            return (
              <tr key={company.companyNumber} className="border-t border-line">
                <td className="px-3 py-3.5"><CompanyName result={result} /></td>
                <td className="px-3 py-3.5"><CinText value={company.companyNumber} /></td>
                <td className="px-3 py-3.5">{company.state}</td>
                <td className="px-3 py-3.5 whitespace-nowrap">{formatDate(company.incorporated)}</td>
                <td className="px-3 py-3.5 whitespace-nowrap">{formatCapital(company.paidUpCapital)}</td>
                <td className="px-3 py-3.5"><StatusBadge status={company.status} /></td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

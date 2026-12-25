import { useMemo, useState } from 'react'
import { applyFilters, NO_FILTERS } from '../lib/filters'
import { createSearch, type SearchResult } from '../lib/search'
import type { Company } from '../types/company'
import { FilterBar } from './FilterBar'
import { ResultList } from './ResultList'
import { StateMessage } from './StateMessage'

export function SearchResults({ companies, query }: { companies: Company[]; query: string }) {
  const [filters, setFilters] = useState(NO_FILTERS)
  const search = useMemo(() => createSearch(companies), [companies])
  const states = useMemo(() => [...new Set(companies.map((c) => c.state))].sort(), [companies])

  const hasQuery = query.trim() !== ''
  const hasFilter = filters.state !== '' || filters.status !== ''

  const matches = useMemo((): SearchResult[] => {
    if (hasQuery) return search(query)
    // No search text: the filters browse the whole list, A to Z.
    return [...companies]
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((company) => ({ company, kind: 'words', field: 'name' }))
  }, [companies, hasQuery, query, search])

  const results = applyFilters(matches, filters)
  const similar = hasQuery && matches[0]?.kind === 'similar'
  const browsingAll = !hasQuery && !hasFilter

  const noun = !hasQuery
    ? results.length === 1 ? 'company' : 'companies'
    : results.length === 1 ? 'match' : 'matches'

  return (
    <>
      <div className="mb-4 flex flex-wrap justify-between gap-4">
        <div role="status">
          {!browsingAll && <b className="text-lg">{results.length} {similar ? 'possible ' : ''}{noun}</b>}
          {similar && <div className="text-sm text-muted">Closest spellings</div>}
        </div>
        <FilterBar states={states} filters={filters} onChange={setFilters} />
      </div>

      {browsingAll ? (
        <StateMessage title="Search for a company" detail={`Type a name or CIN, or choose a filter, to explore ${companies.length} companies.`} />
      ) : results.length ? (
        // A new key starts the list again from the first page.
        <ResultList key={`${query}|${filters.state}|${filters.status}`} results={results} />
      ) : (
        <>
          <StateMessage
            title="No companies found"
            detail={matches.length ? 'No match fits these filters.' : 'Check the spelling, or try a shorter name or part of the CIN.'}
          />
          {hasFilter && (
            <div className="mt-3 text-center">
              <button type="button" className="min-h-11 font-semibold text-brand underline" onClick={() => setFilters(NO_FILTERS)}>
                Clear filters
              </button>
            </div>
          )}
        </>
      )}
    </>
  )
}

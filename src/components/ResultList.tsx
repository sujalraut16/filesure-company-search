import { useState } from 'react'
import type { SearchResult } from '../lib/search'
import { ResultCards } from './ResultCards'
import { ResultsTable } from './ResultsTable'

const PAGE_SIZE = 20

export function ResultList({ results }: { results: SearchResult[] }) {
  const [limit, setLimit] = useState(PAGE_SIZE)
  const shown = results.slice(0, limit)

  return (
    <>
      <ResultsTable results={shown} />
      <ResultCards results={shown} />
      {results.length > shown.length && (
        <div className="mt-4 text-center">
          <p className="mb-2 text-sm text-muted">Showing {shown.length} of {results.length}</p>
          <button
            type="button"
            className="min-h-11 rounded-lg border border-line px-5 font-semibold text-brand"
            onClick={() => setLimit((current) => current + PAGE_SIZE)}
          >
            Show more
          </button>
        </div>
      )}
    </>
  )
}

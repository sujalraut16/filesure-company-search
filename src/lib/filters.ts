import type { SearchResult } from './search'

export interface Filters {
  state: string // empty string means all states
  status: string // empty string means all statuses
}

export const NO_FILTERS: Filters = { state: '', status: '' }

export function applyFilters(results: SearchResult[], { state, status }: Filters): SearchResult[] {
  return results.filter(
    ({ company }) => (!state || company.state === state) && (!status || company.status === status),
  )
}

/// <reference types="node" />
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { applyFilters, NO_FILTERS } from './filters'
import { parseCompanies } from './loadCompanies'
import { createSearch } from './search'

const search = createSearch(parseCompanies(readFileSync('public/data/companies.csv', 'utf8')))
const results = search('Manthn Logistcs')

describe('filters', () => {
  it('keeps everything when no filter is chosen', () => {
    expect(applyFilters(results, NO_FILTERS)).toEqual(results)
  })

  it('filters by state', () => {
    const found = applyFilters(results, { state: 'Telangana', status: '' })
    expect(found).toHaveLength(2)
    expect(found.every((r) => r.company.state === 'Telangana')).toBe(true)
  })

  it('combines state and status', () => {
    expect(applyFilters(results, { state: 'Kerala', status: 'Amalgamated' })).toHaveLength(1)
    expect(applyFilters(results, { state: 'Kerala', status: 'Active' })).toHaveLength(0)
  })
})

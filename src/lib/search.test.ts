/// <reference types="node" />
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { parseCompanies } from './loadCompanies'
import { createSearch } from './search'

const companies = parseCompanies(readFileSync('public/data/companies.csv', 'utf8'))
const search = createSearch(companies)
const numbers = (query: string) => search(query).map((r) => r.company.companyNumber)

describe('search', () => {
  it('finds a full CIN, ignoring case and spaces', () => {
    expect(numbers(' u91543wb1991ptc100411 ')).toEqual(['U91543WB1991PTC100411'])
  })

  it('finds a partial CIN', () => {
    expect(numbers('PTC100411')).toEqual(['U91543WB1991PTC100411'])
  })

  it('finds a company by its old name', () => {
    const [first] = search('Everline Foods')
    expect(first.company.name).toBe('Quillon Agro India Private Limited')
    expect(first.field).toBe('oldName')
  })

  it('treats Pvt Ltd and Private Limited as the same', () => {
    expect(numbers('Manthan Logistics Pvt Ltd')).toEqual(numbers('Manthan Logistics Private Limited'))
  })

  it('ranks an exact current name first', () => {
    expect(search('manthan logistics')[0]).toMatchObject({ kind: 'exact', field: 'name' })
  })

  it('handles misspellings', () => {
    const results = search('Manthn Logistcs')
    expect(results).toHaveLength(7)
    expect(results.every((r) => r.kind === 'similar' && r.company.name.startsWith('Manthan Logistics'))).toBe(true)
  })

  it('returns nothing for blank or unknown input', () => {
    for (const query of ['', '   ', 'Private Limited', 'zzqqxx', 'U00000XX0000PTC000000']) {
      expect(search(query)).toEqual([])
    }
  })

  it('returns each company once', () => {
    const found = numbers('india')
    expect(new Set(found).size).toBe(found.length)
  })
})

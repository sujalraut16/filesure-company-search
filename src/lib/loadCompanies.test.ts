/// <reference types="node" />
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { parseCompanies } from './loadCompanies'

const companies = parseCompanies(readFileSync('public/data/companies.csv', 'utf8'))

const header = 'company_number,name,old_name,state,incorporated,status,paid_up_capital_inr'
const good = 'U16488TG1997PTC100685,Test Co,,Telangana,1997-10-23,Active,100'
const file = (...rows: string[]) => [header, ...rows].join('\n')

describe('real dataset', () => {
  it('keeps all 600 records with unique company numbers', () => {
    expect(companies).toHaveLength(600)
    expect(new Set(companies.map((c) => c.companyNumber)).size).toBe(600)
  })
  it('reads 90 old names and keeps the rest as empty strings', () => {
    expect(companies.filter((c) => c.oldName)).toHaveLength(90)
    expect(companies.filter((c) => c.oldName === '')).toHaveLength(510)
  })
})

describe('bad input', () => {
  it.each([
    ['an empty file', ''],
    ['an HTML page', '<!doctype html>'],
    ['a header with no rows', header],
    ['a missing column', 'company_number,name\nx,y'],
    ['an extra column', `${header},extra\n${good},x`],
    ['a duplicate number', file(good, good)],
    ['a bad company number', file(good.replace('U16488TG1997PTC100685', 'ABC'))],
    ['an empty name', file(good.replace('Test Co', ''))],
    ['an empty state', file(good.replace('Telangana', ''))],
    ['an impossible date', file(good.replace('1997-10-23', '1997-02-30'))],
    ['an unknown status', file(good.replace('Active', 'Dormant'))],
    ['missing capital', file(good.replace(/100$/, ''))],
    ['a short row', file('U16488TG1997PTC100685,Test Co')],
    ['an extra field', file(`${good},extra`)],
    ['an unclosed quote', file(good.replace('Test Co', '"Test Co'))],
  ])('rejects %s', (_label, input) => {
    expect(() => parseCompanies(input)).toThrow()
  })

  it('accepts a BOM, Windows line endings and quoted commas', () => {
    const input = '\uFEFF' + file(good.replace('Test Co', '"Test, Co"')).replace('\n', '\r\n') + '\r\n'
    expect(parseCompanies(input)[0].name).toBe('Test, Co')
  })
})

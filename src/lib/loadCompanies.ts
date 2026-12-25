import Papa from 'papaparse'
import { STATUSES, type Company, type CompanyStatus } from '../types/company'

const COLUMNS = ['company_number', 'name', 'old_name', 'state', 'incorporated', 'status', 'paid_up_capital_inr']
const CIN = /^[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}$/
const LLPIN = /^[A-Z]{3}-\d{4}$/

function isRealDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const date = new Date(`${value}T00:00:00Z`)
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value)
}

/** Returns every row, or throws. Rows are never silently dropped. */
export function parseCompanies(csv: string): Company[] {
  const text = csv.replace(/^\uFEFF/, '')

  // A missing file can come back as index.html with status 200.
  if (text.trimStart().startsWith('<')) {
    throw new Error('Received a web page instead of the CSV file.')
  }

  const { data, errors, meta } = Papa.parse<Record<string, string>>(text, {
    header: true,
    delimiter: ',',
    skipEmptyLines: 'greedy',
  })

  const fields = meta.fields ?? []
  const missing = COLUMNS.filter((column) => !fields.includes(column))
  if (missing.length) throw new Error(`The dataset is missing columns: ${missing.join(', ')}.`)
  const extra = fields.filter((field) => !COLUMNS.includes(field))
  if (extra.length) throw new Error(`The dataset has unexpected columns: ${extra.join(', ')}.`)
  if (!data.length) throw new Error('The dataset has no company rows.')

  // Record numbers count data rows from 1, not counting the header.
  const problems = errors.map((error) => `Record ${(error.row ?? 0) + 1}: ${error.message}.`)
  const seen = new Set<string>()

  const companies = data.map((row, index): Company => {
    const value = (key: string) => (row[key] ?? '').trim()
    const report = (message: string) => problems.push(`Record ${index + 1}: ${message}`)

    const companyNumber = value('company_number')
    const name = value('name')
    const state = value('state')
    const incorporated = value('incorporated')
    const status = value('status')
    const capital = value('paid_up_capital_inr')

    if (!CIN.test(companyNumber) && !LLPIN.test(companyNumber)) {
      report(`"${companyNumber}" is not a valid CIN or LLPIN.`)
    } else if (seen.has(companyNumber)) {
      report(`duplicate company number ${companyNumber}.`)
    }
    seen.add(companyNumber)

    if (!name) report('name is empty.')
    if (!state) report('state is empty.')
    if (!isRealDate(incorporated)) report(`"${incorporated}" is not a valid date.`)
    if (!(STATUSES as readonly string[]).includes(status)) report(`unknown status "${status}".`)
    if (!/^\d+$/.test(capital)) report(`"${capital}" is not a whole rupee amount.`)

    return {
      companyNumber,
      name,
      oldName: value('old_name'),
      state,
      incorporated,
      status: status as CompanyStatus,
      paidUpCapital: Number(capital),
    }
  })

  if (problems.length) {
    const more = problems.length > 1 ? ` (${problems.length} problems in total)` : ''
    throw new Error(`The dataset is invalid. ${problems[0]}${more}`)
  }
  return companies
}

export async function loadCompanies(): Promise<Company[]> {
  let response: Response
  try {
    response = await fetch(`${import.meta.env.BASE_URL}data/companies.csv`)
  } catch {
    throw new Error('Could not download the dataset. Check your connection.')
  }
  if (!response.ok) throw new Error(`Could not load the dataset (HTTP ${response.status}).`)
  return parseCompanies(await response.text())
}

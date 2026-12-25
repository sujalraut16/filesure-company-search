export const STATUSES = ['Active', 'Amalgamated', 'Strike Off', 'Under Liquidation'] as const

export type CompanyStatus = (typeof STATUSES)[number]

export interface Company {
  companyNumber: string
  name: string
  oldName: string // empty string when there is none
  state: string
  incorporated: string // YYYY-MM-DD
  status: CompanyStatus
  paidUpCapital: number
}

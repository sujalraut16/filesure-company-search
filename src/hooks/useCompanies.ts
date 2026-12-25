import { useEffect, useState } from 'react'
import { loadCompanies } from '../lib/loadCompanies'
import type { Company } from '../types/company'

type State =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; companies: Company[] }

export function useCompanies(): State {
  const [state, setState] = useState<State>({ status: 'loading' })

  useEffect(() => {
    loadCompanies()
      .then((companies) => setState({ status: 'ready', companies }))
      .catch((error: Error) => setState({ status: 'error', message: error.message }))
  }, [])

  return state
}

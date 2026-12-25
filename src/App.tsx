import { useState } from 'react'
import { Footer } from './components/Footer'
import { gutter, Header } from './components/Header'
import { SearchHero } from './components/SearchHero'
import { StateMessage } from './components/StateMessage'
import { useCompanies } from './hooks/useCompanies'

export default function App() {
  const data = useCompanies()
  const [query, setQuery] = useState('')

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <SearchHero query={query} onQueryChange={setQuery} />
      <main className={`${gutter} flex-1 py-6`}>
        {data.status === 'loading' && <StateMessage title="Loading companies…" />}
        {data.status === 'error' && (
          <StateMessage title="Company data is unavailable" detail={`${data.message} Reload the page to try again.`} />
        )}
        {data.status === 'ready' && (
          <StateMessage title={`${data.companies.length} companies loaded`} detail="Search and filters are added in the next step." />
        )}
      </main>
      <Footer />
    </div>
  )
}

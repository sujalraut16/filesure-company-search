import { useState } from 'react'
import { Footer } from './components/Footer'
import { gutter, Header } from './components/Header'
import { SearchHero } from './components/SearchHero'
import { SearchResults } from './components/SearchResults'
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
        {data.status === 'ready' && <SearchResults companies={data.companies} query={query} />}
      </main>
      <Footer />
    </div>
  )
}

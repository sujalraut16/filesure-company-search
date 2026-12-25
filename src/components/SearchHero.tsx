import { Search, X } from 'lucide-react'
import { gutter } from './Header'

const EXAMPLES = ['Everline Foods', 'U91543WB1991PTC100411']

interface Props {
  query: string
  onQueryChange: (query: string) => void
}

export function SearchHero({ query, onQueryChange }: Props) {
  return (
    <section className={`${gutter} flex flex-col gap-3.5 bg-mist py-8`}>
      <h1 className="text-[30px] leading-tight font-bold tracking-tight md:text-[44px]">Find any Indian company.</h1>
      <p className="text-muted">Search by current name, old name or CIN.</p>
      <div className="flex max-w-[760px] items-center gap-2 rounded-[10px] border-2 border-brand bg-white py-1 pr-1 pl-3.5 focus-within:ring-4 focus-within:ring-brand/20">
        <Search aria-hidden className="size-5 shrink-0 text-muted" />
        <input
          aria-label="Company name, old name or CIN"
          placeholder="Company name or CIN"
          maxLength={100}
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          className="h-12 min-w-0 flex-1 text-lg outline-none"
        />
        {query && (
          <button type="button" aria-label="Clear search" onClick={() => onQueryChange('')} className="grid size-11 place-items-center text-muted">
            <X aria-hidden className="size-5" />
          </button>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-x-5 text-sm text-muted">
        Try
        {EXAMPLES.map((example) => (
          <button type="button" key={example} onClick={() => onQueryChange(example)} className="min-h-11 text-brand underline">
            {example}
          </button>
        ))}
      </div>
    </section>
  )
}

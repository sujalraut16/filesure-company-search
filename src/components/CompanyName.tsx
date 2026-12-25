import type { SearchResult } from '../lib/search'

export function CompanyName({ result }: { result: SearchResult }) {
  const { company, field } = result
  return (
    <>
      <b className="text-[15px]">{company.name}</b>
      {company.oldName && (
        <div className="text-[13px] text-muted">
          Formerly {company.oldName}
          {field === 'oldName' && <span className="font-semibold text-brand"> (matched old name)</span>}
        </div>
      )}
    </>
  )
}

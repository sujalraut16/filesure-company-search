// Shared horizontal padding: keeps content at most 1136px wide, as in the design.
export const gutter = 'px-4 md:px-[max(2rem,calc((100%-1136px)/2))]'

export function Header() {
  return (
    <header className={`${gutter} flex h-16 items-center justify-between border-b border-line`}>
      <span className="text-[22px] font-bold text-brand">FileSure</span>
      <a href="/" className="font-semibold text-brand">Company search</a>
    </header>
  )
}

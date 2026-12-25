// "1997-10-23" -> "23 Oct 1997"
export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${iso}T00:00:00Z`))
}

// 42900000 -> "₹4.29 Cr", 600000 -> "₹6 lakh"
export function formatCapital(rupees: number): string {
  const number = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 })
  if (rupees >= 1e7) return `₹${number.format(rupees / 1e7)} Cr`
  if (rupees >= 1e5) return `₹${number.format(rupees / 1e5)} lakh`
  return `₹${number.format(rupees)}`
}

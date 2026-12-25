import { describe, expect, it } from 'vitest'
import { formatCapital, formatDate } from './format'

describe('format', () => {
  it('formats dates and rupee amounts like the design', () => {
    expect(formatDate('1997-10-23')).toBe('23 Oct 1997')
    expect(formatCapital(42900000)).toBe('₹4.29 Cr')
    expect(formatCapital(600000)).toBe('₹6 lakh')
  })
})

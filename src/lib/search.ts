import Fuse from 'fuse.js'
import type { Company } from '../types/company'

export type MatchKind = 'number' | 'exact' | 'starts-with' | 'words' | 'similar'
export type MatchField = 'companyNumber' | 'name' | 'oldName'

export interface SearchResult {
  company: Company
  kind: MatchKind
  field: MatchField
}

// Legal endings say nothing about which company is meant.
const IGNORED = new Set(['private', 'pvt', 'limited', 'ltd', 'llp'])

function toWords(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((word) => word && !IGNORED.has(word))
}

const RANK: Record<Exclude<MatchKind, 'number' | 'similar'>, number> = {
  exact: 0,
  'starts-with': 1,
  words: 2,
}

export function createSearch(companies: Company[]) {
  const entries = companies.map((company) => ({
    company,
    name: toWords(company.name),
    oldName: toWords(company.oldName),
  }))
  const vocabulary = [...new Set(entries.flatMap((e) => [...e.name, ...e.oldName]))]
  const fuse = new Fuse(vocabulary, { includeScore: true, threshold: 0.35, ignoreLocation: true })
  const fields = ['name', 'oldName'] as const

  const byName = (a: Company, b: Company) =>
    a.name.localeCompare(b.name) || a.companyNumber.localeCompare(b.companyNumber)

  function searchNumber(id: string): SearchResult[] {
    const exact = companies.filter((c) => c.companyNumber === id)
    const found = exact.length ? exact : companies.filter((c) => c.companyNumber.includes(id))
    return [...found].sort(byName).map((company) => ({ company, kind: 'number', field: 'companyNumber' }))
  }

  function searchDirect(words: string[]): SearchResult[] {
    const phrase = words.join(' ')
    const found: (SearchResult & { rank: number })[] = []

    for (const entry of entries) {
      let best: (SearchResult & { rank: number }) | undefined
      fields.forEach((field, fieldIndex) => {
        const target = entry[field]
        if (!target.length) return
        const joined = target.join(' ')
        const kind =
          joined === phrase ? 'exact'
          : joined.startsWith(phrase) ? 'starts-with'
          : words.every((w) => target.some((t) => t.startsWith(w))) ? 'words'
          : null
        if (!kind) return
        // Same kind of match: the current name ranks above the old name.
        const rank = RANK[kind] * 2 + fieldIndex
        if (!best || rank < best.rank) best = { company: entry.company, kind, field, rank }
      })
      if (best) found.push(best)
    }

    return found
      .sort((a, b) => a.rank - b.rank || byName(a.company, b.company))
      .map(({ company, kind, field }) => ({ company, kind, field }))
  }

  function searchSimilar(words: string[]): SearchResult[] {
    // For each typed word, the known words that look like it (0 is a perfect match).
    const lookalikes = words.map((word) => {
      const scores = new Map<string, number>()
      if (word.length >= 3) {
        for (const { item, score = 1 } of fuse.search(word)) {
          if (Math.abs(item.length - word.length) <= 2) scores.set(item, score)
        }
      }
      for (const known of vocabulary) if (known.startsWith(word)) scores.set(known, 0)
      return scores
    })

    const found: (SearchResult & { score: number })[] = []

    for (const entry of entries) {
      let best: (SearchResult & { score: number }) | undefined
      for (const field of fields) {
        const target = entry[field]
        if (!target.length) continue
        // Every typed word must resemble some word in the company name.
        const score = lookalikes.reduce(
          (total, scores) => total + Math.min(...target.map((t) => scores.get(t) ?? Infinity)),
          0,
        )
        if (Number.isFinite(score) && (!best || score < best.score)) {
          best = { company: entry.company, kind: 'similar', field, score }
        }
      }
      if (best) found.push(best)
    }

    return found
      .sort(
        (a, b) =>
          a.score - b.score ||
          Number(a.field === 'oldName') - Number(b.field === 'oldName') ||
          byName(a.company, b.company),
      )
      .map(({ company, kind, field }) => ({ company, kind, field }))
  }

  return function search(query: string): SearchResult[] {
    const id = query.replace(/\s/g, '').toUpperCase()
    // Four digits in a row, or the LLPIN shape, means a company number (full or partial).
    if (/\d{4}/.test(id) || /^[A-Z]{3}-\d{1,4}$/.test(id)) return searchNumber(id)

    const words = toWords(query)
    if (!words.length) return []
    const direct = searchDirect(words)
    return direct.length ? direct : searchSimilar(words)
  }
}

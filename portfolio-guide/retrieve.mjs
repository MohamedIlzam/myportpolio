import { passages } from './knowledge.mjs'

const stopWords = new Set(
  'a about all am an and any are as at be been being built but by can could did do does for from get had has have he her him his how i if in into is it its just me more most my of on or our out please really say she should show some tell than that the their them then there these they this those to too up us very want was we were what when where which who why will with work would you your'.split(' ')
)

function tokenize(text) {
  return [...new Set(
    (String(text || '').toLowerCase().match(/[a-z0-9#+]+/g) ?? [])
      .filter(word => word.length > 1 && !stopWords.has(word))
      .map(word => word.replace(/(?:ies|ing|ed|s)$/, suffix => suffix === 'ies' ? 'y' : ''))
  )]
}

const BROAD_IDS = [
  'recruiter-hiring-fit',
  'profile-about',
  'oss-openclaw',
  'custodian-overview',
  'caltrack-overview',
  'oss-wso2'
]

export function retrieve(question, history = []) {
  const recentUser = history
    .filter(m => m.role === 'user')
    .slice(-2)
    .map(m => m.content)
    .join(' ')

  const qTerms = tokenize(question)
  const ctxTerms = tokenize(recentUser)

  const isBroad = /\b(hire|stand\s*out|strength|best|summary|overview|differentiat|unique|tell me about (yourself|him|mohamed|ilzam)|who are you|hello|hi|hey)\b/i.test(question)

  const scored = passages.map(p => {
    const titleTerms = new Set(tokenize(p.title))
    const tagTerms = new Set(p.tags.flatMap(t => tokenize(t)))
    const textTerms = new Set(tokenize(p.text))

    let score = 0
    for (const term of qTerms) {
      if (tagTerms.has(term)) score += 6
      else if (titleTerms.has(term)) score += 5
      else if (textTerms.has(term)) score += 2
    }
    for (const term of ctxTerms) {
      if (tagTerms.has(term) || titleTerms.has(term)) score += 1.5
    }
    return { passage: p, score }
  })

  const matched = scored
    .filter(item => item.score >= 2)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map(item => item.passage)

  if (isBroad || matched.length === 0) {
    const byId = new Map(passages.map(p => [p.id, p]))
    const broad = BROAD_IDS.map(id => byId.get(id)).filter(Boolean)
    const merged = [...matched]
    for (const p of broad) {
      if (merged.length >= 6) break
      if (!merged.some(m => m.id === p.id)) merged.push(p)
    }
    return merged
  }

  return matched
}

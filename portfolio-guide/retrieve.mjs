import { passages } from './knowledge.mjs'

const stopWords = new Set(
  'a about all am an and any anyone are as at be been being better but by can candidate candidates could compared did do does else everyone for from get had has have he her him his how i if in instead into is it its just make makes me more most my of on or other others our out people please really say she should show some someone tell than that the their them then there these they thing things this those to too up us very versus want was we were what when where which who why will with work would you your'.split(' ')
)

function tokenize(text) {
  return [...new Set(
    (String(text || '').toLowerCase().match(/[a-z0-9#+]+/g) ?? [])
      .filter(word => word.length > 1 && !stopWords.has(word))
      .map(word => word.replace(/(?:ies|ing|ed|s)$/, suffix => suffix === 'ies' ? 'y' : ''))
      .filter(word => word.length > 1 && !stopWords.has(word))
  )]
}

const BROAD_IDS = [
  'recruiter-hiring-fit',
  'oss-openclaw',
  'oss-wso2',
  'custodian-overview',
  'caltrack-overview',
  'beyond-tech-learning',
  'ds-messaging-overview'
]

export function retrieve(question, history = []) {
  const recentUser = history
    .filter(m => m.role === 'user')
    .slice(-2)
    .map(m => m.content)
    .join(' ')

  const qTerms = tokenize(question)
  const ctxTerms = tokenize(recentUser)

  const isBroad = /\b(hire|hiring|better|different|apart|stand\s*out|strength|strongest|best|top|pick|choose|compare|comparison|edge|advantage|value|bring|offer|pitch|impress|impressive|summary|overview|differentiat|unique|candidate|tell me about (yourself|him|mohamed|ilzam)|who are you|what (have you|did you) build|hello|hi|hey)\b/i.test(question)

  const scored = passages.map(p => {
    const titleTerms = new Set(tokenize(p.title))
    const tagTerms = new Set(p.tags.flatMap(t => tokenize(t)))
    const textTerms = new Set(tokenize(p.text))

    let score = 0
    for (const term of qTerms) {
      const inTags = tagTerms.has(term)
      const inTitle = titleTerms.has(term)
      if (inTags) score += 6
      if (inTitle) score += 4
      if (!inTags && !inTitle && textTerms.has(term)) score += 2
    }
    for (const term of ctxTerms) {
      if (tagTerms.has(term) || titleTerms.has(term)) score += 1.5
    }
    return { passage: p, score }
  })

  const topScore = scored.reduce((max, item) => Math.max(max, item.score), 0)
  const matched = scored
    .filter(item => item.score >= 2)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map(item => item.passage)

  if (isBroad || matched.length === 0 || (matched.length < 3 && topScore < 5)) {
    const byId = new Map(passages.map(p => [p.id, p]))
    const broad = BROAD_IDS.map(id => byId.get(id)).filter(Boolean)
    const merged = [...matched]
    for (const p of broad) {
      if (merged.length >= 7) break
      if (!merged.some(m => m.id === p.id)) merged.push(p)
    }
    return merged
  }

  return matched
}

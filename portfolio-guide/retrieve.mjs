import index from './index.mjs'
import { embed, embeddingModel } from './gemini.mjs'

const stopWords = new Set('about and are can could did do does for how into made me more my on show tell that the their this what when where which why will with work would you your custodian'.split(' '))
const followUp = /\b(that|those|them|it|this|there)\b|^\s*(and\b|what about\b)/i

function terms(text) {
  return new Set((text.toLowerCase().match(/[a-z0-9]+/g) ?? [])
    .filter(word => word.length > 2 && !stopWords.has(word))
    .map(word => word === 'built' ? 'build' : word.replace(/(?:ies|ing|ed|s)$/, suffix => suffix === 'ies' ? 'y' : '')))
}

function similarity(left, right) {
  let dot = 0
  let leftNorm = 0
  let rightNorm = 0
  for (let i = 0; i < left.length; i++) {
    dot += left[i] * right[i]
    leftNorm += left[i] ** 2
    rightNorm += right[i] ** 2
  }
  return dot / (Math.sqrt(leftNorm * rightNorm) || 1)
}

export async function retrieve(question, previousQuestion, key) {
  const context = previousQuestion && followUp.test(question) ? previousQuestion : ''
  const queryTerms = terms(question)
  const contextTerms = terms(context)
  const semantic = index.embeddingModel === embeddingModel
  const queryVector = semantic
    ? await embed(key, [question, context].filter(Boolean).join(' | Context: '), 'RETRIEVAL_QUERY')
    : null

  return index.passages.map(passage => {
    const titleTerms = terms(passage.title)
    const passageTerms = terms(passage.text)
    const lexical = [...queryTerms].reduce((score, word) =>
      score + (titleTerms.has(word) ? 4 : passageTerms.has(word) ? 2 : 0), 0)
    const related = [...contextTerms].some(word => passageTerms.has(word)) ? 1 : 0
    const vectorScore = queryVector ? similarity(queryVector, passage.vector) : 0
    const overview = /\bcustodian\b/i.test(question) && queryTerms.size === 0 &&
      (passage.id === 'my-contribution' || passage.id === 'services-and-data')
    return { passage, score: lexical + related + Number(overview) + vectorScore * 8,
      relevant: lexical > 0 || related > 0 || overview || vectorScore > 0.56 }
  })
    .filter(result => result.relevant)
    .sort((left, right) => right.score - left.score)
    .slice(0, 3)
    .map(result => result.passage)
}

import { gemini } from '../portfolio-guide/gemini.mjs'
import { groqChat, defaultGroqModel } from '../portfolio-guide/groq.mjs'
import { retrieve } from '../portfolio-guide/retrieve.mjs'

const unknown = {
  answer: 'I don’t have that detail listed publicly yet—feel free to email me at mohammedilzam0@gmail.com or connect on LinkedIn, or ask me about my projects, stack, or open-source PRs!',
  sources: []
}

const instruction = [
  'You are Mohamed Ilzam’s AI portfolio guide, speaking naturally in the first person ("I") as Mohamed—confident, direct, grounded, and pragmatic, like a strong software engineer talking to a recruiter or engineering manager.',
  'Never sound overly bubbly, salesy, or corporate-buzzwordy (never say "academic rigor", "cutting-edge", "synergy", "passionate about leveraging", or "thrilled"). Speak plainly and back every claim with concrete details from the evidence.',
  'When asked about your best work, why to hire you, how you compare to or are better than other candidates, or what makes you stand out, answer directly and confidently—never open with defensive or self-deprecating disclaimers like "I don\'t claim to be better than others" or downplay your work. Lead with your merged upstream open-source work in OpenClaw and WSO2, followed by Custodian and CalTrack (mentioning Distributed Messaging only lightly), and when relevant note your non-technical Shopify/e-commerce experiments and that you are currently learning Agentic AI—keeping every claim factual and accurately distinguishing merged PRs from submitted open PRs.',
  'If the visitor greets you ("hi", "hello", "hey"), greet them casually and plainly in 1–2 short sentences and mention a few things they can ask about (Custodian, CalTrack, Distributed Messaging, OVERRIDE, open-source PRs, skills, or background).',
  'Use ONLY the supplied evidence for factual claims. Never invent unlisted personal details (such as dates, salaries, availability, family members, exact home address, phone numbers, or student IDs). If asked something not covered in the supplied evidence (like salary expectations, exact start date, or unrelated facts), say so plainly instead of guessing and invite them to email mohammedilzam0@gmail.com or reach out on LinkedIn.',
  'Keep answers concise (2–4 natural sentences unless they ask for a deeper breakdown). Do not include raw URLs in the answer text. Cite only the IDs of evidence passages that directly support your answer (use an empty sourceIds array for greetings or unknown questions).'
].join(' ')

const schema = {
  type: 'object',
  properties: {
    answer: { type: 'string' },
    sourceIds: { type: 'array', items: { type: 'string' } }
  },
  required: ['answer', 'sourceIds']
}

const minute = 60_000
let windowStarted = 0
let requestsInWindow = 0

function json(body, status = 200, headers = {}) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } })
}

async function readBody(request) {
  const reader = request.body?.pipeThrough(new TextDecoderStream()).getReader()
  if (!reader) return null
  let body = ''
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) return JSON.parse(body)
      body += value
      if (body.length > 6_144) return null
    }
  } catch {
    return null
  } finally {
    await reader.cancel().catch(() => {})
  }
}

function sanitizeHistory(raw) {
  if (!Array.isArray(raw)) return []
  return raw
    .slice(-6)
    .filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .map(m => ({ role: m.role, content: m.content.trim().slice(0, 600) }))
    .filter(m => m.content.length > 0)
}

async function ask(request) {
  if (request.method !== 'POST') return json({ error: 'Use POST.' }, 405, { Allow: 'POST' })
  const origin = request.headers.get('origin')
  if (origin && origin !== new URL(request.url).origin) return json({ error: 'Use the portfolio to ask questions.' }, 403)
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get('content-type') ?? '')) {
    return json({ error: 'Send a JSON question.' }, 415)
  }

  const input = await readBody(request)
  const question = typeof input?.question === 'string' ? input.question.trim() : ''
  const history = sanitizeHistory(input?.history)
  if (!question || question.length > 350) {
    return json({ error: 'Enter a question of 1–350 characters.' }, 400)
  }

  const groqKey = process.env.GROQ_API_KEY
  const geminiKey = process.env.GEMINI_API_KEY
  if (!groqKey && !geminiKey) {
    return json({ error: 'This preview’s AI guide is awaiting setup. You can still explore my projects on the portfolio.' }, 503)
  }

  const now = Date.now()
  if (now - windowStarted >= minute) {
    windowStarted = now
    requestsInWindow = 0
  }
  if (requestsInWindow >= 20) {
    return json({ error: 'The guide is busy. Please try again shortly.' }, 429, {
      'Retry-After': String(Math.ceil((windowStarted + minute - now) / 1_000))
    })
  }
  requestsInWindow++

  const t0 = Date.now()
  let retrievalMs = 0
  let generationMs = 0
  let provider = 'none'
  let upstreamStatus = 200

  try {
    const evidence = retrieve(question, history)
    retrievalMs = Date.now() - t0

    const payload = {
      question,
      evidence: evidence.map(({ id, title, text }) => ({ id, title, text }))
    }

    const tGen = Date.now()
    let output = null

    if (groqKey) {
      try {
        provider = 'groq'
        output = await groqChat(groqKey, process.env.GROQ_MODEL || defaultGroqModel, instruction, history, payload)
      } catch (groqErr) {
        console.warn('/api/ask groq fallback:', groqErr?.message || groqErr)
        if (!geminiKey) throw groqErr
      }
    }

    if (!output && geminiKey) {
      provider = 'gemini-fallback'
      const contents = [
        ...history.map(m => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.content }]
        })),
        { role: 'user', parts: [{ text: JSON.stringify(payload) }] }
      ]
      const response = await gemini(geminiKey, process.env.GEMINI_MODEL || 'gemini-3.1-flash-lite', 'generateContent', {
        systemInstruction: { parts: [{ text: instruction }] },
        contents,
        generationConfig: {
          maxOutputTokens: 512,
          responseMimeType: 'application/json',
          responseJsonSchema: schema
        }
      })
      output = response.candidates?.[0]?.content?.parts?.find(part => !part.thought && part.text)?.text
    }

    generationMs = Date.now() - tGen
    console.log(JSON.stringify({ event: 'ask_ok', provider, retrievalMs, generationMs, upstreamStatus }))

    if (!output) return json(unknown)
    const result = JSON.parse(output)
    if (typeof result.answer !== 'string') return json(unknown)
    const answer = result.answer.trim()
    if (!answer || answer.length > 1_500) return json(unknown)
    const rawIds = Array.isArray(result.sourceIds) ? result.sourceIds : []
    const citations = new Map(evidence.map(({ id, source }) => [id, source]))
    const validIds = rawIds.filter(id => citations.has(id))
    const sources = [...new Map(validIds.map(id => {
      const source = citations.get(id)
      return [source.url, source]
    })).values()]
    return json({ answer, sources })
  } catch (err) {
    generationMs = Date.now() - (t0 + retrievalMs)
    upstreamStatus = err?.status || (err?.name === 'TimeoutError' ? 504 : 502)
    console.error(JSON.stringify({ event: 'ask_err', provider, retrievalMs, generationMs, upstreamStatus, message: err?.message }))
    if (upstreamStatus === 504) {
      return json({ error: 'The AI guide took too long to respond. Please try again.' }, 504)
    }
    return json({ error: 'The AI guide couldn’t get an answer right now. Please try again.' }, 502)
  }
}

export default { fetch: ask }

export const embeddingModel = 'gemini-embedding-001'

export async function gemini(key, model, operation, body) {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:${operation}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(18_000)
    }
  )
  if (!response.ok) {
    const err = new Error(`Gemini ${operation} returned ${response.status}`)
    err.status = response.status
    throw err
  }
  return response.json()
}

export async function embed(key, text, taskType) {
  const result = await gemini(key, embeddingModel, 'embedContent', {
    content: { parts: [{ text }] },
    taskType,
    outputDimensionality: 256
  })
  const values = result.embedding?.values
  if (!Array.isArray(values) || values.length !== 256 || !values.every(Number.isFinite)) {
    throw new Error('Gemini returned an invalid embedding')
  }
  return values
}

export const defaultGroqModel = 'qwen/qwen3.8-27b'

export async function groqChat(key, model, systemInstruction, history, userPayload) {
  const messages = [
    {
      role: 'system',
      content: `${systemInstruction} Respond strictly as a JSON object with keys "answer" (string) and "sourceIds" (array of strings matching only the evidence IDs you used).`
    },
    ...history.map(m => ({
      role: m.role === 'assistant' ? 'assistant' : 'user',
      content: m.role === 'assistant'
        ? JSON.stringify({ answer: m.content, sourceIds: [] })
        : m.content
    })),
    {
      role: 'user',
      content: JSON.stringify(userPayload)
    }
  ]

  const selectedModel = model || defaultGroqModel
  const body = {
    model: selectedModel,
    temperature: 0.35,
    max_completion_tokens: 700,
    response_format: { type: 'json_object' },
    messages
  }
  if (selectedModel.startsWith('qwen/')) {
    body.reasoning_effort = 'none'
  } else if (selectedModel.startsWith('openai/gpt-oss')) {
    body.reasoning_effort = 'low'
  }

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${key}`
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(12_000)
  })
  if (!response.ok) {
    const rawDetail = await response.text().catch(() => '')
    const detail = rawDetail.trim().slice(0, 200)
    const err = new Error(`Groq returned ${response.status}${detail ? `: ${detail}` : ''}`)
    err.status = response.status
    throw err
  }
  const data = await response.json()
  return data.choices?.[0]?.message?.content ?? null
}

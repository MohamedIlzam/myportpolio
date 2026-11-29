const guide = document.querySelector('#portfolio-chat')
const launcher = document.querySelector('.portfolio-chat-launcher')
const conversation = guide.querySelector('[role="log"]')
const form = guide.querySelector('.portfolio-chat-form')
const input = form.querySelector('input')
const buttons = [...guide.querySelectorAll('button:not(.portfolio-chat-close)')]
let previousQuestion = ''
let pending = false

launcher.hidden = false
window.setTimeout(() => launcher.classList.add('peek'), 2_000)
launcher.addEventListener('click', () => guide.showModal())
guide.addEventListener('close', () => launcher.focus())

function message(text, className) {
  const line = document.createElement('p')
  line.className = className
  line.textContent = text
  conversation.append(line)
  conversation.scrollTop = conversation.scrollHeight
  return line
}

async function send(question) {
  if (!question || pending) return
  pending = true
  buttons.forEach(button => { button.disabled = true })
  input.value = ''
  message(question, 'portfolio-chat-question')
  const reply = message('Looking through my project notes…', 'portfolio-chat-reply')
  try {
    const response = await fetch('/api/ask', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, previousQuestion }),
      signal: AbortSignal.timeout(25_000)
    })
    const result = await response.json()
    reply.textContent = response.ok ? result.answer : result.error
    if (response.ok && result.sources.length) {
      const sources = document.createElement('ul')
      sources.className = 'portfolio-chat-sources'
      for (const source of result.sources) {
        const item = document.createElement('li')
        const link = document.createElement('a')
        link.href = source.url
        link.target = '_blank'
        link.rel = 'noopener noreferrer'
        link.textContent = source.label
        item.append(link)
        sources.append(item)
      }
      reply.after(sources)
      if (!previousQuestion || !/\b(that|those|them|it|this|there)\b|^\s*(and\b|what about\b)/i.test(question)) {
        previousQuestion = question
      }
    }
  } catch {
    reply.textContent = 'The guide couldn’t connect. Please try again.'
  } finally {
    pending = false
    buttons.forEach(button => { button.disabled = false })
    conversation.scrollTop = conversation.scrollHeight
  }
}

form.addEventListener('submit', event => {
  event.preventDefault()
  send(input.value.trim())
})
for (const button of guide.querySelectorAll('.portfolio-chat-starters button')) {
  button.addEventListener('click', () => {
    input.focus()
    send(button.textContent.trim())
  })
}

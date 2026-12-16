const guide = document.querySelector('#portfolio-chat')
const launcher = document.querySelector('.portfolio-chat-launcher')
const conversation = guide.querySelector('[role="log"]')
const form = guide.querySelector('.portfolio-chat-form')
const input = form.querySelector('input')
const buttons = [...guide.querySelectorAll('button:not(.portfolio-chat-close)')]
const history = []
let pending = false

launcher.hidden = false
window.setTimeout(() => launcher.classList.add('peek'), 2_000)
launcher.addEventListener('click', () => guide.showModal())
guide.addEventListener('close', () => launcher.focus({ preventScroll: true }))

function inPageHash(url) {
  if (typeof url !== 'string') return ''
  if (url.startsWith('#') && url.length > 1) return url
  try {
    const parsed = new URL(url, window.location.href)
    const isPortfolioHost = parsed.origin === window.location.origin || parsed.hostname === 'mohamedilzam.vercel.app'
    if (isPortfolioHost && (parsed.pathname === '/' || parsed.pathname === window.location.pathname) && parsed.hash.length > 1) {
      return parsed.hash
    }
  } catch {}
  return ''
}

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
  const reply = message('Thinking…', 'portfolio-chat-reply')
  try {
    const response = await fetch('/api/ask', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, history: history.slice(-6) }),
      signal: AbortSignal.timeout(25_000)
    })
    const result = await response.json()
    reply.textContent = response.ok ? result.answer : result.error
    if (response.ok) {
      history.push({ role: 'user', content: question }, { role: 'assistant', content: result.answer })
      if (history.length > 6) history.splice(0, history.length - 6)
    }
    if (response.ok && result.sources?.length) {
      const sources = document.createElement('ul')
      sources.className = 'portfolio-chat-sources'
      for (const source of result.sources) {
        const item = document.createElement('li')
        const link = document.createElement('a')
        const hash = inPageHash(source.url)
        link.textContent = source.label
        if (hash) {
          link.href = hash
          link.addEventListener('click', event => {
            const section = document.querySelector(hash)
            if (!section) return
            event.preventDefault()
            guide.close()
            section.scrollIntoView({ behavior: 'smooth', block: 'start' })
            window.history.replaceState(null, '', hash)
          })
        } else {
          link.href = source.url
          link.target = '_blank'
          link.rel = 'noopener noreferrer'
        }
        item.append(link)
        sources.append(item)
      }
      reply.after(sources)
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

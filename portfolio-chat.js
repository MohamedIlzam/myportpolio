const guide = document.querySelector('#portfolio-chat')
const launcher = document.querySelector('.portfolio-chat-launcher')
const conversation = guide.querySelector('[role="log"]')
const form = guide.querySelector('.portfolio-chat-form')
const input = form.querySelector('input')
const buttons = [...guide.querySelectorAll('button:not(.portfolio-chat-close)')]
const history = []
let pending = false

launcher.hidden = false
initMascotDrop()
launcher.addEventListener('click', () => guide.showModal())
guide.addEventListener('close', () => launcher.focus({ preventScroll: true }))

function initMascotDrop() {
  if (window.matchMedia('(prefers-reduced-motion: reduce), (max-width: 600px)').matches) return
  const rope = launcher.querySelector('.mascot-rope')
  const figure = launcher.querySelector('.mascot-figure')
  if (!rope || !figure) return

  let anchorX = 0
  let restHandY = 0
  let midY = 0
  let x = 0
  let y = -60
  let vy = 0
  let angle = 0.22
  let omega = 0
  let phase = 'drop1'
  let catchTimer = 0
  let ropeTipX = 0
  let ropeTipY = 0
  let ropeVy = 0
  let ropeGone = false
  let started = false
  let rafId = 0
  let lastTime = 0

  function measure() {
    const rect = launcher.getBoundingClientRect()
    anchorX = rect.right - 34
    restHandY = rect.top - 52
    midY = Math.max(90, restHandY * 0.48)
  }

  function render() {
    const deg = (angle * 180) / Math.PI
    if (!ropeGone) {
      rope.setAttribute('x1', anchorX.toFixed(1))
      rope.setAttribute('y1', '0')
      rope.setAttribute('x2', ropeTipX.toFixed(1))
      rope.setAttribute('y2', Math.max(0, ropeTipY).toFixed(1))
    }
    figure.setAttribute('transform', `translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${deg.toFixed(2)})`)
  }

  function step(now) {
    const dt = Math.min(0.033, Math.max(0.001, (now - lastTime) / 1000))
    lastTime = now

    if (phase === 'drop1') {
      vy += 2600 * dt
      y += vy * dt
      x = anchorX + Math.sin(angle) * 28
      ropeTipX = x
      ropeTipY = Math.max(0, y)
      if (y >= midY) {
        phase = 'catch1'
        catchTimer = 0
        omega -= 2.2
      }
    } else if (phase === 'catch1') {
      catchTimer += dt
      const ay = -190 * (y - midY) - 11 * vy
      vy += ay * dt
      y += vy * dt

      const aa = -24 * angle - 2.6 * omega
      omega += aa * dt
      angle += omega * dt

      x = anchorX + Math.sin(angle) * 28
      ropeTipX = x
      ropeTipY = Math.max(0, y)

      if (catchTimer >= 0.75) {
        phase = 'drop2'
        vy = 60
        ropeVy = -520
      }
    } else if (phase === 'drop2') {
      vy += 2800 * dt
      y += vy * dt
      const ease = Math.min(1, 8 * dt)
      x += (anchorX - x) * ease
      angle += (0 - angle) * ease

      if (y >= restHandY) {
        y = restHandY
        if (vy > 140) {
          vy = -vy * 0.3
        } else {
          phase = 'landed'
          vy = 0
          x = anchorX
          angle = 0
        }
      }
    }

    if ((phase === 'drop2' || phase === 'landed') && !ropeGone) {
      ropeVy -= 3600 * dt
      ropeTipY += ropeVy * dt
      ropeTipX += (anchorX - ropeTipX) * Math.min(1, 10 * dt)
      if (ropeTipY <= 0) {
        ropeTipY = 0
        ropeGone = true
        rope.style.opacity = '0'
      }
    }

    render()

    if (phase === 'landed' && ropeGone) {
      rafId = 0
      return
    }
    rafId = window.requestAnimationFrame(step)
  }

  function runLoop() {
    if (rafId) return
    lastTime = performance.now()
    rafId = window.requestAnimationFrame(step)
  }

  window.setTimeout(() => {
    measure()
    x = anchorX + Math.sin(angle) * 28
    ropeTipX = x
    ropeTipY = 0
    started = true
    launcher.classList.add('dropped')
    render()
    runLoop()
  }, 1_000)

  launcher.addEventListener('mouseenter', () => {
    if (!started || phase !== 'landed') return
    measure()
    phase = 'drop2'
    vy = -210
    runLoop()
  })

  window.addEventListener('resize', () => {
    if (!started) return
    measure()
    if (!rafId && phase === 'landed') {
      x = anchorX
      y = restHandY
      render()
    }
  })
}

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

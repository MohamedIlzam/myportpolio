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
  input.value = ''
  message(question, 'portfolio-chat-question')
  message('The AI portfolio guide is currently under development. In the meantime, feel free to explore my projects above or reach out via Contact!', 'portfolio-chat-reply')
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

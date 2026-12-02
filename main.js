const header = document.querySelector('.top')
const syncHeader = () => header.classList.toggle('scrolled', window.scrollY > 24)
syncHeader()
window.addEventListener('scroll', syncHeader, { passive: true })

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
const finePointer = matchMedia('(pointer: fine)')
const hero = document.querySelector('.hero')
const artwork = document.querySelector('.hero-art')

hero.addEventListener('pointermove', (event) => {
  if (reducedMotion.matches || !finePointer.matches) return
  const bounds = hero.getBoundingClientRect()
  artwork.style.setProperty('--shift-x', `${(event.clientX - bounds.left - bounds.width / 2) / 34}px`)
  artwork.style.setProperty('--shift-y', `${(event.clientY - bounds.top - bounds.height / 2) / 34}px`)
})
hero.addEventListener('pointerleave', () => {
  artwork.style.removeProperty('--shift-x')
  artwork.style.removeProperty('--shift-y')
})

const reveal = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue
    if (!reducedMotion.matches) entry.target.classList.add('entered')
    reveal.unobserve(entry.target)
  }
}, { threshold: 0.12 })
document.querySelectorAll('.reveal').forEach((element) => reveal.observe(element))

const videoVisibility = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    const video = entry.target
    const stage = video.closest('.media-stage')
    const showingArch = stage?.classList.contains('show-arch')
    if (entry.isIntersecting && !showingArch && !video.closest('.feature.is-deep')) {
      if (!reducedMotion.matches) video.play().catch(() => {})
    } else if (!video.paused) {
      video.pause()
    }
  }
}, { threshold: 0.4 })

for (const pill of document.querySelectorAll('.mode-pill')) {
  const stage = pill.previousElementSibling
  const video = stage.querySelector('video')
  for (const btn of pill.querySelectorAll('button[data-mode]')) {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.mode
      const isArch = mode === 'arch'
      pill.dataset.active = mode
      stage.classList.toggle('show-arch', isArch)
      for (const tab of pill.querySelectorAll('button[data-mode]')) {
        tab.setAttribute('aria-selected', String(tab === btn))
      }
      if (!video || video.hidden) return
      if (isArch) {
        if (!video.paused) video.pause()
      } else if (!reducedMotion.matches) {
        video.play().catch(() => {})
      }
    })
  }
}

for (const arch of document.querySelectorAll('.arch-layer')) {
  const link = arch.querySelector('.arch-link')
  const img = link?.querySelector('img')
  const placeholder = arch.querySelector('.arch-placeholder')
  if (!img || !placeholder) continue
  const sync = (ok) => {
    link.hidden = !ok
    placeholder.hidden = ok
  }
  img.addEventListener('load', () => sync(true))
  img.addEventListener('error', () => sync(false))
  if (img.complete && img.naturalWidth === 0) sync(false)
}

for (const slot of document.querySelectorAll('[data-video]')) {
  const video = slot.querySelector('video')
  const fallback = slot.querySelector('.fallback')
  const setAvailable = (available) => {
    video.hidden = !available
    fallback.hidden = available
    if (available) videoVisibility.observe(video)
    else videoVisibility.unobserve(video)
  }
  video.addEventListener('loadedmetadata', () => setAvailable(true))
  video.addEventListener('error', () => setAvailable(false))
  video.muted = true
  video.preload = 'metadata'
  video.src = slot.dataset.video
}

const button = document.querySelector('#repair')
const replica = document.querySelector('#stale')
const version = document.querySelector('#version')
const status = document.querySelector('#cluster-status')
button.addEventListener('click', () => {
  const repaired = replica.classList.toggle('synced')
  version.textContent = repaired ? 'v12' : 'v11'
  status.textContent = repaired
    ? 'The quorum returns v12. Background read repair updates replica C to v12.'
    : 'A and B have v12. Replica C is one version behind.'
  button.textContent = repaired ? 'Reset simulation' : 'Run quorum read'
})

const stackMarquee = document.querySelector('.tech-stack-marquee')
const stackTrack = document.querySelector('.tech-stack-track')
const stackGroup = document.querySelector('.tech-stack-group')
const stackPrev = document.querySelector('.stack-prev')
const stackNext = document.querySelector('.stack-next')

if (stackMarquee && stackTrack && stackGroup) {
  const mobileStack = matchMedia('(max-width: 740px), (hover: none) and (pointer: coarse)')
  let paused = false
  let resumeTimer = 0
  let holdUntil = 0
  let autoDir = 1
  let lastTs = 0
  let offset = 0

  const getMax = () => Math.max(0, stackGroup.scrollWidth - stackMarquee.clientWidth)

  const applyOffset = (next, smooth = false) => {
    if (mobileStack.matches) {
      stackTrack.style.transform = ''
      return
    }
    const maxOffset = getMax()
    offset = Math.max(0, Math.min(maxOffset, next))
    stackTrack.classList.toggle('is-auto', !smooth)
    stackTrack.style.transform = `translate3d(${-offset}px, 0, 0)`
    if (stackPrev) stackPrev.disabled = offset <= 1
    if (stackNext) stackNext.disabled = offset >= maxOffset - 1
  }

  const pauseBriefly = () => {
    paused = true
    clearTimeout(resumeTimer)
    resumeTimer = setTimeout(() => { paused = false }, 2400)
  }

  const stepMarquee = (ts) => {
    if (!mobileStack.matches) {
      const maxOffset = getMax()
      if (!paused && !reducedMotion.matches && maxOffset > 2) {
        if (!lastTs) lastTs = ts
        const dt = Math.min(ts - lastTs, 64)
        lastTs = ts
        if (ts >= holdUntil) {
          const next = offset + autoDir * ((dt * 30) / 1000)
          if (next >= maxOffset) {
            applyOffset(maxOffset, false)
            autoDir = -1
            holdUntil = ts + 1800
          } else if (next <= 0) {
            applyOffset(0, false)
            autoDir = 1
            holdUntil = ts + 1800
          } else {
            applyOffset(next, false)
          }
        }
      } else {
        lastTs = 0
      }
    } else {
      lastTs = 0
    }
    requestAnimationFrame(stepMarquee)
  }
  applyOffset(0, false)
  requestAnimationFrame(stepMarquee)

  const nudge = (dir) => {
    if (mobileStack.matches) return
    pauseBriefly()
    autoDir = dir
    const card = stackGroup.querySelector('.tech-stack-card')
    const step = (card?.offsetWidth || 260) + 16
    applyOffset(offset + dir * step, !reducedMotion.matches)
  }

  let touchStartX = 0
  let touchStartOffset = 0
  stackMarquee.addEventListener('touchstart', (e) => {
    if (mobileStack.matches) return
    pauseBriefly()
    touchStartX = e.touches[0].clientX
    touchStartOffset = offset
  }, { passive: true })
  stackMarquee.addEventListener('touchmove', (e) => {
    if (mobileStack.matches) return
    const dx = touchStartX - e.touches[0].clientX
    applyOffset(touchStartOffset + dx, false)
  }, { passive: true })

  stackPrev?.addEventListener('click', () => nudge(-1))
  stackNext?.addEventListener('click', () => nudge(1))
  for (const card of stackGroup.querySelectorAll('.tech-stack-card')) {
    card.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse') return
      const viewW = stackMarquee.clientWidth
      const expandedW = Math.min(560, Math.max(410, window.innerWidth * 0.44))
      const pad = 28
      const cardLeft = card.offsetLeft
      const visibleLeft = cardLeft - offset
      const projectedRight = visibleLeft + expandedW
      if (visibleLeft < pad) {
        applyOffset(cardLeft - pad, true)
      } else if (projectedRight > viewW - pad) {
        applyOffset(cardLeft + expandedW - viewW + pad, true)
      }
    })
    card.addEventListener('click', () => {
      if (matchMedia('(hover: none)').matches) {
        card.classList.toggle('is-expanded')
      }
    })
  }
  stackMarquee.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') { paused = true; clearTimeout(resumeTimer) }
  })
  stackMarquee.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse') paused = false
  })
  window.addEventListener('resize', () => applyOffset(offset, false))
}

for (const btn of document.querySelectorAll('.see-more-btn')) {
  const card = btn.closest('.feature')
  const copy = card?.querySelector('.feature-copy')
  const deep = card?.querySelector('.feature-deep')
  const video = card?.querySelector('video')
  if (!card || !copy || !deep) continue

  btn.addEventListener('click', () => {
    const desktop = window.innerWidth > 740 && !reducedMotion.matches
    const firstLeft = desktop ? copy.getBoundingClientRect().left : 0
    const nextDeep = !card.classList.contains('is-deep')

    card.classList.toggle('is-deep', nextDeep)
    btn.setAttribute('aria-expanded', String(nextDeep))
    deep.setAttribute('aria-hidden', String(!nextDeep))
    if (['custodian', 'caltrack', 'messaging', 'override'].includes(card.id)) {
      deep.inert = !nextDeep
      const art = card.querySelector('.feature-art')
      if (art) { art.inert = nextDeep; art.setAttribute('aria-hidden', String(nextDeep)) }
      if (nextDeep) deep.scrollTop = 0
    }
    btn.innerHTML = nextDeep
      ? '<span aria-hidden="true">←</span> Back'
      : (['custodian', 'caltrack', 'messaging', 'override'].includes(card.id) ? 'Technical deep dive' : 'See more') + ' <span aria-hidden="true">→</span>'

    if (nextDeep && video && !video.paused) video.pause()

    if (desktop) {
      const dx = firstLeft - copy.getBoundingClientRect().left
      copy.style.transition = 'none'
      copy.style.transform = `translateX(${dx}px)`
      copy.getBoundingClientRect()
      copy.style.transition = 'transform .48s cubic-bezier(.22, 1, .36, 1)'
      copy.style.transform = 'translateX(0)'
    }
  })
}


for (const custodianPanel of document.querySelectorAll('#custodian-deep, #caltrack-deep, #messaging-deep, #override-deep')) {
  for (const jump of custodianPanel.querySelectorAll('.cust-jump a')) {
    jump.addEventListener('click', event => {
      const target = document.getElementById(jump.getAttribute('href').slice(1))
      if (!target || !custodianPanel.contains(target)) return
      event.preventDefault()
      const offset = target.getBoundingClientRect().top - custodianPanel.getBoundingClientRect().top
      custodianPanel.scrollTo({ top: custodianPanel.scrollTop + offset - 12, behavior: reducedMotion.matches ? 'auto' : 'smooth' })
    })
  }
}

const moreProjects = document.querySelector('#more-projects')
if (moreProjects) {
  const grid = moreProjects.querySelector('.more-projects-grid')
  const reset = moreProjects.querySelector('.more-projects-reset')
  const cards = [...grid.querySelectorAll('.more-project')].map(element => ({
    element,
    title: element.querySelector('h3'),
    button: element.querySelector('.more-project-open'),
    details: element.querySelector('.more-project-details')
  }))
  let selected = null

  function select(next) {
    const previous = selected
    selected = next
    grid.classList.toggle('has-selection', !!next)
    reset.hidden = !next

    for (const card of cards) {
      const active = card === next
      card.element.classList.toggle('is-selected', active)
      card.button.setAttribute('aria-expanded', String(active))
      card.button.hidden = active
      card.details.hidden = !active
      if (active) {
        card.element.scrollTop = 0
        card.details.scrollTop = 0
      }
    }

    const target = next ? next.title : previous?.button
    target?.focus({ preventScroll: true })
    target?.scrollIntoView({ block: 'nearest', behavior: 'instant' })
  }

  for (const card of cards) {
    card.button.hidden = false
    card.button.addEventListener('click', () => select(card))
  }
  reset.addEventListener('click', () => select(null))
}

for (const projectCard of document.querySelectorAll('.more-project')) {
  const nav = projectCard.querySelector('.kodikara-jump')
  nav?.addEventListener('click', event => {
    const link = event.target.closest('a')
    if (!link) return

    const target = document.getElementById(link.hash.slice(1))
    if (!target || !projectCard.contains(target)) return

    event.preventDefault()
    const offset = target.getBoundingClientRect().top - projectCard.getBoundingClientRect().top
    target.focus({ preventScroll: true })
    projectCard.scrollTo({
      top: projectCard.scrollTop + offset - nav.offsetHeight - 8,
      behavior: reducedMotion.matches ? 'instant' : 'smooth'
    })
  })
}

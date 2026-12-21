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

const stackTabs = document.querySelectorAll('.stack-tab')
const stackTiles = document.querySelectorAll('.stack-tile')

if (stackTabs.length && stackTiles.length) {
  const applyStackFilter = (filter, animate = true) => {
    for (const tab of stackTabs) {
      const active = tab.dataset.filter === filter
      tab.classList.toggle('is-active', active)
      tab.setAttribute('aria-selected', String(active))
    }
    let idx = 0
    for (const tile of stackTiles) {
      const cats = (tile.dataset.cats || '').split(/\s+/)
      const show = cats.includes(filter)
      tile.hidden = !show
      tile.classList.remove('is-entering')
      if (show && animate && !reducedMotion.matches) {
        tile.style.animationDelay = `${Math.min(idx * 22, 240)}ms`
        void tile.offsetWidth
        tile.classList.add('is-entering')
        idx++
      } else {
        tile.style.animationDelay = ''
      }
    }
  }

  for (const tab of stackTabs) {
    tab.addEventListener('click', () => applyStackFilter(tab.dataset.filter, true))
  }
  applyStackFilter('core', false)
}

for (const btn of document.querySelectorAll('.see-more-btn')) {
  const card = btn.closest('.feature')
  const copy = card?.querySelector('.feature-copy')
  const deep = card?.querySelector('.feature-deep')
  const video = card?.querySelector('video')
  if (!card || !copy || !deep) continue

  const isFullDeep = ['custodian', 'caltrack', 'messaging', 'override'].includes(card.id)
  const backBtn = deep.querySelector('.cust-back-btn')

  const toggleDeep = () => {
    const desktop = window.innerWidth > 740 && !reducedMotion.matches
    const firstLeft = desktop && !isFullDeep ? copy.getBoundingClientRect().left : 0
    const nextDeep = !card.classList.contains('is-deep')

    card.classList.toggle('is-deep', nextDeep)
    btn.setAttribute('aria-expanded', String(nextDeep))
    deep.setAttribute('aria-hidden', String(!nextDeep))
    if (['custodian', 'caltrack', 'messaging', 'override'].includes(card.id)) {
      deep.inert = !nextDeep
      const art = card.querySelector('.feature-art')
      if (art) { art.inert = nextDeep; art.setAttribute('aria-hidden', String(nextDeep)) }
      if (isFullDeep) { copy.inert = nextDeep; copy.setAttribute('aria-hidden', String(nextDeep)) }
      if (nextDeep) deep.scrollTop = 0
    }
    btn.innerHTML = nextDeep
      ? '<span aria-hidden="true">←</span> Back'
      : (['custodian', 'caltrack', 'messaging', 'override'].includes(card.id) ? 'Technical deep dive' : 'See more') + ' <span aria-hidden="true">→</span>'

    if (nextDeep && video && !video.paused) video.pause()

    if (desktop && !isFullDeep) {
      const dx = firstLeft - copy.getBoundingClientRect().left
      copy.style.transition = 'none'
      copy.style.transform = `translateX(${dx}px)`
      copy.getBoundingClientRect()
      copy.style.transition = 'transform .48s cubic-bezier(.22, 1, .36, 1)'
      copy.style.transform = 'translateX(0)'
    }
  }

  btn.addEventListener('click', toggleDeep)
  backBtn?.addEventListener('click', () => {
    toggleDeep()
    btn.focus({ preventScroll: true })
  })
}


for (const custodianPanel of document.querySelectorAll('#custodian-deep, #caltrack-deep, #messaging-deep, #override-deep')) {
  for (const jump of custodianPanel.querySelectorAll('.cust-jump a')) {
    jump.addEventListener('click', event => {
      const target = document.getElementById(jump.getAttribute('href').slice(1))
      if (!target || !custodianPanel.contains(target)) return
      event.preventDefault()
      const offset = target.getBoundingClientRect().top - custodianPanel.getBoundingClientRect().top
      const stickyBar = custodianPanel.querySelector('.cust-sticky-bar')
      const pad = stickyBar ? stickyBar.offsetHeight + 18 : 12
      custodianPanel.scrollTo({ top: custodianPanel.scrollTop + offset - pad, behavior: reducedMotion.matches ? 'auto' : 'smooth' })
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

const ossSection = document.querySelector('#open-source')
if (ossSection) {
  const ossButtons = [...ossSection.querySelectorAll('.oss-filter')]
  const ossItems = [...ossSection.querySelectorAll('.oss-item')]
  const ossCount = ossSection.querySelector('.oss-count')
  const ossScroll = ossSection.querySelector('.oss-scroll')

  const syncOssFade = () => {
    if (!ossScroll) return
    const { scrollTop, clientHeight, scrollHeight } = ossScroll
    const remaining = Math.max(0, scrollHeight - clientHeight - scrollTop)
    const topFade = scrollTop > 2 ? Math.min(34, Math.round(scrollTop)) : 0
    const bottomFade = remaining > 2 ? Math.min(92, Math.round(remaining)) : 0
    ossScroll.style.setProperty('--oss-top-stop', topFade > 0 ? 'transparent' : '#000')
    ossScroll.style.setProperty('--oss-fade-top', `${topFade}px`)
    ossScroll.style.setProperty('--oss-bottom-stop', bottomFade > 0 ? 'transparent' : '#000')
    ossScroll.style.setProperty('--oss-fade-bottom', `${bottomFade}px`)
  }

  const applyOssFilter = (filter) => {
    for (const btn of ossButtons) {
      const active = btn.dataset.ossFilter === filter
      btn.classList.toggle('is-active', active)
      btn.setAttribute('aria-pressed', String(active))
    }
    let shown = 0
    for (const item of ossItems) {
      const match = filter === 'all' || item.dataset.status === filter
      item.hidden = !match
      if (match) shown++
    }
    if (ossCount) {
      ossCount.textContent = `${String(shown).padStart(2, '0')} ${shown === 1 ? 'PR' : 'PRs'}`
    }
    if (ossScroll) ossScroll.scrollTop = 0
    syncOssFade()
  }

  for (const btn of ossButtons) {
    btn.addEventListener('click', () => applyOssFilter(btn.dataset.ossFilter || 'all'))
  }

  if (ossScroll) {
    ossScroll.addEventListener('scroll', syncOssFade, { passive: true })
    window.addEventListener('resize', syncOssFade, { passive: true })
    if (typeof ResizeObserver === 'function') {
      new ResizeObserver(syncOssFade).observe(ossScroll)
    }
    syncOssFade()
    requestAnimationFrame(syncOssFade)
  }
}

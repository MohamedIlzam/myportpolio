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
    if (entry.isIntersecting && !showingArch) {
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

const custodianDetails = document.querySelector('.custodian-details')
if (custodianDetails) {
  const custodianCopy = custodianDetails.closest('.custodian-copy')
  const custodianSummary = custodianDetails.querySelector('summary')
  const custodianHeading = custodianDetails.querySelector('h4')
  const custodianBack = custodianDetails.querySelector('.custodian-back')
  const custodianDesktop = matchMedia('(min-width: 56rem)')

  custodianDetails.addEventListener('toggle', () => {
    if (!custodianDetails.open || !custodianDesktop.matches) return

    const panelTop = custodianCopy.getBoundingClientRect().top
    const headingTop = custodianHeading.getBoundingClientRect().top
    custodianHeading.focus({ preventScroll: true })
    custodianCopy.scrollTo({
      top: custodianCopy.scrollTop + headingTop - panelTop - 24,
      behavior: reducedMotion.matches ? 'instant' : 'smooth'
    })
  })

  custodianBack.addEventListener('click', () => {
    custodianDetails.open = false
    if (custodianDesktop.matches) custodianCopy.scrollTop = 0
    custodianSummary.focus({ preventScroll: custodianDesktop.matches })
  })
  custodianBack.hidden = false
}

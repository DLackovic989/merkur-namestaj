// GSAP animacije za Merkur Nameštaj: ulazak hero sekcije i animacije na skrol.
(() => {
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
if (reduce || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {window.merkurIntro?.finish(); return}
gsap.registerPlugin(ScrollTrigger)
const q = s => document.querySelector(s), qa = s => [...document.querySelectorAll(s)]

// Brojači: odmah na 0 (pre prvog iscrtavanja) da nema skoka sa konačnih brojeva.
const counters = qa('[data-count]').map(el => {
  const c = { el, end: +el.dataset.count, strong: el.closest('strong'), o: { v: 0 } }
  el.textContent = '0'
  return c
})

// Hero: ulazak sadržaja i fotografije. Timeline je na pauzi dok se ne učitaju slika i font.
const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out', duration: .9 } })
tl.fromTo('.hero-photo .room', { scale: 1.09, yPercent: -4 }, { scale: 1, yPercent: -4, duration: 1.5, ease: 'power2.out', force3D: true }, 0)
  .from('.hero-copy .over', { y: 18, opacity: 0, duration: .6 }, .08)
  .from('.hero-copy h1', { y: 36, opacity: 0 }, .2)
  .from('.hero-copy p', { y: 24, opacity: 0 }, .36)
  .from('.hero-cta > *', { y: 20, opacity: 0, stagger: .08 }, .46)
  .from('.hero-stats > div', { y: 20, opacity: 0, stagger: .08 }, .56)
  .from('.hero-badge', { y: -14, opacity: 0, duration: .6 }, .7)
  .from('.hero-chip', { y: 18, opacity: 0, duration: .6 }, .8)

// Blagi paralaks fotografije u hero sekciji.
const room = q('.hero-photo .room')
if (room) {
  gsap.fromTo(room, { yPercent: -4 }, {
    yPercent: 4, ease: 'none',
    scrollTrigger: { trigger: '.cover', start: 'top top', end: 'bottom top', scrub: true }
  })
}

// Elementi koji ulaze kad uđu u vidno polje.
function rise(targets, { y = 40, x = 0, stagger = .08, start = 'top 86%', trigger, scale } = {}) {
  const els = gsap.utils.toArray(targets)
  if (!els.length) return
  const from = { y, opacity: 0, duration: .8, ease: 'power3.out', stagger }
  if (x) from.x = x
  if (scale) from.scale = scale
  gsap.from(els, { ...from, scrollTrigger: { trigger: trigger || els[0], start, once: true } })
}

rise('#izbor .row.start', { trigger: '#izbor', y: 30, stagger: 0 })
rise('#izbor .mosaic a', { trigger: '#izbor .mosaic', y: 46, scale: .97, stagger: .1 })
rise('#kolekcija .row.start', { trigger: '#kolekcija', y: 30, stagger: 0 })
rise('#kolekcija .tools', { trigger: '#kolekcija .tools', y: 20, stagger: 0 })
rise('#detalji .visual', { trigger: '#detalji', x: -50, y: 0 })
rise('#detalji .split > div:last-child', { trigger: '#detalji', y: 40 })
rise('#stofovi .atelier', { trigger: '#stofovi', y: 40 })
rise('#stofovi .tryResult', { trigger: '#stofovi', y: 40 })
rise('#mere .split > div:first-child', { trigger: '#mere', x: -40, y: 0 })
rise('#mere .plan', { trigger: '#mere', x: 40, y: 0 })
rise('#onama .about > div:first-child', { trigger: '#onama', x: -40, y: 0 })
rise('#onama .about-media', { trigger: '#onama', x: 40, y: 0 })
rise('#onama .reviews .row.start', { trigger: '#onama .reviews', y: 30, stagger: 0 })
rise('#onama .review', { trigger: '#onama .review-grid', y: 30, stagger: .08 })
rise('#pitanja h2, #pitanja .faq-img', { trigger: '#pitanja', y: 30, stagger: .1 })
rise('#pitanja details', { trigger: '#pitanja', y: 26, stagger: .07 })
rise('#upit .split > div:first-child', { trigger: '#upit', y: 36 })
rise('#upit form', { trigger: '#upit', y: 36 })
rise('footer .foot > *', { trigger: 'footer', y: 24, stagger: .08 })

// Kartice u kolekciji se ponovo iscrtavaju pri filtriranju i sortiranju.
const grid = q('#grid')
let gridTriggers = []
function revealGrid() {
  gridTriggers.forEach(t => t.kill())
  gridTriggers = []
  const els = [...grid.querySelectorAll('.card')]
  if (!els.length) return
  if (innerHeight * .92 > grid.getBoundingClientRect().top) {
    gsap.fromTo(els, { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: .7, ease: 'power3.out', stagger: .07 })
  } else {
    gsap.set(els, { y: 34, opacity: 0 })
    gridTriggers = ScrollTrigger.batch(els, {
      start: 'top 90%', once: true,
      onEnter: batch => gsap.to(batch, { y: 0, opacity: 1, duration: .7, ease: 'power3.out', stagger: .07, overwrite: true })
    })
  }
}
if (grid) {
  revealGrid()
  new MutationObserver(revealGrid).observe(grid, { childList: true })
}

// Novo računanje pozicija kad se učitaju slike i fontovi.
addEventListener('load', () => ScrollTrigger.refresh())
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh())

// Početak hero animacije: sačekaj sliku i fontove (najviše ~600 ms) da nema praznog kadra ni skoka teksta.
const cap = ms => new Promise(res => setTimeout(res, ms))
const decode = img => img.decode ? img.decode().catch(() => {}) : Promise.resolve()
const imgReady = !room ? Promise.resolve()
  : room.complete && room.naturalWidth ? decode(room)
  : new Promise(res => {
      room.addEventListener('load', () => decode(room).then(res, res), { once: true })
      room.addEventListener('error', res, { once: true })
    })
const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()

const startHero = window.merkurIntro?.ready ?? Promise.all([Promise.race([imgReady, cap(1600)]), Promise.race([fontsReady, cap(700)])])
startHero.then(() => {
  window.merkurIntro?.finish()
  // Fiksiraj širinu brojača u konačnom stanju da se kolone ne pomeraju dok se brojevi menjaju.
  counters.forEach(({ el, end, strong, o }, i) => {
    if (!strong) return
    el.textContent = end
    strong.style.minWidth = strong.getBoundingClientRect().width + 'px'
    el.textContent = '0'
    tl.to(o, {
      v: end, duration: 1.1, ease: 'power2.out', immediateRender: false,
      onUpdate() { el.textContent = Math.round(o.v) }
    }, .72 + i * .06)
  })
  tl.play()
})
})()

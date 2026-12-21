import { memo, useEffect, useRef, useState, type ReactNode } from 'react'
import ring from '../../assets/img/common/avatar-ring.svg'
import star from '../../assets/img/common/star.svg'
import { SectionHeader } from '../ui/SectionHeader'
import { useT } from '../../i18n/I18n'

import { testimonials, type Testimonial } from '../../data/testimonials'

export type { Testimonial }

export function ReviewCard({ quote, name, role, photo }: Testimonial) {
  return (
    <figure className="flex h-[400px] w-[337px] shrink-0 flex-col justify-between rounded-[13px] border border-bh-light-200 bg-white px-[25px] py-[29px]">
      <div className="flex flex-col gap-[17px]">
        <div className="flex" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }, (_, i) => (
            <img key={i} src={star} alt="" className="size-[19px]" />
          ))}
        </div>
        <blockquote className="text-[15px] leading-[1.4] tracking-[-0.15px]">{quote}</blockquote>
      </div>
      <figcaption className="flex items-start gap-[5px]">
        <span className="relative size-[50px] shrink-0">
          <img src={photo} alt="" className="absolute left-[2px] top-[2px] size-[46px] rounded-full object-cover" />
          <img src={ring} alt="" className="absolute inset-0 size-[50px]" />
        </span>
        <span className="flex flex-col gap-px">
          <span className="text-base font-semibold leading-6">{name}</span>
          <span className="text-[13px] leading-[19px] text-bh-blue">{role}</span>
        </span>
      </figcaption>
    </figure>
  )
}

/*
 * Testimonial card (Maryna's Figma, Dec 21 – "Testimonial card / photo light"): one style for
 * everyone. The photo sits in a band at the top so the text never covers a face; below it the
 * name, role and quote on white with a soft blue glow at the bottom. On hover the card turns
 * navy, the glow fades, the photo fades into the navy and the text turns white (400 ms ease-out).
 */
const StoryCard = memo(function StoryCard({ t, index, shown }: { t: Testimonial; index: number; shown: boolean }) {
  const tr = useT()
  // Tilt towards the pointer (3D) while hovered.
  const tilt = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    e.currentTarget.style.transform = `perspective(900px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 10).toFixed(2)}deg) translateY(-6px)`
  }
  const untilt = (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.transform = ''
  }
  const src = t.tall?.src ?? t.photo
  const focus = t.tall?.focus ?? t.focus ?? '50% 0%'
  const fade = 'transition-opacity duration-[400ms] ease-out'
  const onHover = `opacity-0 ${fade} group-hover:opacity-100 group-focus-visible:opacity-100`
  const offHover = `${fade} group-hover:opacity-0 group-focus-visible:opacity-0`
  return (
    <figure
      data-card
      tabIndex={0}
      onPointerMove={tilt}
      onPointerLeave={untilt}
      className="group relative flex h-full min-h-[440px] w-[min(85vw,300px)] shrink-0 flex-col overflow-hidden rounded-[16px] border border-[#d6e6fa] bg-white outline-none [transition:translate_900ms_cubic-bezier(0.22,1,0.36,1),rotate_900ms_cubic-bezier(0.22,1,0.36,1),opacity_600ms_ease,transform_300ms_ease-out,box-shadow_300ms_ease-out,background-color_400ms_ease-out] hover:bg-[#0b1f3a] hover:shadow-[0_24px_48px_rgba(0,42,102,0.22)] focus-visible:bg-[#0b1f3a] focus-visible:ring-2 focus-visible:ring-bh-blue motion-reduce:!translate-none motion-reduce:!rotate-none motion-reduce:!opacity-100 md:w-[300px]"
      style={{
        // entrance: cards rise in one after another as the section scrolls into view
        translate: shown ? '0 0' : '0 90px',
        rotate: shown ? '0deg' : `${index % 2 ? -3 : 3}deg`,
        opacity: shown ? 1 : 0,
        transitionDelay: shown ? `${Math.min(index, 6) * 90}ms, ${Math.min(index, 6) * 90}ms, ${Math.min(index, 6) * 90}ms, 0ms, 0ms, 0ms` : '0ms',
      }}
    >
      {/* soft blue glow at the bottom (default state only) */}
      <span
        aria-hidden
        className={`pointer-events-none absolute -inset-x-[20%] top-[45%] -bottom-[23%] rounded-[50%] blur-[35px] ${offHover}`}
        style={{ background: 'linear-gradient(90deg, #dbebfb, #b2d0fa 50%, #95b4ec)' }}
      />
      {/* photo band (5:4, 300 × 240 on a full-width card): each photo framed so the whole face shows, centred */}
      <div aria-hidden className="relative aspect-[5/4] w-full shrink-0 overflow-hidden">
        {src && (
          <img
            src={src}
            alt=""
            draggable={false}
            className="absolute max-w-none transition-[scale] duration-[400ms] ease-out group-hover:scale-[1.04]"
            style={
              t.frame
                ? // inline max-width / max-height: some browsers (Safari) kept the stylesheet's
                  // img { max-width: 100% }, which squeezed the zoomed-in photos sideways
                  { width: `${t.frame.w}%`, height: `${t.frame.h}%`, maxWidth: 'none', maxHeight: 'none', left: `${t.frame.x}%`, top: `${t.frame.y}%`, transformOrigin: '50% 40%' }
                : { inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: focus }
            }
          />
        )}
        {/* default: a short fade into the light card; hover: a longer fade into navy */}
        <span className={`absolute inset-x-0 bottom-0 h-[27px] bg-gradient-to-b from-[#eff6ff]/0 from-50% to-[#eff6ff] ${offHover}`} />
        <span className={`absolute inset-x-0 bottom-0 h-[88px] bg-gradient-to-b from-[#0b1f3a]/0 to-[#0b1f3a] ${onHover}`} />
      </div>
      <div className="relative flex flex-1 flex-col justify-end gap-2 px-[22px] pb-[18px] pt-3">
        {/* light base under the photo (default state) */}
        <span aria-hidden className={`pointer-events-none absolute inset-x-0 top-0 h-[200px] bg-gradient-to-b from-[#f1f7ff] to-[#eff6ff]/0 to-50% ${offHover}`} />
        <figcaption className="relative flex flex-col gap-1 leading-[1.4]">
          <span className="text-base font-semibold text-[#030b17] transition-colors duration-[400ms] group-hover:text-white group-focus-visible:text-white">{t.name}</span>
          <span className="text-[11px] font-medium uppercase tracking-[0.04em] text-[#030b17]/60 transition-colors duration-[400ms] group-hover:text-[#a1d1fa] group-focus-visible:text-[#a1d1fa]">{tr(t.role)}</span>
        </figcaption>
        <blockquote className="relative text-[14px] leading-[1.32] text-[#030b17] transition-colors duration-[400ms] group-hover:text-white group-focus-visible:text-white">
          “{tr(t.quote)}”
        </blockquote>
      </div>
    </figure>
  )
})

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)

/** Scrolls `el` horizontally to `to` over 500 ms ease-in-out (snap is paused meanwhile). */
function glide(el: HTMLElement, to: number) {
  const from = el.scrollLeft
  const start = performance.now()
  el.style.scrollSnapType = 'none'
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / 500)
    el.scrollLeft = from + (to - from) * easeInOut(t)
    if (t < 1) requestAnimationFrame(tick)
    else el.style.scrollSnapType = ''
  }
  requestAnimationFrame(tick)
}

/** Autoplay: one card every few seconds, paused while the visitor interacts or the carousel is off screen. */
const AUTOPLAY_MS = 4500

/**
 * "Stories from the people who make Bluehost" — every colleague story in one full-width
 * carousel (HR feedback): cards rise in one by one, ride an arc that follows the scroll, tilt
 * towards the pointer, and the row advances on its own. Snap, drag, arrows and a progress bar as before.
 */
export function Testimonials({ title, eyebrow = 'Our People', items = testimonials }: { title?: ReactNode; eyebrow?: string; items?: Testimonial[] }) {
  const t = useT()
  const track = useRef<HTMLDivElement>(null)
  // the progress bar is moved directly (no re-render per scroll frame); the arrows only
  // re-render when they actually switch on or off
  const bar = useRef<HTMLSpanElement>(null)
  const [edges, setEdges] = useState({ atStart: true, atEnd: false })
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null)
  const section = useRef<HTMLElement>(null)
  const [shown, setShown] = useState(false)
  const [onScreen, setOnScreen] = useState(false)
  // hover/focus pauses autoplay without re-rendering the section (cards slide under a resting
  // pointer while the page scrolls, which would otherwise rebuild every card each time)
  const paused = useRef(false)
  const lastActivity = useRef(0)
  const setPaused = (p: boolean) => {
    paused.current = p
    lastActivity.current = performance.now()
  }
  useEffect(() => {
    const el = section.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      setOnScreen(e.isIntersecting)
      if (e.isIntersecting) setShown(true)
    }, { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // The row is straight (Maria, Dec 2026: keep the hover movement, drop the arc/rotation). The arc
  // was recomputed on every page scroll, which also made vertical scrolling past the row feel heavy.

  const sync = () => {
    const el = track.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    const size = el.clientWidth / el.scrollWidth
    const start = max > 0 ? (el.scrollLeft / max) * (1 - size) : 0
    if (bar.current) {
      bar.current.style.left = `${start * 100}%`
      bar.current.style.width = `${size * 100}%`
    }
    const atStart = el.scrollLeft < 4
    const atEnd = el.scrollLeft > max - 4
    setEdges(e => (e.atStart === atStart && e.atEnd === atEnd ? e : { atStart, atEnd }))
  }

  useEffect(() => {
    sync()
    window.addEventListener('resize', sync)
    return () => window.removeEventListener('resize', sync)
  }, [])

  // Arrows move by exactly one card (500 ms ease-in-out).
  const move = (dir: 1 | -1) => {
    const el = track.current
    const card = el?.querySelector<HTMLElement>('[data-card]')
    if (!el || !card) return
    const stepPx = card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || '0')
    const max = el.scrollWidth - el.clientWidth
    glide(el, Math.max(0, Math.min(max, Math.round(el.scrollLeft / stepPx + dir) * stepPx)))
  }

  useEffect(() => {
    if (!onScreen || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    lastActivity.current = performance.now()
    const id = window.setInterval(() => {
      const el = track.current
      if (!el || paused.current || performance.now() - lastActivity.current < AUTOPLAY_MS) return
      lastActivity.current = performance.now()
      if (el.scrollLeft > el.scrollWidth - el.clientWidth - 4) glide(el, 0)
      else move(1)
    }, 250)
    return () => window.clearInterval(id)
  }, [onScreen])

  // Mouse drag (touch and trackpads scroll natively).
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !track.current) return
    drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false }
  }
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current
    const el = track.current
    if (!d || !el) return
    const dx = e.clientX - d.x
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true
      el.style.scrollSnapType = 'none'
      el.setPointerCapture(e.pointerId)
    }
    if (d.moved) el.scrollLeft = d.left - dx
  }
  const onPointerUp = () => {
    const d = drag.current
    const el = track.current
    drag.current = null
    if (!d?.moved || !el) return
    // settle on the nearest card
    const card = el.querySelector<HTMLElement>('[data-card]')
    const stepPx = card ? card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || '0') : 1
    glide(el, Math.round(el.scrollLeft / stepPx) * stepPx)
  }

  const arrow = 'flex size-9 items-center justify-center rounded-full border border-[#d5e2f5] bg-white text-bh-blue shadow-sm transition hover:bg-bh-light-0 disabled:opacity-40 disabled:hover:bg-white'

  return (
    <section ref={section} className="flex flex-col items-center gap-10 py-[100px]">
      <SectionHeader
        className="px-4"
        eyebrow={t(eyebrow)}
        title={title ?? (<>{t('Stories from the people')} <span className="text-bh-blue">{t('who make Bluehost')}</span></>)}
        body={t('Hear from colleagues around the world about what it means to belong, build, grow, and shine here.')}
      />
      <div
        className="flex w-full flex-col gap-6"
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
      >
        <div
          ref={track}
          onScroll={sync}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          role="region"
          aria-label={t('Stories from our people')}
          className="no-scrollbar flex cursor-grab snap-x snap-mandatory gap-[22px] overflow-x-auto overscroll-x-contain px-[clamp(16px,3vw,48px)] pb-12 pt-8 [scroll-padding-inline:clamp(16px,3vw,48px)] active:cursor-grabbing [&_img]:pointer-events-none"
        >
          {items.map((t, i) => (
            <div key={t.name} className="flex shrink-0 snap-start">
              <StoryCard t={t} index={i} shown={shown} />
            </div>
          ))}
        </div>
        <div className="flex w-full items-center justify-between px-[clamp(16px,3vw,48px)]">
          <div className="flex gap-2">
            <button type="button" onClick={() => move(-1)} disabled={edges.atStart} aria-label={t('Previous story')} className={arrow}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden><path d="m15 18-6-6 6-6" /></svg>
            </button>
            <button type="button" onClick={() => move(1)} disabled={edges.atEnd} aria-label={t('Next story')} className={arrow}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden><path d="m9 18 6-6-6-6" /></svg>
            </button>
          </div>
          {/* position within the list */}
          <div className="relative h-[3px] w-[120px] overflow-hidden rounded-full bg-[#d8e4f5]" aria-hidden>
            <span ref={bar} className="absolute inset-y-0 left-0 w-full rounded-full bg-bh-blue" />
          </div>
        </div>
      </div>
    </section>
  )
}

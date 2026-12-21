import { useEffect, useRef, useState, type ReactNode } from 'react'
import instagram from '../../assets/img/social/instagram.svg'
import linkedin from '../../assets/img/social/linkedin.svg'
import liPost1 from '../../assets/img/social/li-post-1.jpg'
import liPost2 from '../../assets/img/social/li-post-2.jpg'
import liPost3 from '../../assets/img/social/li-post-3.jpg'
import liPost4 from '../../assets/img/social/li-post-4.jpg'
import liPost5 from '../../assets/img/social/li-post-5.jpg'
import liPost6 from '../../assets/img/social/li-post-6.jpg'
import liPost7 from '../../assets/img/social/li-post-7.jpg'
import { Button } from '../ui/Button'
import { useT } from '../../i18n/I18n'

const INSTAGRAM_URL = 'https://www.instagram.com/bluehost/'

const LINKEDIN_URL = 'https://www.linkedin.com/company/bluehost-com'

function FacebookIcon() {
  return (
    <svg viewBox="0 0 28 28" className="size-7" aria-hidden>
      <circle cx="14" cy="14" r="14" fill="#1877F2" />
      <path d="M15.6 22.5v-7.1h2.4l.36-2.8H15.6v-1.8c0-.8.22-1.35 1.38-1.35h1.47V7c-.26-.03-1.13-.11-2.14-.11-2.12 0-3.57 1.29-3.57 3.67v2.04H10.3v2.8h2.4v7.1h2.9z" fill="#fff" />
    </svg>
  )
}

const FACEBOOK_URL = 'https://www.facebook.com/bluehost'

/**
 * Social icons ("Social animation" in Figma, reworked Dec 21): once the icon scrolls into view it
 * cycles LinkedIn → Instagram → Facebook a single time, then the three slide apart into a row,
 * each a link to its page. Reduced motion: the row straight away.
 */
const SOCIALS = [
  { label: 'LinkedIn', href: LINKEDIN_URL, icon: <img src={linkedin} alt="" className="size-[29px]" /> },
  { label: 'Instagram', href: INSTAGRAM_URL, icon: <img src={instagram} alt="" className="size-7" /> },
  { label: 'Facebook', href: FACEBOOK_URL, icon: <FacebookIcon /> },
]
const ICON = 29
const GAP = 14
const SHOW_MS = 1200 // each icon's turn in the single cycle

function SocialSpinner() {
  const box = useRef<HTMLDivElement>(null)
  // -1: waiting to come into view; 0–2: the icon showing in the cycle; 3: the row
  const [step, setStep] = useState(-1)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStep(3)
      return
    }
    const el = box.current
    if (!el) return
    const timers: number[] = []
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        setStep(0)
        for (let n = 1; n <= 3; n++) timers.push(window.setTimeout(() => setStep(n), n * SHOW_MS))
      },
      { threshold: 1 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      timers.forEach(window.clearTimeout)
    }
  }, [])
  const row = step === 3
  const rowW = SOCIALS.length * ICON + (SOCIALS.length - 1) * GAP
  return (
    <div
      ref={box}
      className="relative transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{ height: ICON, width: row ? rowW : ICON }}
    >
      {SOCIALS.map((s, n) => {
        const shown = row || n === Math.max(step, 0)
        return (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`Bluehost on ${s.label}`}
            tabIndex={row ? 0 : -1}
            aria-hidden={!row}
            className={`absolute left-0 top-0 flex items-center justify-center rounded-full transition-[translate,scale,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bh-blue ${shown ? 'scale-100 opacity-100' : 'pointer-events-none scale-50 opacity-0'}`}
            style={{ width: ICON, height: ICON, translate: row ? `${n * (ICON + GAP)}px 0` : '0 0' }}
          >
            {s.icon}
          </a>
        )
      })}
    </div>
  )
}

/*
 * LinkedIn posts as a pack of cards (HR): the pack is closed by default, and as the visitor
 * scrolls it opens into a fan of tall post cards on a wide arc (a wheel whose hub is far below),
 * middle cards first, in step with the scroll (scrolling back closes it). Open, the seven posts
 * overlap like a hand of cards and the whole fan fits the width, so every card is in full view;
 * it can be nudged sideways by dragging. Hover lifts a card forward. Reduced motion: open fan.
 */
const CARD_W = 290
const CARD_H = 396
const RADIUS = 1500 // distance from a card's centre to the wheel's hub
const POSTS = [liPost1, liPost2, liPost3, liPost4, liPost5, liPost6, liPost7]
const CARDS = POSTS
/** Degrees between neighbouring cards: they overlap like a hand of cards, more on small screens. */
const stepFor = (width: number) => (width < 700 ? 3.6 : width < 1100 ? 7 : 9.5) // roomier fan (Maria, Dec 2026)
/** Width of the open fan at full size, and how far its outer cards sink below the middle one. */
function fanSize(step: number) {
  const m = (((CARDS.length - 1) / 2) * step * Math.PI) / 180
  return {
    w: 2 * RADIUS * Math.sin(m) + CARD_W * Math.cos(m) + CARD_H * Math.sin(m),
    drop: RADIUS * (1 - Math.cos(m)) + (CARD_W / 2) * Math.sin(m) + (CARD_H / 2) * (1 - Math.cos(m)),
  }
}
const LIFT = 60 // room above the cards for the hover lift and scale, so tops are never cut

export function SocialCards() {
  const stage = useRef<HTMLDivElement>(null)
  const cards = useRef<(HTMLAnchorElement | null)[]>([])

  useEffect(() => {
    const el = stage.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let dragDeg = 0
    let drag: { x: number; deg: number; moved: boolean } | null = null
    let raf = 0

    const render = () => {
      raf = 0
      const vh = window.innerHeight
      const r = el.getBoundingClientRect()
      // Pack of cards (HR): closed while the stage comes into view, then it opens card by card
      // in step with the scroll, fully fanned once the stage is near the top of the screen.
      // Driven by the scroll position alone, so scrolling back closes the pack again.
      // Starts opening as the pack's top passes 85% of the screen and is fully open once the
      // whole fan is on screen (and always by the bottom of the page, which is close by here).
      const start = vh * 0.85
      const end = Math.min(start - 150, vh - r.height - 24)
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      const p = reduce || atBottom ? 1 : Math.min(1, Math.max(0, (start - r.top) / (start - end)))
      // the whole open fan fits the width, and the stage is tall enough for its lowest corners
      const STEP = stepFor(el.clientWidth)
      const MAX_A = ((CARDS.length - 1) / 2) * STEP
      const fan = fanSize(STEP)
      const scale = Math.min(1, (el.clientWidth - 24) / fan.w)
      const height = Math.round((LIFT + CARD_H + fan.drop) * scale + 24)
      if (el.style.height !== `${height}px`) el.style.height = `${height}px`
      const cy = (LIFT + CARD_H / 2) * scale
      cards.current.forEach((card, i) => {
        if (!card) return
        const base = (i - (CARDS.length - 1) / 2) * STEP
        const a = base + dragDeg
        // cards nearest the middle leave the pack first, the outer ones follow
        const lag = (Math.abs(base) / MAX_A) * 0.35
        const t = Math.min(1, Math.max(0, (p - lag) / (1 - lag)))
        const e = t * t * (3 - 2 * t)
        const closed = 1 - e
        // a squared-up deck: each card a hair off the one below, slightly askew
        const rank = Math.round(Math.abs(base) / STEP)
        const dx = (base < 0 ? -1 : 1) * rank * 1.6 * closed
        const dy = -rank * 1.2 * closed
        const tilt = (((i * 37) % 7) - 3) * 0.9 * closed
        card.style.top = `${cy}px`
        card.style.transform = `translate(-50%, -50%) translate(${dx}px, ${dy}px) scale(${scale}) translateY(${RADIUS}px) rotate(${a * e + tilt}deg) translateY(${-RADIUS}px)`
        card.style.zIndex = String(200 - Math.round(Math.abs(base) * 2))
      })
    }
    const schedule = () => {
      raf ||= requestAnimationFrame(render)
    }

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return
      drag = { x: e.clientX, deg: dragDeg, moved: false }
    }
    const onMove = (e: PointerEvent) => {
      if (!drag) return
      const dx = e.clientX - drag.x
      if (!drag.moved && Math.abs(dx) > 6) {
        drag.moved = true
        el.setPointerCapture(e.pointerId)
      }
      if (!drag.moved) return
      // a gentle nudge: the fan can swing a little either way, never off screen
      const step = stepFor(el.clientWidth)
      dragDeg = Math.max(-step, Math.min(step, drag.deg + (dx / CARD_W) * step))
      schedule()
    }
    const onUp = () => {
      if (drag?.moved) el.addEventListener('click', ev => (ev.preventDefault(), ev.stopPropagation()), { capture: true, once: true })
      drag = null
      // swing back to the centred fan
      const from = dragDeg
      const t0 = performance.now()
      const back = (now: number) => {
        const k = Math.min(1, (now - t0) / 450)
        dragDeg = from * (1 - (1 - (1 - k) ** 3))
        render()
        if (k < 1 && !drag) requestAnimationFrame(back)
      }
      if (from) requestAnimationFrame(back)
    }

    render()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    el.addEventListener('pointerdown', onDown)
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerup', onUp)
    el.addEventListener('pointercancel', onUp)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      el.removeEventListener('pointerdown', onDown)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerup', onUp)
      el.removeEventListener('pointercancel', onUp)
    }
  }, [])

  return (
    <div
      ref={stage}
      role="region"
      aria-label="Bluehost on LinkedIn"
      className="relative isolate h-[clamp(300px,42vw,620px)] w-full cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing [&_img]:pointer-events-none"
    >
      {CARDS.map((src, i) => (
        <a
          key={i}
          ref={el => {
            cards.current[i] = el
          }}
          href={LINKEDIN_URL}
          target="_blank"
          rel="noreferrer"
          draggable={false}
          aria-label="Bluehost post on LinkedIn"
          className="group absolute left-1/2 will-change-transform hover:!z-[300] focus-visible:!z-[300]"
          style={{ width: CARD_W, height: CARD_H }}
        >
          <span className="relative block size-full overflow-hidden rounded-[14px] bg-[#196cdf] shadow-[0_14px_36px_rgba(0,42,102,0.18)] transition-[translate,scale,box-shadow] duration-300 ease-out group-hover:-translate-y-5 group-hover:scale-[1.06] group-hover:shadow-[0_28px_60px_rgba(0,42,102,0.3)] group-focus-visible:-translate-y-5 group-focus-visible:scale-[1.06]">
            <img src={src} alt="" className="block size-full scale-[1.015] object-cover" />
          </span>
        </a>
      ))}
    </div>
  )
}

interface JoinCtaProps {
  eyebrow?: string
  title?: ReactNode
  body?: string
  /** Show the secondary "Meet Our Teams" button. */
  showTeamsButton?: boolean
  /** Job search variant: static social icon row under "join our socials" instead of the animated icon. */
  socialRow?: boolean
}

export function JoinCta({
  eyebrow = '',
  title,
  body,
  showTeamsButton = false,
  socialRow = false,
}: JoinCtaProps) {
  const t = useT()
  // Spacing per the Figma "Come build what's next with us" layout: heading, 40 px, button,
  // 40 px, "Join our socials" with the icon under it, 40 px, the post fan.
  return (
    <section className="flex flex-col items-center gap-10 px-4 pb-[60px] pt-[100px]">
      <div className="flex flex-col items-center gap-5 text-center">
        {eyebrow && <p className="eyebrow">{t(eyebrow)}</p>}
        <h2 className="h-section">
          {title ?? (
            <>
              {t("Come build what's next")}{' '}
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(90deg, #196cdf 30%, #83c0fc 100%)' }}>
                {t('with us')}
              </span>
            </>
          )}
        </h2>
        {body && <p className="text-lead max-w-[734px]">{t(body)}</p>}
      </div>
      <div className="flex flex-wrap justify-center gap-[18px]">
        <Button to="/jobs">{t('View Open Roles')}</Button>
        {showTeamsButton && <Button to="/our-teams" variant="outline">{t('Meet Our Teams')}</Button>}
      </div>
      <div className="flex flex-col items-center gap-3">
        <p className="text-base font-semibold uppercase leading-[1.5] tracking-[-0.08px] text-bh-blue">{t('join our socials')}</p>
        {socialRow ? (
          <div className="flex items-center gap-[14px]">
            <a href={FACEBOOK_URL} target="_blank" rel="noreferrer" aria-label="Facebook"><FacebookIcon /></a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Instagram"><img src={instagram} alt="" className="size-7" /></a>
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" aria-label="LinkedIn"><img src={linkedin} alt="" className="size-7" /></a>
          </div>
        ) : (
          <SocialSpinner />
        )}
      </div>
      <SocialCards />
    </section>
  )
}

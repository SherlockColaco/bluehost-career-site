import { useEffect, useRef, useState } from 'react'

interface VideoSectionProps {
  /** MP4 URL (CDN or /public). */
  src?: string
  /** YouTube / Vimeo / Wistia embed URL, as an alternative to `src`. */
  embedUrl?: string
  poster?: string
  title?: string
  /**
   * Play muted on a continuous loop, like a banner. Browsers only allow muted autoplay,
   * so a sound toggle is shown. Visitors who prefer reduced motion get a play button instead.
   */
  autoPlay?: boolean
}

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function VideoSection({ src, embedUrl, poster, title = 'Life at Bluehost', autoPlay = false }: VideoSectionProps) {
  const box = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [near, setNear] = useState(false)
  const [muted, setMuted] = useState(true)
  const banner = autoPlay && !reducedMotion()
  // progress bar: the fill and time label are moved directly (no re-render per frame)
  const fill = useRef<HTMLSpanElement>(null)
  const clock = useRef<HTMLSpanElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const seeking = useRef(false)

  useEffect(() => {
    if (!banner) return
    let raf = 0
    const tick = () => {
      const v = video.current
      if (v && v.duration) {
        const p = v.currentTime / v.duration
        if (fill.current) fill.current.style.transform = `scaleX(${p})`
        if (clock.current) clock.current.textContent = `${fmt(v.currentTime)} / ${fmt(v.duration)}`
        track.current?.setAttribute('aria-valuenow', String(Math.round(p * 100)))
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [banner])

  const seekTo = (clientX: number) => {
    const v = video.current
    const el = track.current
    if (!v || !el || !v.duration) return
    const r = el.getBoundingClientRect()
    v.currentTime = Math.min(1, Math.max(0, (clientX - r.left) / r.width)) * v.duration
  }
  const onSeekKey = (e: React.KeyboardEvent) => {
    const v = video.current
    if (!v || !v.duration) return
    const step = e.key === 'ArrowRight' ? 5 : e.key === 'ArrowLeft' ? -5 : 0
    if (e.key === 'Home') v.currentTime = 0
    else if (e.key === 'End') v.currentTime = v.duration - 0.1
    else if (step) v.currentTime = Math.min(v.duration, Math.max(0, v.currentTime + step))
    else return
    e.preventDefault()
  }

  // The banner video is large: only fetch it once the section is close to the screen,
  // and pause it while it is scrolled out of view.
  useEffect(() => {
    if (!banner || !box.current) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setNear(true)
        const v = video.current
        if (!v) return
        if (entry.isIntersecting) v.play().catch(() => undefined)
        else v.pause()
      },
      { rootMargin: '400px 0px' },
    )
    io.observe(box.current)
    return () => io.disconnect()
  }, [banner])

  return (
    <section className="bg-bh-light-0 px-4 py-[59px]">
      <div ref={box} className="relative mx-auto aspect-[1439/809.5] w-full max-w-[1439px] overflow-hidden bg-black">
        {embedUrl ? (
          <iframe className="size-full" src={embedUrl} title={title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
        ) : src && banner ? (
          <>
            <video ref={video} className="size-full object-cover" src={near ? src : undefined} poster={poster} autoPlay muted={muted} loop playsInline preload="none" aria-label={title} />
            <button
              type="button"
              onClick={() => setMuted(m => !m)}
              aria-pressed={!muted}
              aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
              className="absolute bottom-4 left-4 flex size-11 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur transition hover:bg-black/65 focus-visible:outline-2 focus-visible:outline-white"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M11 5 6 9H2v6h4l5 4V5z" fill="currentColor" />
                {muted ? <path d="m23 9-6 6M17 9l6 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />}
              </svg>
            </button>
            {/* a dark band along the bottom so the controls read on any frame */}
            <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/60 to-transparent" />
            {/* progress bar: click or drag to seek, arrow keys skip 5 s */}
            <div className="absolute bottom-4 left-[76px] right-4 flex h-11 items-center gap-3">
              <div
                ref={track}
                role="slider"
                tabIndex={0}
                aria-label="Video progress"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={0}
                onKeyDown={onSeekKey}
                onPointerDown={e => {
                  seeking.current = true
                  e.currentTarget.setPointerCapture(e.pointerId)
                  seekTo(e.clientX)
                }}
                onPointerMove={e => seeking.current && seekTo(e.clientX)}
                onPointerUp={() => (seeking.current = false)}
                onPointerCancel={() => (seeking.current = false)}
                className="group/bar flex h-full flex-1 cursor-pointer touch-none items-center rounded focus-visible:outline-2 focus-visible:outline-white"
              >
                <span className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/35 transition-[height] group-hover/bar:h-2">
                  <span ref={fill} className="absolute inset-0 origin-left rounded-full bg-white" style={{ transform: 'scaleX(0)' }} />
                </span>
              </div>
              <span ref={clock} className="shrink-0 rounded-full bg-black/45 px-2.5 py-1 text-xs font-medium tabular-nums text-white backdrop-blur">0:00 / 0:00</span>
            </div>
          </>
        ) : src ? (
          <video className="size-full object-cover" src={src} poster={poster} controls loop={autoPlay} playsInline preload="metadata" aria-label={title} />
        ) : (
          <div className="flex size-full items-center justify-center" aria-label={`${title} video coming soon`}>
            <span className="flex size-20 items-center justify-center rounded-full border-2 border-white/40 text-white/70">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M8 5v14l11-7z" /></svg>
            </span>
          </div>
        )}
      </div>
    </section>
  )
}

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { useT } from '../../../i18n/I18n'

/*
 * Home hero: the puzzle cube from the reference video ("logo 2", Maria). A 3×3×3 cube whose
 * tiles all play short videos (events, AI Builder Tours, employee and customer
 * stories). It starts so close it fills the screen, pulls back while turning, then keeps
 * tumbling at an easy pace while its outer layers twist like a puzzle cube, the blue core
 * showing in the cut (Bluehost blue, so the cube keeps its tone while it turns). A pause button stops it; reduced motion shows a still cube.
 *
 * Every photo and video stays the right way up: whichever way its tile has turned, the cube
 * keeps track of where "up" is on screen and turns the picture in quarter steps to match
 * (a short eased spin, with a margin so it doesn't flip back and forth on the diagonal).
 *
 * Built for steady rendering (the previous cube flickered): the 26 cubies move only when their
 * layer turns, nothing inside the 3D scene changes opacity, and every tile is a plain image
 * (a canvas fed from the one mosaic video).
 *
 * Interactive (Maria's idea, ref. a Spline "3D cube"): hovering the cube (or tapping it on a
 * touch screen, or pressing it with the keyboard) assembles it. Every tile also carries a piece of
 * one of six full pictures; the pieces fade in, the cube stops drifting and runs its own twists
 * backwards (a real solve, one layer at a time), until each side shows one whole picture. While
 * assembled it leans towards the pointer so the visitor can look round it. Leaving lets it
 * scramble and drift again. The idle scramble is kept to at most 8 twists so assembling is quick.
 *
 * MEDIA (Maria, Dec 15, "3. Homepage Cube" folder): three sides, each with nine numbered videos in
 * their order on the side (1–3 top row, 4–6 middle, 7–9 bottom) and the complete picture the side
 * forms when assembled (img/cube-faces/side-N.jpg). Side 1 is on the front and back, side 2 on the
 * left and right, side 3 on the top and bottom, so neighbouring sides always differ.
 */

import mosaicVideo from '../../../assets/video/cube/mosaic.mp4'
import mosaicWebm from '../../../assets/video/cube/mosaic.webm'
import mosaicHdVideo from '../../../assets/video/cube/mosaic-hd.mp4'
import mosaicHdWebm from '../../../assets/video/cube/mosaic-hd.webm'

/*
 * Every tile plays video. Playing 54 <video> elements at once would choke phones, so the 27 clips
 * (a 6 s seamless loop cut from each video at its real speed, each with its own loop point so the
 * tiles never all jump back at once; title cards and subtitles left out) are packed into
 * one 9×3 mosaic video: row = side, column = the video's number. One video decodes; every tile is
 * a small canvas that copies its own cell on each new frame. MOSAIC: rebuild to change the clips.
 */
const MOSAIC_COLS = 9
// cell size in the phone mosaic; desktop plays a sharper copy with 384 px cells (Dec 16: the
// opening close-up looked blurry). The tiles take the size of whichever copy plays.
const MOSAIC_CELL = 256
const HD_MEDIA = '(min-width: 768px)'
const MOSAIC_CELLS = 27
// A small still of the mosaic (public/, preloaded by index.html so it arrives with the page, not
// after the scripts): every tile shows its cell of it from the first frame until the video plays.
const POSTER = `${import.meta.env.BASE_URL}${typeof window !== 'undefined' && window.matchMedia(HD_MEDIA).matches ? 'cube-poster-hd.jpg' : 'cube-poster.jpg'}`
const posterAt = (n: number) => `${(n % MOSAIC_COLS) * (100 / (MOSAIC_COLS - 1))}% ${Math.floor(n / MOSAIC_COLS) * (100 / (MOSAIC_CELLS / MOSAIC_COLS - 1))}%`
/** Which of the three sides (0–2) each face of the cube shows. */
const FACE_SIDE: Record<string, number> = { '0,0,1': 0, '0,0,-1': 0, '1,0,0': 1, '-1,0,0': 1, '0,-1,0': 2, '0,1,0': 2 }
const faceImages = import.meta.glob<string>('../../../assets/img/cube-faces/*.jpg', { eager: true, import: 'default' })
const faceImage = (name: string) => Object.entries(faceImages).find(([p]) => p.endsWith(`/${name}.jpg`))?.[1] ?? ''
/** The full picture each side forms once the cube is assembled ("00. Complete picture", Dec 15). */
const FACE_PICTURES: Record<string, string> = Object.fromEntries(Object.entries(FACE_SIDE).map(([key, side]) => [key, faceImage(`side-${side + 1}`)]))

type Axis = 0 | 1 | 2
type Vec = [number, number, number]
const AXES: Vec[] = [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
]
/** Sticker orientation for each outward direction (a sticker is built facing +z). */
const FACE_T: Record<string, string> = {
  '0,0,1': '',
  '0,0,-1': 'rotateY(180deg)',
  '1,0,0': 'rotateY(90deg)',
  '-1,0,0': 'rotateY(-90deg)',
  '0,1,0': 'rotateX(-90deg)',
  '0,-1,0': 'rotateX(90deg)',
}

interface Cubie {
  pos: Vec
  rot: DOMMatrix
  stickers: string[]
}

function makeCubies(): Cubie[] {
  const list: Cubie[] = []
  for (let x = -1; x <= 1; x++)
    for (let y = -1; y <= 1; y++)
      for (let z = -1; z <= 1; z++) {
        if (!x && !y && !z) continue
        const p: Vec = [x, y, z]
        const stickers = p.flatMap((v, a) => {
          if (!v) return []
          const dir: Vec = [0, 0, 0]
          dir[a] = v
          return [dir.join(',')]
        })
        list.push({ pos: p, rot: new DOMMatrix(), stickers })
      }
  return list
}

const INTRO_MS = 7000 // the opening pull-back, slowed down (Maria, Dec 10)
const TWIST_EVERY_MS = 3600
const TWIST_MS = 1700 // slow, gliding twists (Maria, Dec 10: smoother, less bouncy)
const SOLVE_TWIST_MS = 320
const MAX_SCRAMBLE = 6
// Hover twists, as in the reference Spline cube: the horizontal layer under the pointer turns a
// quarter (top and bottom one way, middle the other) and eases back when the pointer moves off
// it. The spring is critically damped (no overshoot): the reference's bouncy 80/10 read as jumpy.
const LAYER_DIR: Record<number, number> = { [-1]: -1, 0: 1, 1: -1 }
const SPRING_K = 36
const SPRING_C = 12 // = 2·√K: settles without bouncing
const PERSPECTIVE = 1400

type Move = { axis: Axis; layer: number; dir: number }

/** Where a sticker sits in its home face's 3×3 grid (-1…1 each way), in the sticker's own axes. */
function homeCell(pos: Vec, key: string): [number, number] {
  const f = new DOMMatrix(FACE_T[key] || 'none')
  const x = f.transformPoint(new DOMPoint(1, 0, 0, 0))
  const y = f.transformPoint(new DOMPoint(0, 1, 0, 0))
  return [Math.round(pos[0] * x.x + pos[1] * x.y + pos[2] * x.z), Math.round(pos[0] * y.x + pos[1] * y.y + pos[2] * y.z)]
}
const SPIN_DEG_PER_S = 9

// After the intro the cube swoops in close every so often and drifts back out past its resting
// size before settling, like the "logo 2" reference (Dec 10): 1 = resting size.
const ZOOM_CYCLE_MS = 16000
const smooth = (a: number, b: number, t: number) => {
  const x = clamp((t - a) / (b - a))
  return x * x * (3 - 2 * x)
}
function zoomAt(ms: number) {
  const t = ms % ZOOM_CYCLE_MS
  const closeUp = smooth(4000, 8000, t) * (1 - smooth(9500, 13500, t)) // glide in close, hold, glide back out
  return 1 + 1.2 * closeUp
}

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
// the intro: eases in and out (no sudden jolt at the start), weighted towards a long, slow landing
const easeOutSoft = (t: number) => 1 - (1 - (1 - Math.cos(Math.PI * t)) / 2) ** 1.6
const easeInOut = (t: number) => (1 - Math.cos(Math.PI * t)) / 2 // sine: gentle start and stop

export function HeroCube() {
  const t = useT()
  const [cubies] = useState(makeCubies)
  const root = useRef<HTMLDivElement>(null)
  const cubieEls = useRef<(HTMLDivElement | null)[]>([])
  const cutMoving = useRef<HTMLDivElement>(null)
  const cutStill = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)
  const syncRef = useRef<() => void>(() => undefined)
  const pausedRef = useRef(paused)
  pausedRef.current = paused
  // assemble on hover (mouse) or tap / keyboard (toggle)
  const engaged = useRef(false)
  // pointer relative to the stage centre (px) and as a fraction of the hit area; `on` = over it
  const pointer = useRef({ x: 0, y: 0, sx: 0, sy: 0, on: false })
  const stage = useRef<HTMLDivElement>(null)
  const layerCuts = useRef<(HTMLDivElement | null)[]>([])
  const touchTimers = useRef<number[]>([])
  const [assembled, setAssembled] = useState(false)
  const engage = (on: boolean) => {
    engaged.current = on
    setAssembled(on)
  }
  const track = (e: ReactPointerEvent<HTMLElement>) => {
    const hit = e.currentTarget.getBoundingClientRect()
    const st = stage.current?.getBoundingClientRect()
    if (!st) return
    pointer.current = {
      x: (e.clientX - hit.left) / hit.width - 0.5,
      y: (e.clientY - hit.top) / hit.height - 0.5,
      sx: e.clientX - (st.left + st.width / 2),
      sy: e.clientY - (st.top + st.height / 2),
      on: true,
    }
  }
  const [homeCells] = useState(() => cubies.map(c => c.stickers.map(key => homeCell(c.pos, key))))


  useEffect(() => {
    const el = root.current
    const cutM = cutMoving.current
    const cutS = cutStill.current
    if (!el || !cutM || !cutS) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // the cell size is measured only when the cube resizes (reading offsetWidth every frame forced layouts)
    let cellSize = el.offsetWidth / 3
    const cell = () => cellSize
    const place = (i: number, extra = '') => {
      const c = cubies[i]
      const s = cell()
      const node = cubieEls.current[i]
      if (node) node.style.transform = `${extra} translate3d(${c.pos[0] * s}px, ${c.pos[1] * s}px, ${c.pos[2] * s}px) ${c.rot.toString()}`
    }
    const placeAll = () => {
      cellSize = el.offsetWidth / 3
      el.style.setProperty('--cell', `${cell()}px`)
      cubies.forEach((_, i) => place(i))
    }
    placeAll()
    const ro = new ResizeObserver(placeAll)
    ro.observe(el)

    let lastVideoTime = -1 // the mosaic frame last copied into the tiles
    // ---- keep every picture upright on screen ----
    const tiles = cubies.flatMap((c, i) =>
      c.stickers.map((key, k) => ({
        i,
        face: new DOMMatrix(FACE_T[key] || 'none'),
        media: cubieEls.current[i]?.children[k]?.querySelector<HTMLElement>('[data-media]') ?? null,
        slice: cubieEls.current[i]?.children[k]?.querySelector<HTMLElement>('[data-slice]') ?? null,
        canvas: cubieEls.current[i]?.children[k]?.querySelector<HTMLElement>('canvas') ?? null,
        cell: homeCells[i][k],
        side: FACE_SIDE[key],
        video: 0, // its mosaic cell: its side's video for the grid spot it fills
        q: 0, // current quarter turn (0–3)
        angle: 0, // cumulative degrees, so each change spins the short way
      })),
    )
    let view = new DOMMatrix()
    // hover twist state per horizontal layer (cube y = -1 top, 0 middle, 1 bottom)
    const layerAngle: Record<number, number> = { [-1]: 0, 0: 0, 1: 0 }
    const layerVel: Record<number, number> = { [-1]: 0, 0: 0, 1: 0 }
    let twistM: DOMMatrix | null = null
    let twistSet = new Set<number>()
    const up = new DOMPoint(0, -1, 0, 0)
    const right = new DOMPoint(1, 0, 0, 0)
    // The piece of the full picture a tile shows: its home cell, turned with the tile so that
    // once assembled the nine pieces (each spun upright the same way) form the picture upright.
    const setSlice = (t: (typeof tiles)[number]) => {
      if (!t.slice) return
      const a = (t.q * Math.PI) / 2
      const [gx, gy] = t.cell
      const sx = Math.round(gx * Math.cos(a) + gy * Math.sin(a))
      const sy = Math.round(-gx * Math.sin(a) + gy * Math.cos(a))
      t.slice.style.backgroundPosition = `${(sx + 1) * 50}% ${(sy + 1) * 50}%`
      // the clip follows the same spot, so an upright side plays videos 1–9 in reading order
      const video = t.side * 9 + (sy + 1) * 3 + (sx + 1)
      if (video !== t.video || !t.canvas?.style.backgroundPosition) {
        t.video = video
        if (t.canvas) t.canvas.style.backgroundPosition = posterAt(video)
        lastVideoTime = -1 // redraw on the next frame
      }
    }
    tiles.forEach(setSlice)
    const tileMatrix = (t: (typeof tiles)[number], base = view) => {
      let m = base
      if (twistM && twistSet.has(t.i)) m = m.multiply(twistM)
      const ha = layerAngle[cubies[t.i].pos[1]]
      if (ha) m = m.multiply(new DOMMatrix().rotateAxisAngleSelf(0, 1, 0, ha))
      return m.multiply(cubies[t.i].rot).multiply(t.face)
    }
    // While assembled, "up" is judged from the cube's settled pose (see orientView), not from the
    // live view: the lean towards the pointer would otherwise flip the top picture, and an
    // arbitrary stopping angle left it sideways when the cube came to rest near a diagonal.
    let orientView = new DOMMatrix()
    const uprightAll = (strict = false) => {
      for (const t of tiles) {
        if (!t.media) continue
        const m = tileMatrix(t, strict ? orientView : view)
        const u = m.transformPoint(up)
        const r = m.transformPoint(right)
        // how far a picture turned by q quarter turns points up the screen (higher is better)
        const score = (q: number) => -(Math.cos((q * Math.PI) / 2) * u.y + Math.sin((q * Math.PI) / 2) * r.y)
        let best = t.q
        for (let q = 0; q < 4; q++) if (score(q) > score(best)) best = q
        // strict (assembling): no margin, so all nine tiles of a side pick the same turn
        if (best === t.q || score(best) < score(t.q) + (strict ? 1e-6 : 0.3)) continue
        const delta = (best - t.q + 4) % 4
        t.angle += (delta === 3 ? -1 : delta) * 90
        t.q = best
        t.media.style.rotate = `${t.angle}deg`
        setSlice(t)
      }
    }
    const setView = (rx: number, ry: number, rz: number) => {
      view = new DOMMatrix().rotateAxisAngleSelf(1, 0, 0, rx).rotateAxisAngleSelf(0, 1, 0, ry).rotateAxisAngleSelf(0, 0, 1, rz)
    }

    // the mosaic video plays only while the hero is on screen and the cube isn't paused; every
    // tile copies its cell on each new frame (the poster until the video has data)
    // Two copies of the mosaic take turns. A looping <video> seeks back to the start at the end
    // of every 6 s clip and stalls for a moment (every tile froze for 100–180 ms each loop). Now
    // the copy waiting at frame 0 takes over on the last frame, and the other rewinds out of sight.
    const videos = [...el.querySelectorAll('video')]
    let mosaic = videos[0]
    const spare = videos[1]
    let spareReady = false
    const armSpare = () => {
      // the second copy loads once the first can play through (the same file, from the cache)
      if (!spare || spare.src || !videos[0].currentSrc) return
      spare.src = videos[0].currentSrc
      spare.load()
    }
    videos[0].addEventListener('canplaythrough', armSpare, { once: true })
    if (videos[0].readyState >= 4) armSpare()
    spare?.addEventListener('canplaythrough', () => (spareReady = true))
    const swapAtEnd = () => {
      const d = mosaic.duration
      if (!spare || !spareReady || !d || mosaic.currentTime < d - 1 / 24 - 0.01) return
      const next = mosaic === spare ? videos[0] : spare
      if (next.readyState < 3) return
      const prev = mosaic
      mosaic = next
      lastVideoTime = -1
      next.play().catch(() => undefined)
      prev.pause()
      prev.currentTime = 0
    }
    // fallback while the spare isn't ready: loop the one copy by hand
    videos.forEach(v =>
      v.addEventListener('ended', () => {
        if (v !== mosaic) return
        v.currentTime = 0
        if (onScreen && !pausedRef.current && !reduce) v.play().catch(() => undefined)
      }),
    )
    const canvases = [...el.querySelectorAll<HTMLCanvasElement>('canvas[data-tile]')].map((cv, j) => ({ ctx: cv.getContext('2d'), tile: tiles[j] }))
    // The video frame is copied once into a staging canvas, and the tiles copy from that:
    // reading a video frame is the slow part on phones (iOS above all), so it happens once,
    // not once per tile. Tiles turned away from the viewer are skipped (they can't be seen).
    const stage = document.createElement('canvas')
    stage.width = MOSAIC_COLS * MOSAIC_CELL
    stage.height = Math.ceil(MOSAIC_CELLS / MOSAIC_COLS) * MOSAIC_CELL
    const stageCtx = stage.getContext('2d')
    const normal = new DOMPoint(0, 0, 1, 0)
    let cellPx = MOSAIC_CELL
    const drawTiles = (src: CanvasImageSource, all = false) => {
      for (const c of canvases) {
        if (!all && tileMatrix(c.tile).transformPoint(normal).z < -0.35) continue
        const n = c.tile.video
        c.ctx?.drawImage(src, (n % MOSAIC_COLS) * cellPx, Math.floor(n / MOSAIC_COLS) * cellPx, cellPx, cellPx, 0, 0, cellPx, cellPx)
      }
    }
    // match the tiles and the staging canvas to the copy that is playing
    const fitSize = () => {
      const c = Math.round(mosaic.videoWidth / MOSAIC_COLS)
      if (!c || c === cellPx) return
      cellPx = c
      stage.width = MOSAIC_COLS * c
      stage.height = Math.ceil(MOSAIC_CELLS / MOSAIC_COLS) * c
      canvases.forEach(cv => cv.ctx && ((cv.ctx.canvas.width = c), (cv.ctx.canvas.height = c)))
    }
    // phones refresh the tiles at most ~15 times a second (the clips stay smooth enough; the cube's
    // own motion keeps the full frame rate)
    const minGap = window.matchMedia('(pointer: coarse), (max-width: 767px)').matches ? 1000 / 15 : 0
    let lastDraw = -Infinity
    const drawVideo = (now: number) => {
      swapAtEnd()
      if (!mosaic || mosaic.readyState < 2 || mosaic.currentTime === lastVideoTime || now - lastDraw < minGap) return
      lastVideoTime = mosaic.currentTime
      lastDraw = now
      fitSize()
      if (stageCtx) {
        stageCtx.drawImage(mosaic, 0, 0, stage.width, stage.height)
        drawTiles(stage)
      } else drawTiles(mosaic)
    }
    let onScreen = true
    const syncVideos = () => {
      videos.forEach(v => v !== mosaic && v.pause())
      if (onScreen && !pausedRef.current && !reduce) mosaic.play().catch(() => {})
      else mosaic.pause()
    }
    syncRef.current = syncVideos
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting
      syncVideos()
    })
    io.observe(el.parentElement!)

    // The six full pictures are only needed while assembled. They are fetched and decoded off the
    // main thread in idle time after the intro, and put on the tiles only when the cube assembles:
    // putting them on all 54 tiles mid-animation made the cube hitch.
    let picturesOn = false
    const loadPictures = () => {
      if (picturesOn) return
      picturesOn = true
      el.querySelectorAll<HTMLElement>('[data-slice]').forEach(n => (n.style.backgroundImage = `url(${n.dataset.src})`))
    }
    const preloaded: HTMLImageElement[] = []
    const preload = () =>
      new Set(Object.values(FACE_PICTURES)).forEach(src => {
        const img = new Image()
        img.decoding = 'async'
        img.src = src
        img.decode().catch(() => undefined)
        preloaded.push(img)
      })
    const idle = (fn: () => void) => (typeof window.requestIdleCallback === 'function' ? window.requestIdleCallback(fn, { timeout: 3000 }) : window.setTimeout(fn, 0))
    const loadTimer = window.setTimeout(() => (reduce ? loadPictures() : idle(preload)), reduce ? 0 : INTRO_MS + 2500)

    if (reduce) {
      el.style.transform = 'rotateX(-24deg) rotateY(-35deg)'
      setView(-24, -35, 0)
      tiles.forEach(t => t.media && (t.media.style.transition = 'none'))
      uprightAll()
      return () => {
        ro.disconnect()
        io.disconnect()
        window.clearTimeout(loadTimer)
      }
    }

    // ---- layer twists ----
    let twist: (Move & { start: number; duration: number; members: number[]; base: string }) | null = null
    let lastTwist: Move | null = null
    const history: Move[] = [] // every twist since solved, so assembling can play them back
    const randomMove = (): Move => {
      let m: Move
      do m = { axis: Math.floor(Math.random() * 3) as Axis, layer: Math.random() < 0.5 ? -1 : 1, dir: Math.random() < 0.5 ? -1 : 1 }
      while (lastTwist && lastTwist.axis === m.axis && lastTwist.layer === m.layer && lastTwist.dir === -m.dir)
      return m
    }
    const startTwist = (now: number, move: Move, duration: number) => {
      const { axis, layer, dir } = move
      const members = cubies.map((c, i) => (c.pos[axis] === layer ? i : -1)).filter(i => i >= 0)
      // the blue core shows in the cut: one panel turns with the layer, one stays put
      const s = cell()
      const orient = axis === 0 ? 'rotateY(90deg)' : axis === 1 ? 'rotateX(90deg)' : ''
      const at = (d: number) => {
        const v = (layer * s) / 2 + d
        return `translate3d(${axis === 0 ? v : 0}px, ${axis === 1 ? v : 0}px, ${axis === 2 ? v : 0}px) ${orient}`
      }
      cutS.style.transform = at(-layer * 0.6)
      cutS.style.visibility = 'visible'
      cutM.style.visibility = 'visible'
      twist = { axis, layer, dir, start: now, duration, members, base: at(layer * 0.6) }
    }
    const stepTwist = (now: number) => {
      if (!twist) return
      const p = clamp((now - twist.start) / twist.duration)
      const [ax, ay, az] = AXES[twist.axis]
      const deg = 90 * twist.dir * easeInOut(p)
      const r = `rotate3d(${ax}, ${ay}, ${az}, ${deg}deg)`
      twist.members.forEach(i => place(i, r))
      twistM = new DOMMatrix().rotateAxisAngleSelf(ax, ay, az, deg)
      twistSet = new Set(twist.members)
      cutM.style.transform = `${r} ${twist.base}`
      if (p < 1) return
      const m = new DOMMatrix().rotateAxisAngleSelf(ax, ay, az, 90 * twist.dir)
      twist.members.forEach(i => {
        const c = cubies[i]
        const q = m.transformPoint(new DOMPoint(...c.pos))
        c.pos = [Math.round(q.x), Math.round(q.y), Math.round(q.z)]
        c.rot = m.multiply(c.rot)
        place(i)
      })
      cutM.style.visibility = 'hidden'
      cutS.style.visibility = 'hidden'
      twistM = null
      lastTwist = twist
      twist = null
    }

    // ---- hover twists ----
    // Which horizontal layer the pointer is over: cast the ray from the eye through the pointer
    // into the cube's own space and see where it meets the cube.
    const layerUnderPointer = (y: number, scale: number): number | null => {
      const p = pointer.current
      if (!p.on) return null
      const inv = new DOMMatrix().translateSelf(0, y, 0).scaleSelf(scale).multiplySelf(view).inverse()
      const o = inv.transformPoint(new DOMPoint(0, 0, PERSPECTIVE))
      const d = inv.transformPoint(new DOMPoint(p.sx, p.sy, -PERSPECTIVE, 0))
      const s = cell()
      const h = 1.5 * s
      let t0 = -Infinity
      let t1 = Infinity
      for (const [oa, da] of [[o.x, d.x], [o.y, d.y], [o.z, d.z]]) {
        if (Math.abs(da) < 1e-9) {
          if (Math.abs(oa) > h) return null
          continue
        }
        const ta = (-h - oa) / da
        const tb = (h - oa) / da
        t0 = Math.max(t0, Math.min(ta, tb))
        t1 = Math.min(t1, Math.max(ta, tb))
      }
      if (t0 > t1 || t1 < 0) return null
      return clamp(Math.floor((o.y + d.y * t0 + h) / s) - 1, -1, 1)
    }
    const CUT_LAYERS = [-1, 0, 0, 1]
    const stepLayers = (dt: number, hovered: number | null) => {
      let moving = false
      for (const L of [-1, 0, 1]) {
        const target = hovered === L ? 90 * LAYER_DIR[L] : 0
        // spring, in small steps so it stays stable on slow frames
        for (let left = dt / 1000; left > 0; left -= 1 / 120) {
          const h = Math.min(left, 1 / 120)
          layerVel[L] += (-SPRING_K * (layerAngle[L] - target) - SPRING_C * layerVel[L]) * h
          layerAngle[L] += layerVel[L] * h
        }
        if (Math.abs(layerAngle[L] - target) < 0.05 && Math.abs(layerVel[L]) < 0.05) {
          layerAngle[L] = target
          layerVel[L] = 0
        } else moving = true
      }
      if (moving || hoverPlaced) {
        cubies.forEach((c, i) => place(i, layerAngle[c.pos[1]] ? `rotate3d(0, 1, 0, ${layerAngle[c.pos[1]]}deg)` : ''))
        // blue core panels on the cuts between layers, each turning with its layer
        const s = cell()
        layerCuts.current.forEach((n, k) => {
          if (!n) return
          const L = CUT_LAYERS[k]
          const a = layerAngle[L]
          // a cut shows once the layers either side of it are out of line
          const show = Math.abs(k < 2 ? layerAngle[-1] - layerAngle[0] : layerAngle[0] - layerAngle[1]) > 0.3
          n.style.visibility = show ? 'visible' : 'hidden'
          if (!show) return
          const yPlane = (k < 2 ? -s / 2 : s / 2) + (k === 0 || k === 2 ? -0.6 : 0.6)
          n.style.transform = `rotate3d(0, 1, 0, ${a}deg) translate3d(0, ${yPlane}px, 0) rotateX(90deg)`
        })
      }
      hoverPlaced = moving
      return moving || layerAngle[-1] !== 0 || layerAngle[0] !== 0 || layerAngle[1] !== 0
    }
    let hoverPlaced = false

    // ---- camera: in close, pull back while turning, then tumble gently ----
    let elapsed = 0
    let last = performance.now()
    let nextTwist = 1800
    let ry = 0
    let ryTarget = 0 // assembled: the drift eases to the nearest quarter, a clean three-quarter view
    let leanX = 0
    let leanY = 0
    let wasEngaged = false
    // the intro waits until the page has settled (the clip can play and frames come steadily, or
    // 2 s at most), so the loading work of the rest of the page doesn't make the opening stutter
    let started = false
    let firstFrame = 0
    let steady = 0
    let uprightTick = 0
    let zoom = 1
    let raf = 0
    // small screens: the cube already spans most of the width, so it starts less magnified and
    // swoops in less (huge 3D layers are also what makes phones drop frames)
    const narrow = window.matchMedia('(max-width: 767px)').matches
    // (5.2 / 2.6 before Dec 16: a tile then filled half the screen and the clips looked soft)
    const introFrom = narrow ? 2 : 3
    const zoomAmp = narrow ? 0.45 : 1
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      // capped generously, so a slow phone still finishes the intro on time instead of in slow motion
      const dt = Math.min(120, now - last)
      last = now
      if (pausedRef.current || !onScreen) return
      drawVideo(now)
      if (!started) {
        firstFrame ||= now
        steady = dt < 34 ? steady + 1 : 0
        started = (mosaic.readyState >= 3 && steady >= 4) || now - firstFrame > 2000
      }
      // during the intro a slow frame slows it a touch instead of making it jump
      if (started) elapsed += elapsed < INTRO_MS ? Math.min(dt, 34) : dt
      const ie = easeOutSoft(clamp(elapsed / INTRO_MS))
      const active = engaged.current && ie >= 1
      if (active !== wasEngaged) {
        wasEngaged = active
        if (active) ryTarget = Math.round(ry / 90) * 90
        if (active) loadPictures()
        if (active) videos.forEach(v => v.pause())
        else syncVideos()
        if (!active) nextTwist = elapsed + 1400
      }
      // assembled: stop drifting and lean gently towards the pointer; otherwise drift on
      const leanK = 1 - Math.pow(1 - 0.035, dt / 16.7) // same feel at any frame rate
      if (!active) ry += (SPIN_DEG_PER_S * dt) / 1000
      else ry += (ryTarget - ry) * leanK
      // the pose the pictures are turned upright for: the settled one, without the lean or bob
      if (active) orientView = new DOMMatrix().rotateAxisAngleSelf(1, 0, 0, -24).rotateAxisAngleSelf(0, 1, 0, -35 + ryTarget)
      leanX += ((active ? -pointer.current.y * 22 : 0) - leanX) * leanK
      leanY += ((active ? pointer.current.x * 34 : 0) - leanY) * leanK
      // a slow pull-back from filling the screen, then the swoops in close (steady while assembled)
      const target = ie < 1 ? 1 : active ? 1 : 1 + (zoomAt(elapsed - INTRO_MS) - 1) * zoomAmp
      zoom += (target - zoom) * (ie < 1 ? 1 : 1 - Math.pow(1 - 0.03, dt / 16.7))
      const scale = ie < 1 ? introFrom - (introFrom - 1) * ie : zoom
      const rx = -24 + 34 * (1 - ie) + Math.sin(elapsed / 3400) * 6 + leanX
      const y = Math.sin(elapsed / 3000) * 8 // floating in space, gently
      const yaw = -150 * (1 - ie) - 35 + ry + leanY
      const roll = 8 * (1 - ie)
      el.style.transform = `translateY(${y}px) scale(${scale}) rotateX(${rx}deg) rotateY(${yaw}deg) rotateZ(${roll}deg)`
      setView(rx, yaw, roll)
      // layers twist under the pointer once the cube is whole again
      const solved = active && !twist && !history.length
      const twisted = stepLayers(dt, solved ? layerUnderPointer(y, scale) : null)
      if (!twisted && !twist && active && history.length) {
        // assembling: undo the twists, latest first, quickly
        const m = history.pop()!
        startTwist(now, { ...m, dir: -m.dir }, SOLVE_TWIST_MS)
      } else if (!twisted && !twist && !active && elapsed >= nextTwist) {
        // drifting: keep the scramble short (undo the last twist once it reaches the cap)
        if (history.length >= MAX_SCRAMBLE) {
          const m = history.pop()!
          startTwist(now, { ...m, dir: -m.dir }, TWIST_MS)
        } else {
          const m = randomMove()
          history.push(m)
          startTwist(now, m, TWIST_MS)
        }
        nextTwist = elapsed + TWIST_EVERY_MS
      }
      stepTwist(now)
      // the upright check runs every few frames while drifting (the pictures turn over 500 ms
      // anyway); every frame while assembling, so all nine pieces of a side turn together
      if (!twisted && (active || twist || ++uprightTick % 5 === 0)) uprightAll(active)
    }
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.clearTimeout(loadTimer)
      preloaded.length = 0
    }
  }, [cubies, homeCells])

  // play / pause the videos with the button
  useEffect(() => {
    syncRef.current()
  }, [paused])

  const cutPanel = 'absolute left-0 top-0 size-full rounded-[4px] bg-[#1560d4]'
  return (
    <div ref={stage} className="pointer-events-none absolute inset-0 z-[1] flex items-center justify-center [perspective:1400px]">
      <div ref={root} data-assembled={assembled || undefined} className="group/cube relative aspect-square w-[min(380px,64vw)] will-change-transform [transform-style:preserve-3d]">
        {/* the one video behind every tile (drawn into the tiles' canvases, never shown itself) */}
        <video aria-hidden muted playsInline autoPlay preload="auto" className="pointer-events-none absolute left-0 top-0 size-px opacity-0">
          <source src={mosaicHdVideo} type="video/mp4" media={HD_MEDIA} />
          <source src={mosaicHdWebm} type="video/webm" media={HD_MEDIA} />
          <source src={mosaicVideo} type="video/mp4" />
          <source src={mosaicWebm} type="video/webm" />
        </video>
        <video aria-hidden muted playsInline preload="auto" className="pointer-events-none absolute left-0 top-0 size-px opacity-0" />
        <div ref={cutStill} className={cutPanel} style={{ visibility: 'hidden' }} />
        <div ref={cutMoving} className={cutPanel} style={{ visibility: 'hidden' }} />
        {[0, 1, 2, 3].map(k => (
          <div
            key={k}
            ref={n => {
              layerCuts.current[k] = n
            }}
            className={cutPanel}
            style={{ visibility: 'hidden' }}
          />
        ))}
        {cubies.map((c, i) => (
          <div
            key={i}
            ref={el => {
              cubieEls.current[i] = el
            }}
            className="absolute left-1/3 top-1/3 size-1/3 [transform-style:preserve-3d]"
          >
            {c.stickers.map(key => {
              return (
                <div key={key} className="absolute inset-[-0.5px] [backface-visibility:hidden]" style={{ transform: `${FACE_T[key]} translateZ(calc(var(--cell, 110px) / 2))` }}>
                  <div className="size-full overflow-hidden bg-[#196cdf]">
                    <div data-media className="relative size-full transition-[rotate] duration-500 ease-out">
                      {/* this tile's clip: its cell of the mosaic video, copied in every frame */}
                      <canvas data-tile width={MOSAIC_CELL} height={MOSAIC_CELL} className="block size-full bg-[length:900%_300%]" style={{ backgroundImage: `url(${POSTER})` }} />
                      {/* this tile's piece of its side's full picture (shown while assembled) */}
                      <div
                        data-slice
                        data-src={FACE_PICTURES[key]}
                        className="absolute inset-0 bg-[#0b3a8c] bg-[length:300%_300%] opacity-0 transition-opacity duration-500 ease-out group-data-[assembled]/cube:opacity-100"
                      />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        ))}
      </div>
      {/* the cube's hit area: hover with a mouse, tap on touch screens, Enter/Space with a keyboard */}
      <button
        type="button"
        aria-pressed={assembled}
        aria-label={t('Assemble the cube')}
        className="pointer-events-auto absolute left-1/2 top-1/2 aspect-square w-[min(440px,74vw)] -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white/70 motion-reduce:cursor-default"
        onPointerEnter={e => e.pointerType === 'mouse' && engage(true)}
        onPointerLeave={e => {
          if (e.pointerType !== 'mouse') return
          engage(false)
          pointer.current = { x: 0, y: 0, sx: 0, sy: 0, on: false }
        }}
        onPointerMove={e => track(e)}
        onPointerDown={e => {
          if (e.pointerType === 'mouse') return
          // touch: a tap assembles the cube and twists the layer under the finger, which springs
          // back a moment later; the cube lets go after a few seconds without taps
          track(e)
          engage(true)
          touchTimers.current.forEach(window.clearTimeout)
          touchTimers.current = [
            window.setTimeout(() => (pointer.current.on = false), 1100),
            window.setTimeout(() => engage(false), 6000),
          ]
        }}
        onClick={e => {
          // keyboard (Enter / Space): toggle assembled
          if (e.detail === 0) engage(!engaged.current)
        }}
      />
      <button
        type="button"
        onClick={() => setPaused(p => !p)}
        className="pointer-events-auto absolute bottom-5 left-5 flex size-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white motion-reduce:hidden"
        aria-label={paused ? t('Play animation') : t('Pause animation')}
      >
        {paused ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M8 5v14l11-7z" />
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M7 5h4v14H7zM13 5h4v14h-4z" />
          </svg>
        )}
      </button>
    </div>
  )
}

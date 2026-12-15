import { useEffect, useRef } from 'react'
import { CountUp } from '../../ui/CountUp'
import { useT } from '../../../i18n/I18n'
// Metric graphics from Figma ("Numbers – OPT animated graphics"), inlined so their parts can animate
import peopleSvg from '../../../assets/img/numbers/people.svg?raw'
import globeSvg from '../../../assets/img/numbers/globe-a.svg?raw'
import growthSvg from '../../../assets/img/numbers/growth.svg?raw'
import window1 from '../../../assets/img/numbers/window-1.svg'
import window2 from '../../../assets/img/numbers/window-2.svg'
import window3 from '../../../assets/img/numbers/window-3.svg'

const stat = 'font-semibold uppercase leading-[1.3]'
const LOOP_MS = 7000

/*
 * "By the Numbers" (Maria's Dec 2026 update, Figma "Numbers – OPT animated graphics").
 * Each card carries a graphic for its metric, cropped by the card. Animation (dev note in Figma),
 * starting when the section scrolls into view:
 *  - numbers count up from 0 (1.2 s)
 *  - 1 in 3: a ripple ring pulses around the highlighted person
 *  - 1100+: the globe's pins pulse one after another
 *  - 5M+: the three website windows appear one by one (slide up 30 px + fade, 500 ms, 150 ms apart)
 *  - 20+: the six bars grow one by one (350 ms each), the trend line draws left to right (900 ms),
 *    then the end dot appears with the same pulse ring as the pins
 * The windows and bars sequence replays after a pause. Reduced motion: final state, no motion.
 */
export function Numbers() {
  const t = useT()
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el) return
    // the trend line draws by its own length; the ripple and end ring are added to the graphics' empty groups
    el.querySelectorAll<SVGPathElement>('[id="Trend"]').forEach(p => p.setAttribute('pathLength', '1'))
    const ns = 'http://www.w3.org/2000/svg'
    const ring = (parent: Element | null, cx: number, cy: number, r: number, cls: string) => {
      if (!parent || parent.childElementCount) return
      const c = document.createElementNS(ns, 'circle')
      c.setAttribute('cx', String(cx))
      c.setAttribute('cy', String(cy))
      c.setAttribute('r', String(r))
      c.setAttribute('class', cls)
      parent.appendChild(c)
    }
    ring(el.querySelector('[id="Ripple"]'), 115, 82, 54, 'nb-ripple')
    ring(el.querySelector('[id="End ring"]'), 166.115, 23.5104, 9, 'nb-end-ring')

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.dataset.play = 'still'
      return
    }
    let timer = 0
    const play = () => {
      el.dataset.play = ''
      void el.offsetWidth // restart the CSS sequence
      el.dataset.play = 'on'
    }
    const io = new IntersectionObserver(
      ([e]) => {
        window.clearInterval(timer)
        if (!e.isIntersecting) return
        if (el.dataset.play !== 'on') play()
        timer = window.setInterval(play, LOOP_MS)
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      window.clearInterval(timer)
    }
  }, [])

  return (
    <section ref={root} data-play="idle" className="numbers px-4 py-[100px] md:px-[clamp(16px,3vw,48px)]">
      {/* contained like the sections around it (Maria, Dec 11: "it shouldn't be full width anymore") */}
      <div className="mx-auto grid w-full max-w-[1200px] gap-[30px] md:grid-cols-[1fr_minmax(462px,46%)] md:gap-y-[33px]">
        <div className="flex flex-col gap-5 md:max-w-[526px]">
          <p className="eyebrow">{t('By the Numbers')}</p>
          <h2 className="h-section">
            <span className="text-bh-blue">{t('Real people')}</span> {t('creating real impact around the world')}
          </h2>
          <p className="text-lead">{t('The numbers behind a team that earns trust every day, from our customers and from each other.')}</p>
        </div>

        <div className="relative h-[266px] overflow-hidden rounded-[11px] text-white" style={{ backgroundImage: 'linear-gradient(241.8deg, #51bff2 0%, #407abf 49%, #2f598c 98%)' }}>
          <div aria-hidden className="nb-graphic absolute -bottom-[18px] right-3 h-[165.3px] w-[230px] origin-bottom-right max-sm:scale-[0.6]" dangerouslySetInnerHTML={{ __html: peopleSvg }} />
          <p className={`${stat} absolute left-[30px] top-[38px] text-[84px] tracking-[-0.84px]`}>
            {t('1 in')} <CountUp value={3} duration={1200} />
          </p>
          <div className="absolute bottom-[53px] left-[38px] flex w-[150px] sm:w-[180px] flex-col gap-1.5">
            <p className="text-[17px] font-medium leading-[1.4] tracking-[-0.17px]">{t('Of our people')}</p>
            <p className="text-[13px] leading-[1.4] tracking-[-0.13px]">{t('have been with us for five years or more')}</p>
          </div>
        </div>

        <div className="grid gap-[30px] sm:grid-cols-3 md:col-span-2">
          <div className="relative h-[254px] overflow-hidden rounded-[11px] text-white" style={{ backgroundImage: 'linear-gradient(234.7deg, #196cdf 0%, #0e3b79 100%)' }}>
            <div aria-hidden className="nb-globe absolute -bottom-[88px] -right-[76px] size-[250px]" dangerouslySetInnerHTML={{ __html: globeSvg }} />
            <p className={`${stat} absolute left-7 top-[24px] text-[77px] tracking-[-0.77px]`}><CountUp value={1100} suffix="+" duration={1200} /></p>
            <div className="absolute left-[38px] top-[122px] flex w-[150px] flex-col gap-1.5">
              <p className="text-[17px] font-medium leading-[1.4] tracking-[-0.17px] text-bh-light-100">{t('Employees')}</p>
              <p className="text-[13px] leading-[1.4] tracking-[-0.13px] text-bh-light-0">{t('working across 16 countries')}</p>
            </div>
          </div>

          <div className="relative h-[254px] overflow-hidden rounded-[11px] bg-bh-light-300">
            <div aria-hidden className="nb-windows absolute -bottom-5 -right-10 h-[186.2px] w-[220px]">
              <img src={window1} alt="" className="absolute left-0 top-[76.15px] h-[101.5px] w-[160.8px]" />
              <img src={window2} alt="" className="absolute left-[29.6px] top-[42.3px] h-[101.5px] w-[160.8px]" />
              <img src={window3} alt="" className="absolute left-[59.2px] top-[8.46px] h-[101.5px] w-[160.8px]" />
            </div>
            <p className={`${stat} absolute left-7 top-[24px] text-[77px] tracking-[-0.77px] text-bh-blue`}><CountUp value={5} suffix="M+" duration={1200} /></p>
            <div className="absolute bottom-[65.7px] left-[34px] flex w-[150px] flex-col gap-1.5">
              <p className="text-[17px] font-medium leading-[1.4] tracking-[-0.17px] text-bh-blue-1100">{t('Customers')}</p>
              <p className="text-[13px] leading-[1.4] tracking-[-0.13px] text-bh-blue-1000">{t('who trust our brands worldwide')}</p>
            </div>
          </div>

          <div className="relative h-[254px] overflow-hidden rounded-[11px] bg-bh-light-100">
            <div aria-hidden className="nb-growth absolute bottom-[14px] right-2 h-[165.7px] w-[185px]" dangerouslySetInnerHTML={{ __html: growthSvg }} />
            <p className={`${stat} absolute left-7 top-[24px] text-[77px] tracking-[-0.77px] text-bh-blue`}><CountUp value={20} suffix="+" duration={1200} /></p>
            <div className="absolute bottom-[65.7px] left-[31px] flex w-[150px] flex-col gap-1.5">
              <p className="text-[17px] font-medium leading-[1.4] tracking-[-0.17px] text-bh-blue-1100">{t('Years')}</p>
              <p className="text-[13px] leading-[1.4] tracking-[-0.13px] text-bh-blue-1000">{t('helping businesses succeed online')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

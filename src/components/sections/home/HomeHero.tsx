import eyebrowIcon from '../../../assets/img/common/eyebrow-icon.png'
import { RotatingWord } from '../../ui/RotatingWord'
import { JobSearchBar } from '../JobSearchBar'
import { LogoStrip } from '../LogoStrip'
import { BlueFlowBackground } from './BlueFlowBackground'
import { HeroCube } from './HeroCube'
import { useEffect, useState } from 'react'
import { useI18n } from '../../../i18n/I18n'

/**
 * The hero tagline (Maryna, Dec 14, Figma "Home page OPT 1" / "Hero OPT 4"): "Imagine where you'll
 * go." left of the cube and "Build it here." right of it (from 1280 px; narrower screens put the
 * lines above and below the cube so its close-ups never run into them). It fades in once the cube has pulled back from its opening close-up.
 *
 * `?hero=7` shows the alternative Nikki liked (Figma "Hero OPT 7"): the hero opens under a dark blue
 * veil with the whole line centred, then the line and the veil fade and the cube plays on its own.
 */
function HeroTagline() {
  const { t } = useI18n()
  const veil = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('hero') === '7'
  const [phase, setPhase] = useState(0) // 0: before, 1: shown, 2: (veil only) faded away
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timers = veil ? [window.setTimeout(() => setPhase(1), 300), window.setTimeout(() => setPhase(2), reduce ? 5000 : 4200)] : [window.setTimeout(() => setPhase(1), reduce ? 0 : 2600)]
    return () => timers.forEach(window.clearTimeout)
  }, [veil])
  const line = 'font-semibold text-white [text-shadow:0_2px_24px_rgba(8,30,90,0.35)]'
  if (veil)
    return (
      <div aria-hidden className={`pointer-events-none absolute inset-0 z-[2] flex items-center justify-center bg-[#0b2c7a]/75 px-4 transition-opacity duration-[1400ms] ease-out ${phase === 2 ? 'opacity-0' : 'opacity-100'}`}>
        <p className={`text-center text-[clamp(28px,3.4vw,48px)] leading-[1.2] transition-opacity duration-700 ${line} ${phase >= 1 ? 'opacity-100' : 'opacity-0'}`}>
          {t("Imagine where you'll go.")} {t('Build it here.')}
        </p>
      </div>
    )
  // side by side (xl up): "Imagine / where / you'll go." in three lines (Dec 16) and "Build it here."
  // level with its last line, each the same distance from the cube
  const [w1, w2, ...rest] = t("Imagine where you'll go.").split(' ')
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 z-[2] flex flex-col items-center justify-between px-4 pb-14 pt-[84px] text-center transition-opacity duration-[1200ms] ease-out md:pb-20 md:pt-[110px] xl:grid xl:grid-cols-[1fr_600px_1fr] xl:items-center xl:gap-[clamp(28px,3vw,72px)] xl:px-[4.8%] xl:py-0 xl:text-left ${phase ? 'opacity-100' : 'opacity-0'}`}
    >
      <p className={`text-[clamp(24px,4vw,40px)] leading-[1.15] xl:justify-self-end xl:text-[clamp(36px,3.2vw,54px)] ${line}`}>
        {w1} <br className="hidden xl:inline" />
        {w2} <br className="hidden xl:inline" />
        {rest.join(' ')}
      </p>
      <span className="hidden xl:block" />
      <p className={`text-[clamp(24px,4vw,40px)] leading-[1.15] xl:translate-y-[1.15em] xl:justify-self-start xl:whitespace-nowrap xl:text-[clamp(36px,3.2vw,54px)] ${line}`}>{t('Build it here.')}</p>
    </div>
  )
}

export function HomeHero() {
  const { lang, t } = useI18n()
  return (
    <>
      {/* The cube hero (review call; cube motion after Maria's "logo 2" reference video; a flowing Bluehost-blue gradient behind it).
          The globe video stays on Around the World only. */}
      <section className="hero-flow relative h-[640px] overflow-hidden md:h-[826px]">
        <BlueFlowBackground />
        <h1 className="sr-only">
          {t('Careers at Bluehost')}: {t("Imagine where you'll go.")} {t('Build it here.')}
        </h1>
        <HeroCube />
        <HeroTagline />
      </section>
      <section className="bg-gradient-to-b from-[#e6f4ff] to-[#d4ebff] px-4 py-[59px]">
        <div className="mx-auto flex max-w-[1150px] flex-col items-center gap-10">
          <div className="flex flex-col items-center gap-5 text-center">
            <p className="flex items-center gap-px px-[11px] eyebrow">
              <img src={eyebrowIcon} alt="" className="h-[30px] w-12 -scale-y-100 rotate-180 object-contain" />
              {t('Find your next role')}
            </p>
            <h2 className="h-section">
              {t('A place where people can')} <RotatingWord key={lang} words={lang === 'pt' ? ['pertencer', 'construir', 'crescer', 'brilhar'] : undefined} />
            </h2>
          </div>
          <JobSearchBar />
        </div>
      </section>
      <LogoStrip />
    </>
  )
}

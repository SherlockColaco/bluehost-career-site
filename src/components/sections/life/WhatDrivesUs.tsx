import { SectionHeader } from '../../ui/SectionHeader'
import ringOuter from '../../../assets/img/drives/ring-outer.png'
import ringMid from '../../../assets/img/drives/ring-mid.svg'
import ringInner from '../../../assets/img/drives/ring-inner.svg'
import core from '../../../assets/img/drives/core.svg'
import icon from '../../../assets/img/drives/icon.svg'
// one person per photo; the four Maria chose (Dec 15, "Section_What-Drives-Us_1–4")
import person1 from '../../../assets/img/drives/person-1.jpg'
import person2 from '../../../assets/img/drives/person-2.jpg'
import person3 from '../../../assets/img/drives/person-3.jpg'
import person4 from '../../../assets/img/drives/person-4.jpg'

/*
 * "What drives us" (Figma: "What drives us – OPT F (orbit around Bluehost)", Maria's Dec 2026 update).
 * Mission and purpose sit either side of the Bluehost core; photos from our events orbit it slowly,
 * staying upright. Positions are percentages of the 500 px ring so the stage scales on phones.
 * Reduced motion: the photos stay where the design puts them.
 */
const mid = [
  { src: person1, left: 9, top: 23.4 },
  { src: person2, left: 24, top: 76 },
  { src: person3, left: 63, top: 8.6 },
]
const inner = [{ src: person4, left: 66, top: 53.8 }]

function Photo({ src, left, top }: { src: string; left: number; top: number }) {
  return (
    <img src={src} alt="" loading="lazy" className="wd-photo absolute size-[16%] rounded-full border-[3.75px] border-white object-cover shadow-[0_6px_18px_rgba(14,59,121,0.18)]" style={{ left: `${left}%`, top: `${top}%` }} />
  )
}

function Text({ label, title, body, align }: { label: string; title: string; body: string; align: 'left' | 'right' }) {
  const right = align === 'right'
  return (
    <div className={`flex w-full max-w-[330px] flex-col items-center gap-4 text-center ${right ? 'md:items-end md:text-right' : 'md:items-start md:text-left'}`}>
      <span className="rounded-[22px] border-[1.1px] border-[#3782e7] bg-white/[0.16] px-[15.4px] py-[6.6px] text-[14.3px] font-semibold text-bh-blue">{label}</span>
      <p className="text-[clamp(24px,2.4vw,34px)] font-semibold leading-[1.25]">{title}</p>
      <p className="text-[17px] leading-[1.5]">{body}</p>
    </div>
  )
}

export function WhatDrivesUs() {
  return (
    <section id="values" className="scroll-mt-24 overflow-hidden px-4 py-[90px]" style={{ backgroundImage: 'linear-gradient(123.3deg, #99c4ff 0%, #c5f0ff 101%)' }}>
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-14">
        <SectionHeader eyebrow="What drives us" title={<><span className="text-bh-blue">The purpose</span> behind everything we build</>} />
        <div className="grid w-full items-center justify-items-center gap-10 md:grid-cols-[1fr_minmax(0,500px)_1fr] md:gap-5">
          <Text align="right" label="Our mission" title="To give small businesses the confidence to think big." body="We make complex technology feel simple and keep real human help close, so our customers can focus on what they love." />
          <div aria-hidden className="relative order-first aspect-square w-full max-w-[500px] md:order-none">
            <img src={ringOuter} alt="" className="absolute inset-0 size-full" />
            <img src={ringMid} alt="" className="absolute inset-[12%] size-[76%]" />
            <img src={ringInner} alt="" className="absolute inset-[24%] size-[52%]" />
            <div className="absolute inset-[34%]">
              <img src={core} alt="" className="absolute -inset-[37.5%] size-[175%] max-w-none" />
              <img src={icon} alt="" className="absolute left-1/2 top-1/2 w-[40%] -translate-x-1/2 -translate-y-1/2" />
            </div>
            <div className="wd-orbit absolute inset-0">{mid.map(p => <Photo key={p.src} {...p} />)}</div>
            <div className="wd-orbit wd-orbit-rev absolute inset-0">{inner.map(p => <Photo key={p.src} {...p} />)}</div>
          </div>
          <Text align="left" label="Our purpose" title="We believe every small business deserves the opportunity to succeed online." body="Every role at Bluehost Group, in every brand and from support to engineering, connects to a real business with a real dream behind it." />
        </div>
      </div>
    </section>
  )
}

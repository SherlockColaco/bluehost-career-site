import { useMemo, useState } from 'react'
import { affinityGroups, type AffinityCategory, type AffinityGroup } from '../../../data/affinityGroups'

/*
 * "Find your people in our affinity groups" (Maryna's new design, Dec 14, Figma Life at Bluehost +
 * "Affinity tile"): filter tabs by category, then a staggered grid of photo tiles. Each tile has a
 * tab at its bottom left and the group's name sits in the notch beside it. Hover / focus: blue
 * outline, the photo darkens from the bottom and the description appears, the name turns blue.
 * The grid shows the first rows with a fade and "Show all 33 groups" below.
 */

// the tile outline in Figma's 280 × 330 frame: a rounded photo with a tab dropping from its bottom left
const SHAPE =
  'M16 0H264Q280 0 280 16V264Q280 280 264 280H118C100 280 94 286 87 299L80 313C74 325 68 330 55 330H16Q0 330 0 314V16Q0 0 16 0Z'
const MASK = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 280 330' preserveAspectRatio='none'><path d='${SHAPE}'/></svg>`)}")`

function Tile({ group }: { group: AffinityGroup }) {
  return (
    <div
      tabIndex={group.description ? 0 : undefined}
      className="group relative aspect-[280/330] w-full outline-none transition-[filter] duration-300 hover:drop-shadow-[0_10px_24px_rgba(25,108,223,0.28)] focus-visible:drop-shadow-[0_10px_24px_rgba(25,108,223,0.28)]"
    >
      <div className="absolute inset-0" style={{ maskImage: MASK, WebkitMaskImage: MASK, maskSize: '100% 100%', WebkitMaskSize: '100% 100%' }}>
        <img src={group.image} alt="" loading="lazy" className="size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(14,59,121,0)] from-30% to-[rgba(8,38,92,0.92)] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
        {group.description && (
          <p className="absolute inset-x-[7%] bottom-[24%] translate-y-2 text-[clamp(12px,1.15vw,16px)] leading-[1.45] text-white opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
            {group.description}
          </p>
        )}
      </div>
      {/* the outline, drawn on the same shape (light blue, Bluehost blue on hover) */}
      <svg aria-hidden viewBox="0 0 280 330" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 size-full overflow-visible">
        <path d={SHAPE} fill="none" vectorEffect="non-scaling-stroke" className="stroke-[#bcd4f6] stroke-[1.2] transition-[stroke] duration-300 group-hover:stroke-bh-blue group-hover:stroke-[1.6] group-focus-visible:stroke-bh-blue" />
      </svg>
      <p className="absolute bottom-0 right-0 flex h-[15.2%] w-[66%] items-center justify-end text-right text-[12px] font-semibold leading-[1.15] [overflow-wrap:anywhere] sm:text-[clamp(13px,1.15vw,16px)] text-bh-black transition-colors duration-300 group-hover:text-bh-blue group-focus-visible:text-bh-blue">
        {/* lets "AllThingsMechanical" wrap between words on small tiles */}
        {group.name.replace(/([a-z])([A-Z])/g, '$1\u200B$2')}
      </p>
    </div>
  )
}

type Filter = 'All' | AffinityCategory
const TABS: { key: Filter; label: string }[] = [
  { key: 'All', label: 'All groups' },
  { key: 'Belonging', label: 'Belonging' },
  { key: 'Hobbies & Sports', label: 'Hobbies & sports' },
  { key: 'Learning & Growth', label: 'Learning & growth' },
  { key: 'Well-being', label: 'Wellbeing' },
]
const COLLAPSED = 12

/** All groups: the categories take turns (Figma: each row mixes belonging, hobbies, learning and wellbeing). */
function interleaved(list: AffinityGroup[]) {
  const by = TABS.slice(1).map(t => list.filter(g => g.category === t.key).sort((a, b) => a.name.localeCompare(b.name)))
  const out: AffinityGroup[] = []
  for (let i = 0; out.length < list.length; i++) by.forEach(c => c[i] && out.push(c[i]))
  return out
}

export function AffinityGroups({ id }: { id?: string }) {
  const [filter, setFilter] = useState<Filter>('All')
  const [open, setOpen] = useState(false)
  const shown = useMemo(() => (filter === 'All' ? interleaved(affinityGroups) : affinityGroups.filter(g => g.category === filter).sort((a, b) => a.name.localeCompare(b.name))), [filter])
  const clipped = !open && shown.length > COLLAPSED
  const count = (k: Filter) => (k === 'All' ? affinityGroups.length : affinityGroups.filter(g => g.category === k).length)

  return (
    <section id={id} className="scroll-mt-24 py-[60px] md:py-[90px]">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-10 px-4">
        <div className="flex max-w-[1000px] flex-col items-center gap-5 text-center">
          <p className="eyebrow">community</p>
          <h2 className="h-section">
            Find your people in our <span className="text-bh-blue">affinity groups</span>
          </h2>
          <p className="text-lead max-w-[800px]">Our 33 employee-led affinity groups create space for connection, learning, advocacy, and a lot of fun. Whether you want to champion inclusion, train for a race, or share your favorite recipe, there is a community waiting for you.</p>
        </div>

        <div role="tablist" aria-label="Affinity group categories" className="flex flex-wrap justify-center gap-2.5">
          {TABS.map(tab => {
            const on = tab.key === filter
            return (
              <button
                key={tab.key}
                role="tab"
                aria-selected={on}
                onClick={() => {
                  setFilter(tab.key)
                  setOpen(false)
                }}
                className={`rounded-lg border px-3 py-2 text-[13px] sm:px-[18px] sm:py-2.5 sm:text-[15px] font-medium leading-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bh-blue ${on ? 'border-bh-blue bg-bh-blue text-white' : 'border-[#d6e3f5] bg-white text-bh-black hover:border-bh-blue hover:text-bh-blue'}`}
              >
                {tab.label} ({count(tab.key)})
              </button>
            )
          })}
        </div>

        <div className="relative w-full">
          {/* staggered: every other column sits lower, as in the design */}
          <div
            role="tabpanel"
            className="grid grid-cols-2 gap-x-4 gap-y-5 pb-[60px] sm:gap-x-6 lg:grid-cols-4 lg:gap-x-[31px] lg:gap-y-6 lg:pb-[72px] [&>*:nth-child(2n)]:max-lg:translate-y-[60px] [&>*:nth-child(4n+2)]:lg:translate-y-[72px] [&>*:nth-child(4n+4)]:lg:translate-y-[72px]"
          >
            {(clipped ? shown.slice(0, COLLAPSED) : shown).map(g => (
              <Tile key={g.name} group={g} />
            ))}
          </div>
          {clipped && <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-b from-transparent to-white" />}
        </div>

        {shown.length > COLLAPSED && (
          <button
            onClick={() => setOpen(o => !o)}
            className="rounded-lg border border-bh-blue bg-white px-5 py-3 text-[15px] font-medium text-bh-blue transition-colors hover:bg-bh-blue hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bh-blue"
          >
            {open ? 'Show fewer groups' : `Show all ${shown.length} groups`}
          </button>
        )}
      </div>
    </section>
  )
}

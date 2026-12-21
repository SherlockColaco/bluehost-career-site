// Every colleague story on the site in one list (HR: "combine all testimonials from the
// different pages into one"): the home stories, the Life at Bluehost stories and the
// country pages' quotes. The same list is shown on the home and Life at Bluehost pages.
import andrew from '../assets/img/people/andrew-jackson.jpg'
import jorge from '../assets/img/people/jorge-tristan.png'
import jose from '../assets/img/people/jose-castellano.jpg'
import maaz from '../assets/img/people/maaz-mansoor.png'
import rakshitha from '../assets/img/people/rakshitha-rai.png'
import brittney from '../assets/img/people/brittney-baring.jpg'
import candice from '../assets/img/people/candice-bethea.jpg'
import chelsey from '../assets/img/people/chelsey-attia.jpg'
import ulisesTall from '../assets/img/people/ulises-di-toro-tall.jpg'
import mariaTall from '../assets/img/people/maria-marcondes-tall.jpg'
import saraTall from '../assets/img/people/sara-klosterman-tall.jpg'
import { countries } from './countries'

export interface Testimonial {
  quote: string
  name: string
  role: string
  photo?: string
  /** where the face sits in the photo (CSS object-position), so the photo band frames it */
  focus?: string
  /** a higher-quality portrait used for the photo band instead of `photo` */
  tall?: { src: string; focus: string; zoom?: number }
  /**
   * How the photo sits in the card's 5:4 photo band, so the whole face shows, centred and at the
   * same size on every card: the picture's width and height and its left / top offset, all in %
   * of the band (worked out from each face's position, found with a face detector).
   */
  frame?: { w: number; h: number; x: number; y: number }
}

const featured: Testimonial[] = [
  { quote: 'My journey here started 14 years ago. What I love most is how the company has evolved so many times. It feels like starting a new job every few years, but with the same great people by your side. Roles may change, but the sense of community stays the same.', name: 'Jorge Tristan', role: 'System Administrator · Argentina', photo: jorge },
  { quote: 'I joined Bluehost in 2016 and have seen firsthand how deeply the company lives its customer-first culture. What has kept me here is the people and the purpose. If you are looking for a place where you feel valued and proud of the difference your work makes, you will find it here.', name: 'Andrew Jackson', role: 'Director, Customer Advocacy · United States', photo: andrew },
  { quote: "I joined as a Sales Agent, and less than a year later I was part of the Bluehost marketing team. Growth here isn't just possible, it's encouraged. This is a place where your ambition is matched by opportunity.", name: 'Maaz Mansoor', role: 'Product Marketing Specialist · Canada', photo: maaz },
  { quote: 'My favorite part of my job is the people. I get to work with teams not just in India, but across the globe. Working with people from different cultural backgrounds brings fresh perspectives and little learning moments every day.', name: 'Rakshitha Rai', role: 'Content Marketing · India', photo: rakshitha },
  { quote: 'What keeps me going is knowing that every effort we make, every customer we help, and every solution we find contributes to something bigger than ourselves. We are here to grow, support each other, and make a difference.', name: 'Jose Castellano', role: 'Product Support Specialist · Philippines', photo: jose },
  { quote: "I've felt most empowered in moments when I was trusted to take an idea, run with it, and turn it into real impact. Having both ownership and the freedom to experiment is where creativity and confidence really grow.", name: 'Chelsey Attia', role: 'Senior Social Media Manager · United States', photo: chelsey },
  { quote: "Borrow someone else's belief in you. Sometimes your leaders or mentors see your potential long before you see it yourself. If you trust them, let their confidence carry you until yours catches up.", name: 'Brittney Baring', role: 'Talent Acquisition Supervisor · Philippines', photo: brittney },
  { quote: "Don't wait until you feel 100% ready. Step forward, speak up, and trust the value of your perspective. Stay curious, build strong networks, and never underestimate the impact you can make.", name: 'Candice Bethea', role: 'Senior Director, Learning and Development · United States', photo: candice },
]

const fromCountries: Testimonial[] = countries.flatMap(c => c.quotes.map(q => ({ quote: q.text, name: q.name, role: q.role.replace(' | ', ' · '), photo: q.photo })))

// where each face sits, for photos whose face is off the usual spot (see Testimonial.focus)
const FOCUS: Record<string, string> = { 'Rianne Collantes': '50% 0%' }

// Full-height pictures (Maria, Dec 17: "with the portrait format we can frame it in a way they'll
// fill the entire background, without the texts in people's faces")
const TALL: Record<string, Testimonial['tall']> = {
  'Ulises di Toro': { src: ulisesTall, focus: '50% 22%', zoom: 1.3 },
  'Maria Marcondes': { src: mariaTall, focus: '50% 0%' },
  'Sara Klosterman': { src: saraTall, focus: '50% 30%' },
}

// Face framing per photo (Dec 21: "all of them centred and showing the full face")
const FRAME: Record<string, NonNullable<Testimonial['frame']>> = {
  'Andrew Jackson': { w: 100.0, h: 125.0, x: 0.0, y: 0 },
  'Jorge Tristan': { w: 100.0, h: 125.0, x: 0.0, y: -17.25 },
  'Jose Castellano': { w: 100.0, h: 125.0, x: 0.0, y: -6.87 },
  'Maaz Mansoor': { w: 104.44, h: 130.55, x: 0.0, y: 0 },
  'Rakshitha Rai': { w: 136.99, h: 171.23, x: -14.25, y: 0 },
  'Brittney Baring': { w: 111.11, h: 138.89, x: -4.67, y: -0.28 },
  'Candice Bethea': { w: 100.0, h: 125.0, x: 0.0, y: 0 },
  'Chelsey Attia': { w: 100.0, h: 125.0, x: 0.0, y: -3.75 },
  'Ulises di Toro': { w: 153.33, h: 287.36, x: -9.8, y: -36.21 },
  'Maria Marcondes': { w: 100.0, h: 166.67, x: 0.0, y: -7.0 },
  'Sara Klosterman': { w: 104.9, h: 176.68, x: -4.9, y: -11.48 },
  'Blair Penney': { w: 100.0, h: 125.0, x: 0.0, y: -1.62 },
  'Douglas Reis': { w: 100.0, h: 125.0, x: 0.0, y: 0 },
  'Raymond van Bergen': { w: 142.35, h: 177.94, x: -12.63, y: -20.82 },
  'Rianne Collantes': { w: 100.0, h: 140.62, x: 0.0, y: -28.05 },
}

const all: Testimonial[] = [...featured, ...fromCountries]
  .filter((t, i, list) => list.findIndex(x => x.name === t.name) === i)
  .map(t => ({ ...t, ...(FOCUS[t.name] && { focus: FOCUS[t.name] }), ...(TALL[t.name] && { tall: TALL[t.name] }), ...(FRAME[t.name] && { frame: FRAME[t.name] }) }))

/*
 * Order (Nikki, Dec 17): Nikki's lead-in, then the best pictures, then everyone else, with the
 * lower-quality pictures last. Every card shows its photo in a band at the top (Dec 21 design).
 */
const LEAD = ['Andrew Jackson', 'Chelsey Attia', 'Candice Bethea', 'Douglas Reis', 'Jose Castellano', 'Rakshitha Rai']
const LOW_QUALITY = ['Jorge Tristan', 'Raymond van Bergen', 'Maaz Mansoor', 'Blair Penney', 'Brittney Baring']
const BEST = ['Ulises di Toro', 'Maria Marcondes', 'Sara Klosterman', 'Rianne Collantes']

const lead = LEAD.map(n => all.find(t => t.name === n)).filter((t): t is Testimonial => !!t)
const others = all.filter(t => !lead.includes(t))
const isLow = (t: Testimonial) => !t.photo || LOW_QUALITY.some(n => n.toLowerCase() === t.name.toLowerCase())
const best = BEST.map(n => others.find(t => t.name === n)).filter((t): t is Testimonial => !!t)
const low = others.filter(t => isLow(t) && !best.includes(t))
const mid = others.filter(t => !best.includes(t) && !low.includes(t))

export const testimonials: Testimonial[] = [...lead, ...best, ...mid, ...low]

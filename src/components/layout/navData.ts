import argentina from '../../assets/img/nav/countries/argentina.jpg'
import brazil from '../../assets/img/nav/countries/brazil.jpg'
import canada from '../../assets/img/nav/countries/canada.jpg'
import india from '../../assets/img/nav/countries/india.jpg'
import italy from '../../assets/img/nav/countries/italy.jpg'
import netherlands from '../../assets/img/nav/countries/netherlands.jpg'
import philippines from '../../assets/img/nav/countries/philippines.jpg'
import spain from '../../assets/img/nav/countries/spain.jpg'
import unitedKingdom from '../../assets/img/nav/countries/united-kingdom.jpg'
import unitedStates from '../../assets/img/nav/countries/united-states.jpg'
import customerService from '../../assets/img/nav/teams/customer-service.webp'
import executive from '../../assets/img/nav/teams/executive.webp'
import facilities from '../../assets/img/nav/teams/facilities.webp'
import finance from '../../assets/img/nav/teams/finance.webp'
import fulfillment from '../../assets/img/nav/teams/fulfillment.webp'
import humanResources from '../../assets/img/nav/teams/human-resources.webp'
import legal from '../../assets/img/nav/teams/legal.webp'
import marketing from '../../assets/img/nav/teams/marketing.webp'
import product from '../../assets/img/nav/teams/product.webp'
import sales from '../../assets/img/nav/teams/sales.webp'
import technology from '../../assets/img/nav/teams/technology-and-engineering.webp'
import lifePurpose from '../../assets/img/nav/life/purpose.jpg'
import lifeBenefits from '../../assets/img/nav/life/benefits.jpg'
import lifeAffinity from '../../assets/img/nav/life/affinity.jpg'
import lifeAwards from '../../assets/img/nav/life/awards.jpg'
import lifePromise from '../../assets/img/nav/life/promise.jpg'

export interface NavCard {
  label: string
  to: string
  image: string
  /** the image is a logo, centred on the Bluehost gradient (instead of a cover photo) */
  logo?: boolean
  /** card background behind a cut-out photo (each team has its own, from Maryna's "Nav Our team" frame) */
  gradient?: string
}

/** "Our team" mega-menu (order matches Figma, Maria's navbar update, Dec 2026). Photos: real Bluehost people, exported from Maryna's "Nav Our team" frame (Dec 21). */
export const teamNav: NavCard[] = [
  { label: 'Customer Service', to: '/our-teams/customer-service', image: customerService, gradient: 'linear-gradient(127.6deg, #196cdf 0%, #0e3b79 50%, #27d0d6 100%)' },
  { label: 'Executive', to: '/our-teams/executive', image: executive, gradient: 'linear-gradient(127.6deg, #6496ec 0%, #196cdf 100%)' },
  { label: 'Facilities', to: '/our-teams/facilities', image: facilities, gradient: 'linear-gradient(127.6deg, #7fb0f7 0%, #356ad8 100%)' },
  { label: 'Finance', to: '/our-teams/finance', image: finance, gradient: 'linear-gradient(127.6deg, #196cdf 0%, #4486e0 50%, #2fb0ca 100%)' },
  { label: 'Fulfillment', to: '/our-teams/fulfillment', image: fulfillment, gradient: 'linear-gradient(127.6deg, #95bffa 0%, #4f82e0 100%)' },
  { label: 'Legal', to: '/our-teams/legal', image: legal, gradient: 'linear-gradient(127.6deg, #7fb0f7 0%, #196cdf 50%, #51a1ba 100%)' },
  { label: 'Human Resources', to: '/our-teams/human-resources', image: humanResources, gradient: 'linear-gradient(127.6deg, #519af2 0%, #0c2a5c 50%, #3d7f66 100%)' },
  { label: 'Marketing', to: '/our-teams/marketing', image: marketing, gradient: 'linear-gradient(127.6deg, #6496ec 0%, #0e3b79 50%, #51a1ba 100%)' },
  { label: 'Product', to: '/our-teams/product', image: product, gradient: 'linear-gradient(127.6deg, #7fb0f7 0%, #196cdf 100%)' },
  { label: 'Sales', to: '/our-teams/sales', image: sales, gradient: 'linear-gradient(127.6deg, #4f82e0 0%, #0b1f3a 50%, #3d7c96 100%)' },
  { label: 'Tech & Engineering', to: '/our-teams/technology-and-engineering', image: technology, gradient: 'linear-gradient(234.6deg, #0055cb 0%, #27d0d6 100%)' },
]

/** "Around the World" mega-menu, A to Z (Maria's navbar update, Dec 2026). */
export const countryNav: NavCard[] = [
  { label: 'Argentina', to: '/locations/argentina', image: argentina },
  { label: 'Brazil', to: '/locations/brazil', image: brazil },
  { label: 'Canada', to: '/locations/canada', image: canada },
  { label: 'India', to: '/locations/india', image: india },
  { label: 'Italy', to: '/locations/italy', image: italy },
  { label: 'Netherlands', to: '/locations/netherlands', image: netherlands },
  { label: 'Philippines', to: '/locations/philippines', image: philippines },
  { label: 'Spain', to: '/locations/spain', image: spain },
  { label: 'United Kingdom', to: '/locations/united-kingdom', image: unitedKingdom },
  { label: 'United States', to: '/locations/united-states', image: unitedStates },
]

/** "Life at Bluehost" mega-menu: photo cards that jump to sections of the page (order matches Figma; photos from Maria, Dec 15). */
export const lifeNav: NavCard[] = [
  { label: 'Purpose, mission & values', to: '/life-at-bluehost#values', image: lifePurpose },
  { label: 'Benefits', to: '/life-at-bluehost#benefits', image: lifeBenefits },
  { label: 'Affinity Groups', to: '/life-at-bluehost#affinity-groups', image: lifeAffinity },
  { label: 'Our promise to you', to: '/life-at-bluehost#growth', image: lifePromise },
  { label: 'Awards & recognition', to: '/life-at-bluehost#awards', image: lifeAwards },
]

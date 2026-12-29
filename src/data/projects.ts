/**
 * Projects — the /projects portfolio.
 *
 * WHAT IS IN HERE TODAY: one live product of our own (Truplexy) and five
 * design concepts (Chefhome, Horizon Grove, SHOP.CO, 57Dentcare, Cravings).
 * None names a client, and none claims a metric.
 *
 * WHY THAT MATTERS. The previous Zenova site shipped six fictional case
 * studies (Northwind Labs, Aperture Health, Stellar Capital, Cobalt Studio,
 * Mosaic, Verge) with invented clients and invented results — see the header of
 * data/site.ts. Those were purged. A concept is not a quiet way to bring them
 * back: the moment one of these acquires a client name or a percentage, it has
 * become the thing that was removed.
 *
 * THE THREE KINDS OF ENTRY
 *   - `concept: true` — a design exercise we did for ourselves. Shelved under
 *     "Design concepts" on the home page and labelled on /projects and its page.
 *   - `demo: true` — a sample build with nothing shipped. Labelled "Demo".
 *   - neither — real work. Truplexy is our own product, so it has no `client`
 *     and reads "Self-initiated"; its `url` adds a link to the live site.
 *
 * TO PUBLISH A CLIENT PROJECT
 *   1. Fill in `client` — real name, and only with their agreement to be named.
 *      If they would rather not be, leave the entry drafted rather than
 *      anonymising it into something a reader cannot verify.
 *   2. Check `outcomes` — a number goes in only if it can be stood behind and
 *      the client has agreed to publish it. An empty array is fine; the detail
 *      page renders without the block.
 *   3. Leave `demo` and `concept` unset.
 *   4. Set `draft: false`.
 *
 * `draft` still works and is still the right tool for a real write-up that is
 * half finished: drafts never reach getStaticPaths, so they cannot be linked
 * to, indexed, or reached by guessing the URL.
 *
 * IMAGES for the concepts live in src/assets/works/ and are imported so
 * astro:assets resizes and re-encodes them at build. Each concept has one
 * main thumbnail, `<name>.webp` at 1500x1350 (10:9), used on /projects, the home
 * page and the service pages, plus 3-5 detail images, `<name>-NN-section.webp`
 * at 2400x1500 (16:10), that rotate in the showcase on its own page. Keep every
 * detail image of a project at the same ratio: the showcase frame takes the
 * tallest one. Truplexy is a live site, so its images are hotlinked from
 * truplexy.com (lib/remote-image.ts) and stay current without a rebuild.
 */

import type { MotifKind, ServiceSlug } from './site';
import { TRUPLEXY_IMAGES, TRUPLEXY_SHOWCASE, type AnyImage, type Gallery, type Slide } from '../lib/remote-image';
// Maison Vérane
import maisonThumb from '../assets/works/maison-verane-luxury-real-estate-website.webp';
import maison1 from '../assets/works/maison-verane-luxury-real-estate-website-01-hero.webp';
import maison2 from '../assets/works/maison-verane-luxury-real-estate-website-02-featured.webp';
import maison3 from '../assets/works/maison-verane-luxury-real-estate-website-03-listings.webp';
import maison4 from '../assets/works/maison-verane-luxury-real-estate-website-04-collections.webp';
import maison5 from '../assets/works/maison-verane-luxury-real-estate-website-05-closing.webp';
// Atelier Sel
import atelierThumb from '../assets/works/atelier-sel-restaurant-website.webp';
import atelier1 from '../assets/works/atelier-sel-restaurant-website-01-hero.webp';
import atelier2 from '../assets/works/atelier-sel-restaurant-website-02-dishes.webp';
import atelier3 from '../assets/works/atelier-sel-restaurant-website-03-chef.webp';
import atelier4 from '../assets/works/atelier-sel-restaurant-website-04-menu.webp';
import atelier5 from '../assets/works/atelier-sel-restaurant-website-05-closing.webp';
// Fennel
import fennelThumb from '../assets/works/fennel-food-delivery-app.webp';
import fennel1 from '../assets/works/fennel-food-delivery-app-01-browse.webp';
import fennel2 from '../assets/works/fennel-food-delivery-app-02-checkout-tracking.webp';
import fennel3 from '../assets/works/fennel-food-delivery-app-03-all-screens.webp';
// Alder Health
import alderThumb from '../assets/works/alder-health-clinic-website.webp';
import alder1 from '../assets/works/alder-health-clinic-website-01-hero.webp';
import alder2 from '../assets/works/alder-health-clinic-website-02-specialties.webp';
import alder3 from '../assets/works/alder-health-clinic-website-03-doctors.webp';
import alder4 from '../assets/works/alder-health-clinic-website-04-faq.webp';
import alder5 from '../assets/works/alder-health-clinic-website-05-closing.webp';
// Lumen
import lumenThumb from '../assets/works/lumen-saas-analytics-platform.webp';
import lumen1 from '../assets/works/lumen-saas-analytics-platform-01-hero.webp';
import lumen2 from '../assets/works/lumen-saas-analytics-platform-02-features.webp';
import lumen3 from '../assets/works/lumen-saas-analytics-platform-03-pricing.webp';
import lumen4 from '../assets/works/lumen-saas-analytics-platform-04-dashboard.webp';

/** Detail images for a concept's showcase, on the colour its images are exported against. */
const showcase = (background: string, slides: Slide[]): Gallery => ({ background, slides });

export interface Project {
  slug: string;
  /** Drafts never reach getStaticPaths. Flip only when the entry is real. */
  draft: boolean;
  /**
   * A sample build shipped to fill the portfolio, not a client engagement.
   * Rendered as a visible "Demo" label everywhere the project appears — never
   * dressed up as real work.
   */
  demo?: boolean;
  /**
   * A design concept made for ourselves, not a client engagement. Rendered as
   * a visible "Concept" label everywhere the project appears.
   */
  concept?: boolean;
  title: string;
  /**
   * Optional, and absent on demos and concepts. There is no client behind
   * them, and inventing one is exactly what the header of this file exists to
   * prevent.
   */
  client?: string;
  /** The live site, for a project that has shipped. Linked from its page. */
  url?: string;
  service: ServiceSlug;
  year: string;
  /** One line, used on the /projects row. */
  summary: string;
  /** The detail page lede, under the h1. */
  intro: string;
  /** What we actually did. */
  scope: string[];
  stack: string[];
  /** Published numbers only. Empty is valid and renders no block. */
  outcomes: { value: string; label: string }[];
  /** The narrative body of the case study. */
  sections: { heading: string; body: string }[];
  /**
   * Card and hero artwork when there is no `image`. Defaults to the service's
   * own motif.
   *
   * Deliberately NOT an Artifact index: all eight of those drawings are spoken
   * for by DELIVERABLES and now render on the service pages, so a project
   * reusing one would show the reader the same drawing they just saw labelled
   * "Your website" — which reads as a rendering bug, not as a house style.
   *
   * For the same reason each project below picks one of the four project
   * motifs rather than falling through to its service's drawing, which sits in
   * the hero panel directly above it on /services/<slug>.
   */
  motif?: MotifKind;
  /** Overrides the service's gradient rotation, if this project wants its own. */
  angle?: string;
  /**
   * A screenshot or showcase. Preferred over the motif when set.
   *
   * The four slots (`src`, `small`, `wide`, `full`) are separate so a project
   * can supply a different crop per frame on /projects and its detail page. The
   * concepts all point at the same 10:9 export; the frames crop it with
   * object-fit: cover.
   */
  image?: {
    src: AnyImage;
    small: AnyImage;
    wide: AnyImage;
    full: AnyImage;
    alt: string;
    /**
     * Set this when the picture is not 10:9 and must not be cropped, such as a
     * 1200x630 social card. The cards then show it whole, on this colour.
     */
    backdrop?: string;
  };
  /**
   * Pictures that rotate in the detail page's showcase instead of `image`,
   * which still serves the rows on /projects and the service pages.
   */
  gallery?: Gallery;
  /** Absolute URL of a 1200×630 social card for the detail page. Defaults to the site's. */
  ogImage?: { src: string; alt: string };
}

export const PROJECTS: Project[] = [
  {
    slug: 'truplexy',
    draft: false,
    title: 'Truplexy',
    service: 'ai',
    year: '2026',
    url: 'https://truplexy.com',
    motif: 'inbox',
    image: {
      src: TRUPLEXY_IMAGES.ogCard,
      small: TRUPLEXY_IMAGES.ogCard,
      wide: TRUPLEXY_IMAGES.ogCard,
      full: TRUPLEXY_IMAGES.ogCard,
      alt: TRUPLEXY_IMAGES.ogCard.alt,
      backdrop: '#d5d3ea',
    },
    gallery: TRUPLEXY_SHOWCASE,
    ogImage: { src: TRUPLEXY_IMAGES.ogCard.src, alt: TRUPLEXY_IMAGES.ogCard.alt },
    summary:
      'Our own AI customer support platform: one assistant on every channel, one inbox for the team, a person when it matters.',
    intro:
      'Truplexy is a product we built and run ourselves. It puts a human-like AI assistant on the channels customers already use and brings every conversation into a single inbox, handing over to a person with the whole conversation attached.',
    scope: [
      'Product design and the marketing site',
      'AI assistant, knowledge base and human handoff',
      'Channel integrations, REST API and webhooks',
      'Docs, pricing and the sign-up flow',
    ],
    stack: ['Astro', 'REST API', 'Webhooks', 'Web chat SDK'],
    outcomes: [],
    sections: [
      {
        heading: 'Every channel, one platform',
        body: 'Customers do not pick a support channel to suit the business. Truplexy meets them on website chat, Telegram, Discord, WhatsApp, Messenger, Instagram and email, and connects to Shopify, WooCommerce, WordPress, HubSpot, Zendesk, Slack and Microsoft Teams, so the team works from one inbox instead of seven.',
      },
      {
        heading: 'Human when it matters',
        body: "The assistant answers first, from the business's own knowledge, and the moment a person is needed it hands over with the whole conversation and what it knows about the customer attached. Nobody has to ask the question again.",
      },
      {
        heading: 'Built to be built on',
        body: 'A website chat SDK, a REST API and webhooks sit next to the dashboard, so teams can add a channel of their own or push conversations into the tools they already run.',
      },
    ],
  },
  {
    slug: 'maison-verane',
    draft: false,
    concept: true,
    title: 'Maison Vérane',
    service: 'web',
    year: '2026',
    motif: 'browser',
    image: {
      src: maisonThumb,
      small: maisonThumb,
      wide: maisonThumb,
      full: maisonThumb,
      alt: 'Maison Vérane luxury real estate website concept: a quiet editorial homepage hero with a property search panel over architectural photography.',
    },
    gallery: showcase('#E2DBCE', [
      { image: maison1, alt: 'Maison Vérane homepage hero: a headline in Cormorant Garamond over architectural photography, with a property search panel.' },
      { image: maison2, alt: 'Maison Vérane featured residence section with a large photograph and key details.' },
      { image: maison3, alt: 'Maison Vérane listings page: filters above a clean grid of residences with price, location and key specs.' },
      { image: maison4, alt: 'Maison Vérane curated collections that group homes by lifestyle.' },
      { image: maison5, alt: 'Maison Vérane private consultation call to action and footer.' },
    ]),
    summary:
      'A quiet, editorial website for a fictional European luxury-property agency.',
    intro:
      'Maison Vérane is a design concept rather than a client engagement. It imagines a private agency that sells architect-designed homes across Europe, where the design stays out of the way of the architecture and large photography sets an unhurried, editorial tone.',
    scope: [
      'Responsive UI/UX design',
      'Homepage with hero search, featured residence and curated collections',
      'Listings page with filters and a clean property grid',
      'Private consultation section and footer',
    ],
    stack: ['Figma', 'UI/UX design', 'Responsive design'],
    outcomes: [],
    sections: [
      {
        heading: 'Quiet, but practical',
        body: 'Cormorant Garamond headlines, a bone-and-bronze palette and large photography keep the page unhurried. Behind that tone it stays practical: a search panel sits in the hero, curated collections group homes by lifestyle, and the Listings page presents residences in a clean grid with price, location and key specs.',
      },
      {
        heading: 'Ending on a conversation',
        body: 'A private consultation section closes the page, so a visitor who has browsed far enough has one clear next step. Names, locations and prices throughout are illustrative.',
      },
    ],
  },
  {
    slug: 'atelier-sel',
    draft: false,
    concept: true,
    title: 'Atelier Sel',
    service: 'web',
    year: '2026',
    motif: 'browser',
    image: {
      src: atelierThumb,
      small: atelierThumb,
      wide: atelierThumb,
      full: atelierThumb,
      alt: 'Atelier Sel restaurant website concept: a charcoal hero with a high-contrast serif headline over plating photography.',
    },
    gallery: showcase('#E4DBCB', [
      { image: atelier1, alt: 'Atelier Sel hero: a Bodoni Moda headline on charcoal beside plating photography, with an ember-red reservation button.' },
      { image: atelier2, alt: 'Atelier Sel signature dishes, shown as large photographs with short descriptions.' },
      { image: atelier3, alt: 'Atelier Sel philosophy section introducing the chef and cooking over fire.' },
      { image: atelier4, alt: 'Atelier Sel tasting menu preview on a paper-toned section.' },
      { image: atelier5, alt: 'Atelier Sel reservation form, location and footer.' },
    ]),
    summary:
      'A dark, candlelit website for a twelve-seat tasting-menu restaurant.',
    intro:
      'Atelier Sel is a design concept rather than a client engagement. It imagines a small fine-dining restaurant that cooks over fire, with a website that opens dark and candlelit and keeps a booking one click away from the first screen to the last.',
    scope: [
      'Responsive UI/UX design',
      'Hero, signature dishes and chef philosophy sections',
      'Tasting menu preview',
      'Reservation form and location block',
    ],
    stack: ['Figma', 'UI/UX design', 'Responsive design'],
    outcomes: [],
    sections: [
      {
        heading: 'Charcoal, then paper',
        body: "The page opens on a charcoal hero with a high-contrast Bodoni Moda headline and plating photography. It then moves through signature dishes, the chef's philosophy, a menu preview and a reservation prompt, with paper-toned sections giving it room to breathe between the dark ones.",
      },
      {
        heading: 'Booking is always one click away',
        body: 'The ember-red call to action is the same from the first screen to the last. The restaurant, menu, address and chef are fictional, and the photography is stock imagery.',
      },
    ],
  },
  {
    slug: 'fennel',
    draft: false,
    concept: true,
    title: 'Fennel',
    service: 'app',
    year: '2026',
    motif: 'phone',
    image: {
      src: fennelThumb,
      small: fennelThumb,
      wide: fennelThumb,
      full: fennelThumb,
      alt: 'Fennel food delivery app concept: a warm, photo-led home screen on a soft cream canvas.',
    },
    gallery: showcase('#ECE2CB', [
      { image: fennel1, alt: 'Fennel app home feed, restaurant page and dish detail sheet, side by side.' },
      { image: fennel2, alt: 'Fennel basket with a clear price breakdown, and live order tracking with courier details and a four-step progress bar.' },
      { image: fennel3, alt: 'All five Fennel screens in one view: home, restaurant, dish detail, basket and order tracking.' },
    ]),
    summary:
      'A warm, photo-led food delivery app, from first browse to live tracking.',
    intro:
      'Fennel is a design concept rather than a client engagement. It imagines a food delivery app that leads with the food instead of the interface, with large photography, a soft cream canvas and one chili-red action colour that keeps each screen easy to scan.',
    scope: [
      'Mobile UI/UX design',
      'Home feed, restaurant page and dish sheet',
      'Basket and live order tracking',
      'Visual style and type system',
    ],
    stack: ['Figma', 'UI/UX design', 'Mobile design'],
    outcomes: [],
    sections: [
      {
        heading: 'The whole order journey',
        body: 'The flow covers a home feed with categories and a promo banner, a restaurant page with a sticky basket bar, a dish sheet with required and optional choices, a basket with a clear price breakdown, and live tracking with courier details and a four-step progress bar.',
      },
      {
        heading: 'Food first, one red button',
        body: 'Photography does the selling, and chili red is the only action colour, so the next step is always obvious. Restaurants, prices and the courier are fictional.',
      },
    ],
  },
  {
    slug: 'alder-health',
    draft: false,
    concept: true,
    title: 'Alder Health',
    service: 'web',
    year: '2026',
    motif: 'browser',
    image: {
      src: alderThumb,
      small: alderThumb,
      wide: alderThumb,
      full: alderThumb,
      alt: 'Alder Health clinic website concept: a calm teal hero with a booking panel and a next-available badge.',
    },
    gallery: showcase('#D6E4DD', [
      { image: alder1, alt: 'Alder Health hero: a reassuring headline, a booking panel and a next-available appointment badge.' },
      { image: alder2, alt: "Alder Health specialty cards for the clinic's services." },
      { image: alder3, alt: 'Alder Health doctor cards with qualifications and the next available appointment.' },
      { image: alder4, alt: 'Alder Health frequently asked questions as an accordion.' },
      { image: alder5, alt: 'Alder Health location, contact details and footer.' },
    ]),
    summary:
      'A calm, clear website for a multi-specialty clinic, built around booking.',
    intro:
      'Alder Health is a design concept rather than a client engagement. It imagines a multi-specialty clinic in London, where patients arrive with the same questions (who will I see, when can I be seen, and what happens next) and the homepage answers them in that order.',
    scope: [
      'Responsive UI/UX design',
      'Hero with booking panel and next-available badge',
      'Specialty cards, doctor cards and FAQ',
      'Location and contact block',
    ],
    stack: ['Figma', 'UI/UX design', 'Responsive design'],
    outcomes: [],
    sections: [
      {
        heading: 'Answers, in order',
        body: 'A booking panel and a next-available badge lead the hero, followed by specialty cards, doctor cards with qualifications and the next appointment, FAQs and a practical location block.',
      },
      {
        heading: 'Reassuring, not clinical',
        body: 'A deep teal palette, Fraunces headlines and generous spacing keep the tone calm, and the copy makes no medical claims. The clinic, doctors and contact details are fictional.',
      },
    ],
  },
  {
    slug: 'lumen',
    draft: false,
    concept: true,
    title: 'Lumen',
    service: 'web',
    year: '2026',
    motif: 'dashboard',
    image: {
      src: lumenThumb,
      small: lumenThumb,
      wide: lumenThumb,
      full: lumenThumb,
      alt: 'Lumen analytics platform concept: a marketing hero with the promise "The numbers behind every decision" and a product preview.',
    },
    gallery: showcase('#E5E6E1', [
      { image: lumen1, alt: 'Lumen marketing hero: the headline "The numbers behind every decision" above a product preview.' },
      { image: lumen2, alt: 'Lumen feature grid and the three-step setup story.' },
      { image: lumen3, alt: 'Lumen pricing plans, laid out clearly side by side.' },
      { image: lumen4, alt: 'Lumen dashboard Overview: KPI cards with sparklines, a year-on-year revenue chart, revenue by plan, new versus returning users, a top-accounts table and an activity feed.' },
    ]),
    summary:
      'Analytics that puts finance, product and growth on the same page.',
    intro:
      'Lumen is a design concept rather than a client engagement. It imagines an analytics platform that brings billing, product and CRM data together in one live view, with a marketing site that makes a plain promise and a dashboard that applies the same restraint to dense data.',
    scope: [
      'Marketing website design',
      'Product preview, feature grid, setup story and pricing',
      'Dashboard Overview screen',
      'Data visualisation and type system',
    ],
    stack: ['Figma', 'UI/UX design', 'Dashboard design'],
    outcomes: [],
    sections: [
      {
        heading: 'A plain promise',
        body: 'The marketing site says "The numbers behind every decision" and backs it with a product preview, a feature grid, a three-step setup story and clear pricing.',
      },
      {
        heading: 'Dense data, kept calm',
        body: 'The dashboard Overview has four KPI cards with sparklines, a year-on-year revenue chart, revenue by plan, new versus returning users, a top-accounts table and an activity feed. Every figure agrees with the others. Lumen, its customers and all figures are fictional.',
      },
    ],
  },
];

/** The only list any page should render. Drafts are never published. */
export const published = (): Project[] => PROJECTS.filter((p) => !p.draft);

/** Published projects for one service, used on /services/[slug]. */
export const projectsFor = (service: ServiceSlug): Project[] =>
  published().filter((p) => p.service === service);


/** True while any project is a demo or concept, which is what the /projects disclosure keys off. */
export const hasSamples = (list: Project[]): boolean => list.some((p) => p.demo || p.concept);

/**
 * Which of the three shelves on /projects an entry sits on. Derived rather than
 * stored, so it cannot disagree with the demo/concept flags or with `client`.
 * Our own shipped work with no client is a product.
 */
export type ProjectKind = 'client' | 'product' | 'concept';

export const projectKind = (p: Project): ProjectKind =>
  p.demo || p.concept ? 'concept' : p.client ? 'client' : 'product';

export const KIND_LABEL: Record<ProjectKind, string> = {
  client: 'Client work',
  product: 'Our product',
  concept: 'Design concept',
};

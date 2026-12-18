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
 * IMAGES for the concepts live in src/assets/works/ as one 1500x1350 (10:9)
 * WebP each, named after the project, and are imported so astro:assets resizes
 * and re-encodes them at build. Truplexy is a live site, so its images are
 * hotlinked from truplexy.com (lib/remote-image.ts) and stay current without a
 * rebuild.
 */

import type { MotifKind, ServiceSlug } from './site';
import { TRUPLEXY_GALLERY, TRUPLEXY_IMAGES, type AnyImage, type Gallery } from '../lib/remote-image';
import chefhome from '../assets/works/chefhome-grill-restaurant.webp';
import horizonGrove from '../assets/works/horizon-grove-real-estate.webp';
import shopCo from '../assets/works/shop-co-fashion-store.webp';
import dentcare from '../assets/works/57dentcare-dental-clinic.webp';
import cravings from '../assets/works/cravings-pizza-app.webp';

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
      src: TRUPLEXY_IMAGES.inbox,
      small: TRUPLEXY_IMAGES.inbox,
      wide: TRUPLEXY_IMAGES.inbox,
      full: TRUPLEXY_IMAGES.inbox,
      alt: TRUPLEXY_IMAGES.inbox.alt,
    },
    gallery: TRUPLEXY_GALLERY,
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
    slug: 'chefhome',
    draft: false,
    concept: true,
    title: 'Chefhome',
    service: 'web',
    year: '2026',
    motif: 'browser',
    image: {
      src: chefhome,
      small: chefhome,
      wide: chefhome,
      full: chefhome,
      alt: 'Chefhome grill restaurant website concept: a full-screen hero with the word GRILLED over a skewer plate, a story section, and chicken and specialty drinks price menus.',
    },
    summary:
      'A grill restaurant website concept: a bold hero, the story behind the fire, and clear price menus with booking built in.',
    intro:
      'Chefhome is a design concept rather than a client engagement. It explores a one-page site for a grill restaurant where oversized type and close food photography lead, the menu and prices are one tap away, and a booking button repeats wherever a visitor might decide.',
    scope: [
      'Responsive UI/UX design',
      'Hero, story and menu page layouts',
      'Price menu cards and booking calls to action',
    ],
    stack: ['Figma', 'UI/UX design', 'Responsive design'],
    outcomes: [],
    sections: [
      {
        heading: 'Menu and prices up front',
        body: 'The hero carries two actions, Menu and Prices, under a large grilled-plate photograph. Below it a short story section, two highlights (ideal for companies, daily fresh products) with Book now buttons, and menu cards for chicken dishes and specialty drinks list every item with its price, so a visitor never has to hunt for the basics.',
      },
      {
        heading: 'Warm, smoky and confident',
        body: 'Deep brown gradients, cream sections and heavy condensed headings frame rounded grill photography. A small customer quote and a "3k+ customers served, since 1995" badge sit on the hero as proof, in place of more copy.',
      },
    ],
  },
  {
    slug: 'horizon-grove',
    draft: false,
    concept: true,
    title: 'Horizon Grove',
    service: 'web',
    year: '2026',
    motif: 'browser',
    image: {
      src: horizonGrove,
      small: horizonGrove,
      wide: horizonGrove,
      full: horizonGrove,
      alt: 'Horizon Grove residential real estate website concept: a full-screen hero, property categories, market insight cards, popular listings and an FAQ.',
    },
    summary:
      'A residential real estate website concept: a cinematic hero, property categories, market insights and an FAQ.',
    intro:
      'Horizon Grove is a design concept rather than a client engagement. It explores a property site for a modern residential development, where architectural photography does the selling and the interface stays light, with glass-style cards for availability and construction progress.',
    scope: [
      'Responsive UI/UX design',
      'Home page with hero, categories, insights and listings',
      'Property cards, blog cards and FAQ',
    ],
    stack: ['Figma', 'UI/UX design', 'Responsive design'],
    outcomes: [],
    sections: [
      {
        heading: 'From first look to apartments',
        body: 'A full-screen hero leads with "Welcome to Horizon Grove" and a View Apartments button, with small cards for limited availability and construction progress. Further down, categories such as luxury villas, a market performance block, insight articles, a Popular in your Area carousel and an FAQ walk the visitor from browsing to enquiring.',
      },
      {
        heading: 'Quiet, architectural',
        body: 'White space, a restrained black and white palette and large rounded photographs let the buildings carry the page. Glass panels over the hero add depth without competing with the image.',
      },
    ],
  },
  {
    slug: 'shop-co',
    draft: false,
    concept: true,
    title: 'SHOP.CO',
    service: 'web',
    year: '2026',
    motif: 'cart',
    image: {
      src: shopCo,
      small: shopCo,
      wide: shopCo,
      full: shopCo,
      alt: 'SHOP.CO fashion e-commerce website concept: a bold hero, a brand strip, new arrivals and top selling product grids, dress style categories and customer reviews.',
    },
    summary:
      'A fashion e-commerce website concept: product grids, dress style categories, reviews and a newsletter sign-up.',
    intro:
      'SHOP.CO is a design concept rather than a client engagement. It explores a clothing store front that gets to products fast: a loud headline, a strip of brands, then clean product cards with ratings, prices and discounts.',
    scope: [
      'Responsive UI/UX design for an online store',
      'Home page, product cards and category browsing',
      'Reviews, promo bar and newsletter sign-up',
    ],
    stack: ['Figma', 'UI/UX design', 'Responsive design'],
    outcomes: [],
    sections: [
      {
        heading: 'Shop in a few scrolls',
        body: 'A promo bar, search and cart sit in the header. The hero says "Find clothes that matches your style" with a Shop Now button, followed by New Arrivals and Top Selling grids that show ratings, price and any discount, a Browse by Dress Style block (casual, formal, party, gym), customer reviews and a newsletter sign-up.',
      },
      {
        heading: 'Bold type, plain surfaces',
        body: 'Heavy black headings, light grey product tiles and a black brand strip keep attention on the clothes. Orange and green garments supply the only colour.',
      },
    ],
  },
  {
    slug: '57dentcare',
    draft: false,
    concept: true,
    title: '57Dentcare',
    service: 'web',
    year: '2026',
    motif: 'browser',
    image: {
      src: dentcare,
      small: dentcare,
      wide: dentcare,
      full: dentcare,
      alt: '57Dentcare dental clinic website concept: a light blue hero with a patient card, benefit cards, dental treatment cards, a mission section and a free consultation form.',
    },
    summary:
      'A dental clinic website concept: patient-centred copy, treatment cards and a free consultation form.',
    intro:
      '57Dentcare is a design concept rather than a client engagement. It explores a calm, friendly clinic site that explains what the practice offers and makes booking an appointment the obvious next step.',
    scope: [
      'Responsive UI/UX design',
      'Hero, benefits and treatments layouts',
      'Free consultation form and booking calls to action',
    ],
    stack: ['Figma', 'UI/UX design', 'Responsive design'],
    outcomes: [],
    sections: [
      {
        heading: 'Reassurance, then a booking',
        body: 'The hero offers Book Appointment and Get Started Today beside a patient card with a rating. Four benefit cards (free consultation, expert dentist, high user rating, best equipment) lead into a patient-centred care and mission section, treatment cards for dental implants, teeth fillings, crowns and bridges and periodontal care, and a Get a Free Consultation form.',
      },
      {
        heading: 'Clean and clinical, not cold',
        body: 'Pale blue panels, white cards, teal icons and friendly photographs of the team keep the page hygienic and approachable. Rounded shapes and generous spacing keep it stress-free to read.',
      },
    ],
  },
  {
    slug: 'cravings',
    draft: false,
    concept: true,
    title: 'Cravings',
    service: 'app',
    year: '2026',
    motif: 'phone',
    image: {
      src: cravings,
      small: cravings,
      wide: cravings,
      full: cravings,
      alt: 'Cravings pizza delivery app concept: a Cravings Delivered welcome screen, a searchable menu with category filters, and a dish detail screen with a size picker and Add to Cart.',
    },
    summary:
      'A pizza delivery mobile app concept: onboarding, a searchable menu and a dish page with size selection and add to cart.',
    intro:
      'Cravings is a design concept rather than a client engagement. It sketches a dark, photo-led mobile app for ordering pizza, where the food does the talking and getting from a craving to a full cart takes a few taps.',
    scope: [
      'Mobile UI/UX design',
      'Onboarding, menu and dish detail screens',
      'Search, category filters and add-to-cart flow',
    ],
    stack: ['Figma', 'UI/UX design', 'Mobile design'],
    outcomes: [],
    sections: [
      {
        heading: 'From craving to cart',
        body: 'A welcome screen ("Cravings Delivered, straight from the oven to your door") offers Skip or Create My Plan. The home screen adds a personal greeting, search and filters, category chips (all items, beverage, dessert) and a two-column grid of dishes with price and rating. The dish page shows a large photograph, reviews, a quantity stepper, size options S to XL and an Add to Cart bar with the price.',
      },
      {
        heading: 'Dark and appetising',
        body: 'Near-black backgrounds make the cheesy, golden pizza photography glow. White pill buttons and a bottom tab bar keep actions clear and easy to reach with a thumb.',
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

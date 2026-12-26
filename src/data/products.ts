/**
 * Products — software Zenova builds and runs itself, sold by subscription.
 *
 * A product is not a service and not a portfolio entry:
 *   - SERVICES (data/site.ts) is work we do for a client and hand over.
 *   - PROJECTS (data/projects.ts) is the write-up of how something was built.
 *   - PRODUCTS is what a business can sign up for today.
 *
 * WHAT IS VERIFIED. Every field below was checked against the product's own
 * public site on 2026-10-20. Nothing here goes beyond what that site says.
 *
 * WHAT IS DELIBERATELY ABSENT
 *   - Prices, plan names and trial terms. They belong to the product's own
 *     pricing page, which changes on its own schedule; a copy here would go
 *     stale silently and contradict it.
 *   - Customer counts, ratings, resolution rates or any other metric. None are
 *     published, so none are claimed.
 *   - Any suggestion that a subscription comes with an agency engagement. It
 *     does not: it is a separate purchase, on the product's own terms.
 *
 * TO ADD A PRODUCT: add an entry with a real, public destination. Do not add a
 * placeholder for something unreleased: the home page shows one card per entry
 * and the footer one link, both straight to the product's own site.
 */

import { TRUPLEXY_COVER, type Slide } from '../lib/remote-image';

export interface Product {
  slug: string;
  name: string;
  /** Category, in the words a buyer would search with. */
  category: string;
  /** One line. */
  tagline: string;
  /** The product's own site. The whole card links here. */
  url: string;
  /**
   * The product's one picture, on the home page card. Use its
   * 1200x630 social card: the home cards show it whole in a frame of that ratio.
   * A live image from the product's own site (lib/remote-image.ts) stays
   * current without a rebuild.
   */
  cover: Slide;
}

export const PRODUCTS: Product[] = [
  {
    slug: 'truplexy',
    name: 'Truplexy',
    category: 'AI customer support platform',
    tagline: 'An AI assistant on every channel your customers use, and one inbox for your team.',
    url: 'https://truplexy.com',
    cover: TRUPLEXY_COVER,
  },
];

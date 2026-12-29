/**
 * Products — software Zenova builds and runs itself, sold by subscription.
 *
 * A product is not a service and not a portfolio entry:
 *   - SERVICES (data/site.ts) is work we do for a client and hand over.
 *   - PROJECTS (data/projects.ts) is the write-up of how something was built.
 *   - PRODUCTS is what a business can subscribe to today, by signing up on the
 *     product's site or by asking there for a demo.
 *
 * WHAT IS VERIFIED. Every field below was checked against the product's own
 * public site: Truplexy on 2026-10-20, Qrafe on 2026-12-29. Nothing here goes
 * beyond what that site says.
 *
 * WHAT IS DELIBERATELY ABSENT
 *   - Prices, plan names and trial terms. They belong to the product's own
 *     pricing page, which changes on its own schedule; a copy here would go
 *     stale silently and contradict it.
 *   - Customer counts, ratings, resolution rates or any other metric. None are
 *     published, so none are claimed.
 *   - Online payment in Qrafe. Its FAQ says that is not available yet.
 *   - Any suggestion that a subscription comes with an agency engagement. It
 *     does not: it is a separate purchase, on the product's own terms.
 *
 * TO ADD A PRODUCT: add an entry with a real, public destination. Do not add a
 * placeholder for something unreleased: the home page shows one card per entry
 * and the footer one link, both straight to the product's own site.
 */

import { QRAFE_COVER, TRUPLEXY_COVER, type Cover } from '../lib/remote-image';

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
   * The product's picture, on the home page card, in a 1200x630 frame. Its
   * social card fits whole. A full app screen (1440x900) needs a `phone` in
   * front: the card then enlarges it to be readable. A live image
   * from the product's own site (lib/remote-image.ts) stays current without a
   * rebuild.
   */
  cover: Cover;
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
  {
    slug: 'qrafe',
    name: 'Qrafe',
    category: 'QR table ordering for restaurants',
    tagline:
      'Guests scan a QR code and order from their own phones, and the kitchen and waiters see every order live.',
    url: 'https://qrafe.com',
    cover: QRAFE_COVER,
  },
];

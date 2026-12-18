/**
 * The pictures for the four services.
 *
 *   SERVICE_ART      one picture per service, used on the home Services band and
 *                    as the hero of /services/<slug>.
 *   DELIVERABLE_ART  one picture per card in "What you get" on /services/<slug>,
 *                    keyed `${service}-${variant}` to match DELIVERABLES in
 *                    data/site.ts. A missing key is a type error, not an empty card.
 *
 * All are 1600x1067 (3:2). The cards crop them with object-fit: cover, so each
 * keeps its subject inside the central ~85%.
 *
 * TODO: the deliverable cards below reuse the service pictures until the eight
 * dedicated ones exist. Drop them in src/assets/services/detail/ and change each
 * import below to point at its own file:
 *   web-1-website, web-2-editing, app-1-published, app-2-backend,
 *   ai-1-chatbot, ai-2-flows, marketing-1-strategy, marketing-2-reporting
 */
import type { ImageMetadata } from 'astro';
import type { ServiceSlug } from './site';
import webArt from '../assets/services/01-web-development.webp';
import appArt from '../assets/services/02-app-development.webp';
import aiArt from '../assets/services/03-ai-automation.webp';
import marketingArt from '../assets/services/04-digital-marketing.webp';

export const SERVICE_ART: Record<ServiceSlug, ImageMetadata> = {
  web: webArt,
  app: appArt,
  ai: aiArt,
  marketing: marketingArt,
};

export const DELIVERABLE_ART: Record<`${ServiceSlug}-${'a' | 'b'}`, ImageMetadata> = {
  'web-a': webArt,
  'web-b': webArt,
  'app-a': appArt,
  'app-b': appArt,
  'ai-a': aiArt,
  'ai-b': aiArt,
  'marketing-a': marketingArt,
  'marketing-b': marketingArt,
};

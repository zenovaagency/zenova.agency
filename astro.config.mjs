// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { loadEnv } from 'vite';
import { rename, rm, access } from 'node:fs/promises';
import { readFileSync, readdirSync } from 'node:fs';

/**
 * <lastmod> per blog post URL, from frontmatter (updatedDate, else pubDate).
 *
 * Google only trusts lastmod when it is consistently accurate, so it is set
 * only where a real edit date exists. The other pages have none — a build
 * timestamp would claim every page changed on every deploy — so they get no
 * lastmod rather than a wrong one. Read straight from the markdown because
 * the config runs before content collections are available.
 *
 * @returns {Map<string, string>}
 */
function blogLastmod() {
  const dir = new URL('./src/content/blog/', import.meta.url);
  /** @type {Map<string, string>} */
  const dates = new Map();
  for (const name of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
    const frontmatter = readFileSync(new URL(name, dir), 'utf8').split(/^---$/m)[1] ?? '';
    const field = (/** @type {string} */ key) =>
      frontmatter.match(new RegExp(`^${key}:\\s*['"]?([\\d-]+)`, 'm'))?.[1];
    const date = field('updatedDate') ?? field('pubDate');
    if (date) dates.set(`https://zenova.agency/blog/${name.replace(/\.md$/, '')}`, date);
  }
  return dates;
}

/**
 * Publishes the sitemap as a single /sitemap.xml file.
 *
 * @astrojs/sitemap always writes an index (sitemap-index.xml) pointing at
 * numbered chunks (sitemap-0.xml, ...), and has no option for one flat file.
 * The site is far below the 45,000-URL chunk limit, so there is only ever one
 * chunk: rename it to sitemap.xml and drop the index. Must be listed after
 * sitemap() — Astro runs build:done hooks in integration order.
 *
 * Fails the build if a second chunk ever appears, because renaming only the
 * first would silently drop every URL in the rest.
 *
 * @returns {import('astro').AstroIntegration}
 */
function singleSitemap() {
  return {
    name: 'single-sitemap',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const file = (/** @type {string} */ name) => new URL(name, dir);
        const exists = (/** @type {string} */ name) =>
          access(file(name)).then(() => true, () => false);

        if (await exists('sitemap-1.xml')) {
          throw new Error('Sitemap split into multiple chunks; sitemap.xml would be incomplete.');
        }
        await rename(file('sitemap-0.xml'), file('sitemap.xml'));
        await rm(file('sitemap-index.xml'), { force: true });
        logger.info('`sitemap.xml` written as a single file');
      },
    },
  };
}

/**
 * Serves api/contact.ts under `astro dev`.
 *
 * In production that file is a Vercel Function beside the static site, so Astro
 * itself never serves /api/contact and the dev server answers 404, which the
 * contact forms report as "That did not go through". This runs the same handler
 * in dev, so the forms can be tested end to end. Dev only: it is a Vite
 * `configureServer` hook, which `astro build` never calls.
 *
 * Needs RESEND_API_KEY in a local .env (gitignored; see .env.example). Without
 * it the handler answers 500, exactly as production does.
 *
 * @returns {import('vite').Plugin}
 */
function devContactApi() {
  return {
    name: 'dev-contact-api',
    apply: 'serve',
    configureServer(server) {
      const env = loadEnv(server.config.mode, server.config.root, '');
      for (const key of ['RESEND_API_KEY', 'CONTACT_TO', 'CONTACT_FROM', 'CRM_INTAKE_URL', 'CRM_INTAKE_SECRET']) {
        if (env[key] && !process.env[key]) process.env[key] = env[key];
      }
      if (!process.env.RESEND_API_KEY) {
        server.config.logger.warn(
          '[contact] RESEND_API_KEY is not set in .env, so /api/contact will answer 500 and no mail is sent.',
        );
      }

      server.middlewares.use('/api/contact', async (req, res) => {
        try {
          const chunks = [];
          for await (const chunk of req) chunks.push(chunk);
          const body = Buffer.concat(chunks);

          const headers = new Headers();
          for (const [name, value] of Object.entries(req.headers)) {
            if (typeof value === 'string') headers.set(name, value);
          }
          const request = new Request(`http://${req.headers.host ?? 'localhost'}/api/contact`, {
            method: req.method,
            headers,
            body: req.method === 'GET' || req.method === 'HEAD' ? undefined : body,
          });

          // Loaded per request, so edits to api/contact.ts apply without a restart.
          const mod = await server.ssrLoadModule('/api/contact.ts');
          const handler = mod[req.method ?? 'GET'];
          const response = handler
            ? await handler(request)
            : new Response('Method Not Allowed', { status: 405 });

          res.statusCode = response.status;
          response.headers.forEach((value, name) => res.setHeader(name, value));
          res.end(Buffer.from(await response.arrayBuffer()));
        } catch (err) {
          server.config.logger.error(`[contact] ${err instanceof Error ? err.stack : err}`);
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ ok: false, error: 'server' }));
        }
      });
    },
  };
}

const lastmods = blogLastmod();

// https://astro.build/config
export default defineConfig({
  site: 'https://zenova.agency',

  // One URL per page. Every internal link is written without the slash, so the
  // sitemap and canonicals must be too; vercel.json 308s /foo/ to /foo. With
  // both forms live and the canonical disagreeing with the links, Google was
  // left choosing between duplicates instead of indexing either.
  trailingSlash: 'never',

  integrations: [
    react(),
    // The redirects below build meta-refresh stubs, not pages. Keeping them out
    // of the sitemap stops crawlers being handed a URL whose only job is to
    // send them somewhere else.
    sitemap({
      filter: (page) => !/\/(process|products)\/?$/.test(page),
      // Google's documented format: the sitemaps.org namespace only. The site
      // has no news, image, video or hreflang entries to declare.
      namespaces: { news: false, xhtml: false, image: false, video: false },
      serialize: (item) => {
        const lastmod = lastmods.get(item.url);
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
    singleSitemap(),
  ],

  // /process was a nav route, a footer link and a sitemap entry before this
  // restructure removed it; the four phases now live only on the home page.
  // Static output has no server, so this emits an HTML stub with a zero-delay
  // meta refresh and a canonical link. Weaker than a 301, so vercel.json now
  // issues the real 301 in production; this stub only covers other hosts.
  // /products went the same way: each product's card on the home page links
  // straight to the product's own site.
  redirects: {
    '/process': '/about',
    '/products': '/#product',
  },

  vite: {
    plugins: [tailwindcss(), devContactApi()]
  }
});
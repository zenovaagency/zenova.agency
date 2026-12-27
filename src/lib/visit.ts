/**
 * How this visit began: the page it started on, the site that linked here, and
 * any campaign words (utm_…) in that link. Kept in this tab only, forgotten when
 * it closes, and sent nowhere unless the visitor sends us a brief
 * (islands/ContactBuilder.tsx). Described on /privacy.
 */
const KEY = 'zn-visit';
const WORDS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const;

export type Visit = Partial<Record<(typeof WORDS)[number] | 'referrer' | 'landing' | 'at', string>>;

export function noteVisit(): void {
  try {
    const url = new URL(window.location.href);
    const visit: Visit = {};
    for (const word of WORDS) {
      const value = url.searchParams.get(word);
      if (value) visit[word] = value.slice(0, 160);
    }
    if (document.referrer && new URL(document.referrer).host !== url.host) {
      // The site and path only: a search or an account name can sit after the "?".
      const from = new URL(document.referrer);
      visit.referrer = (from.origin + from.pathname).slice(0, 300);
    }
    // Moving between our own pages is still the same visit. A fresh link in is a new one.
    if (!Object.keys(visit).length && sessionStorage.getItem(KEY)) return;
    visit.landing = (url.origin + url.pathname).slice(0, 300);
    visit.at = new Date().toISOString();
    sessionStorage.setItem(KEY, JSON.stringify(visit));
  } catch {
    // Storage can be blocked. The form works the same without it.
  }
}

export function readVisit(): Visit {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? '{}') as Visit;
  } catch {
    return {};
  }
}

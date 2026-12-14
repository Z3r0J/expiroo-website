import type { Locale } from './i18n';

// RELEASE CHECKLIST: when adding a locale-specific route or translating a post,
// register it here (RESTRICTED_ROUTES / POST_LOCALES / POST_TRANSLATIONS) so the
// LocaleSwitcher, hreflang and the sitemap resolve it — otherwise a locale swap
// will 404 or fall back unnecessarily, and Google sees unrelated pages.

/**
 * Client-safe route availability, consumed by the LocaleSwitcher (a client
 * component that can't read the filesystem) so a locale swap never links to a
 * route that doesn't exist (QA #1).
 *
 * POST_LOCALES: blog slugs that exist in MORE THAN ONE locale. An unlisted slug
 * is treated as existing only in the locale being viewed, and the switcher sends
 * the other locales to that locale's blog index instead of a 404. Add an entry
 * when a post gets a translation (keep it in sync with getLocalesForSlug in
 * posts.ts).
 */
export const POST_LOCALES: Record<string, Locale[]> = {
  'join-expiroo-beta': ['de', 'en', 'es'],
  'producto-vencido-se-puede-consumir': ['es'],
  'muesli-nach-mhd': ['de'],
  'leche-vencida-se-puede-tomar': ['es'],
};

/**
 * POST_TRANSLATIONS: posts on the same topic that live under a DIFFERENT slug in
 * each locale (one entry per topic, locale → slug). They become each other's
 * hreflang alternates, sitemap alternates and LocaleSwitcher targets. Same-slug
 * translations stay in POST_LOCALES. A slug may appear in one group only.
 */
export const POST_TRANSLATIONS: Partial<Record<Locale, string>>[] = [
  {
    en: 'best-before-vs-use-by',
    es: 'fecha-de-caducidad-vs-consumo-preferente',
    de: 'mhd-verbrauchsdatum-unterschied',
  },
  {
    en: 'how-long-does-food-last-in-the-fridge',
    es: 'cuanto-dura-la-comida-en-el-refrigerador',
    de: 'lebensmittel-haltbarkeit-kuehlschrank',
  },
  {
    en: 'best-pantry-expiry-tracker-apps',
    es: 'mejores-apps-control-fecha-caducidad-android',
    de: 'apps-gegen-lebensmittelverschwendung',
  },
  {
    en: 'how-long-is-yogurt-good-after-expiration-date',
    es: 'se-puede-comer-yogur-caducado',
  },
  {
    en: 'how-long-are-eggs-good-after-expiration-date',
    de: 'eier-mhd-abgelaufen',
  },
];

/**
 * Locale → slug for every version of a post, the viewed one included. Uses
 * POST_TRANSLATIONS first, then same-slug POST_LOCALES; an unlisted post exists
 * only in the locale being viewed. Client-safe: it does not check the files, so
 * server code filters it against the content folder (getPostTranslations).
 */
export function postTranslations(locale: Locale, slug: string): Partial<Record<Locale, string>> {
  const group = POST_TRANSLATIONS.find((g) => g[locale] === slug);
  if (group) return group;
  const available = POST_LOCALES[slug] ?? [locale];
  return Object.fromEntries(available.map((l) => [l, slug]));
}

/** Routes that exist only in some locales; other locales fall back to home. */
export const RESTRICTED_ROUTES: Record<string, Locale[]> = {
  alternatives: ['en'],
};

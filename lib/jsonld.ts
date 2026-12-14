import { AUTHOR_NAME, PARENT_COMPANY, PARENT_COMPANY_URL, PLAY_URL, SITE_URL } from './config';
import type { Dictionary, Locale } from './i18n';
import type { PostMeta } from './posts';

/**
 * JSON-LD builders. No offers/price on MobileApplication — the site never states
 * a price (pricing rule); installUrl/downloadUrl point to the Google Play listing.
 */

// Stable node ids so the home page's blocks reference one another.
const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const APP_ID = `${SITE_URL}/#app`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const AUTHOR_ID = `${SITE_URL}/#author`;

/** The blog's author. `url` is the About page of the locale being viewed. */
function authorLd(locale: Locale) {
  return {
    '@type': 'Person',
    '@id': AUTHOR_ID,
    name: AUTHOR_NAME,
    url: `${SITE_URL}/${locale}/about`,
    jobTitle: 'Software developer',
    worksFor: { '@type': 'Organization', name: PARENT_COMPANY, url: PARENT_COMPANY_URL },
  };
}

export function articleLd(locale: Locale, post: PostMeta) {
  const url = `${SITE_URL}/${locale}/blog/${post.slug}`;
  const image = post.image.startsWith('http')
    ? post.image
    : `${SITE_URL}${post.image}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated || post.date,
    image,
    inLanguage: locale,
    mainEntityOfPage: url,
    url,
    author: authorLd(locale),
    publisher: {
      '@type': 'Organization',
      name: 'Expiroo',
      url: SITE_URL,
      logo: `${SITE_URL}/images/expiroo-logo.png`,
    },
  };
}

/** Expiroo › Blog › post title. */
export function breadcrumbLd(locale: Locale, post: PostMeta) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Expiroo', item: `${SITE_URL}/${locale}` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/${locale}/blog` },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: `${SITE_URL}/${locale}/blog/${post.slug}`,
      },
    ],
  };
}

export function mobileApplicationLd(locale: Locale, dict: Dictionary) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MobileApplication',
    '@id': APP_ID,
    name: 'Expiroo',
    operatingSystem: 'Android',
    applicationCategory: 'LifestyleApplication',
    description: dict.meta.defaultDescription,
    url: `${SITE_URL}/${locale}`,
    inLanguage: locale,
    image: `${SITE_URL}/images/og/${locale}.png`,
    installUrl: PLAY_URL,
    downloadUrl: PLAY_URL,
    sameAs: ['https://www.fusioncoreapps.com/apps/expiroo', PLAY_URL],
    publisher: {
      '@type': 'Organization',
      '@id': ORGANIZATION_ID,
      name: 'Expiroo',
      url: SITE_URL,
    },
  };
}

export function websiteLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: 'Expiroo',
    alternateName: ['Expiroo app', 'expiroo.app'],
    url: SITE_URL,
    publisher: { '@id': ORGANIZATION_ID },
  };
}

export function organizationLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: 'Expiroo',
    url: SITE_URL,
    logo: `${SITE_URL}/images/expiroo-logo.png`,
    parentOrganization: {
      '@type': 'Organization',
      name: PARENT_COMPANY,
      url: PARENT_COMPANY_URL,
    },
  };
}

/** About page: who makes Expiroo and writes the blog. */
export function aboutPageLd(locale: Locale, title: string, description: string) {
  const url = `${SITE_URL}/${locale}/about`;
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: title,
    description,
    url,
    inLanguage: locale,
    mainEntity: authorLd(locale),
    publisher: { '@id': ORGANIZATION_ID },
  };
}

export function faqPageLd(dict: Dictionary) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: dict.faq.items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}

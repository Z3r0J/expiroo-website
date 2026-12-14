import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BlogCard } from '@/components/BlogCard';
import { getDictionary, isLocale, locales } from '@/lib/i18n';
import { getPosts } from '@/lib/posts';
import { buildMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return buildMetadata({
    locale,
    path: '/blog',
    title: `${dict.blog.heading} · Expiroo`,
    description: dict.blog.description,
    availableLocales: [...locales],
  });
}

export default async function BlogIndex({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const posts = getPosts(locale);
  const titles = new Map(posts.map((post) => [post.slug, post.title]));
  // Only link posts that exist in this locale, so a renamed or removed post
  // never leaves a broken link in the intro.
  const topics = dict.blog.topics
    .map((topic) => ({ ...topic, slugs: topic.slugs.filter((slug) => titles.has(slug)) }))
    .filter((topic) => topic.slugs.length > 0);

  return (
    <>
      <section className="bg-mesh-wide pt-28 pb-14 md:pt-32 md:pb-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-label text-primary-container">{dict.blog.eyebrow}</p>
          <h1 className="text-headline mt-3 max-w-3xl text-white">{dict.blog.heading}</h1>
          <p className="text-lead mt-5 max-w-3xl text-white/80">{dict.blog.intro}</p>
        </div>
      </section>

      {topics.length > 0 && (
        <section className="bg-surface-container-low py-12 md:py-16">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className="text-title text-on-surface">{dict.blog.topicsHeading}</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {topics.map((topic) => (
                <div key={topic.heading} className="rounded-3xl bg-surface-container-lowest p-6 md:p-8">
                  <h3 className="text-title text-on-surface">{topic.heading}</h3>
                  <p className="text-body mt-2 text-on-surface-variant">{topic.body}</p>
                  <ul className="mt-4 space-y-2">
                    {topic.slugs.map((slug) => (
                      <li key={slug}>
                        <Link
                          href={`/${locale}/blog/${slug}`}
                          className="text-body font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-container-lowest"
                        >
                          {titles.get(slug)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-surface py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="text-title mb-6 text-on-surface">{dict.blog.allPosts}</h2>
          {posts.length === 0 ? (
            <div className="rounded-3xl bg-surface-container-low p-10 text-center text-on-surface-variant">
              {dict.blog.empty}
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, i) => (
                <BlogCard
                  key={post.slug}
                  locale={locale}
                  post={post}
                  minRead={dict.blog.minRead}
                  index={i}
                  lcp={i === 0}
                  headingLevel="h3"
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

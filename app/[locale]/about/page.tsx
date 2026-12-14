import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/JsonLd';
import { getDictionary, isLocale, locales } from '@/lib/i18n';
import { aboutPageLd } from '@/lib/jsonld';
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
  const a = getDictionary(locale).about;
  return buildMetadata({
    locale,
    path: '/about',
    title: a.title,
    description: a.description,
    availableLocales: [...locales],
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const a = getDictionary(locale).about;

  return (
    <>
      <JsonLd data={aboutPageLd(locale, a.title, a.description)} />

      <section className="bg-mesh-wide pt-28 pb-14 md:pt-32 md:pb-16">
        <div className="mx-auto max-w-[70ch] px-5 sm:px-8">
          <h1 className="text-headline text-white">{a.heading}</h1>
          <p className="text-lead mt-4 text-white/80">{a.lead}</p>
        </div>
      </section>

      <section className="bg-surface py-12 md:py-16">
        <div className="prose-botanical mx-auto max-w-[70ch] px-5 sm:px-8">
          {a.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
          <p>
            <Link href={`/${locale}/contact`}>{a.contactCta}</Link>
          </p>
        </div>
      </section>
    </>
  );
}

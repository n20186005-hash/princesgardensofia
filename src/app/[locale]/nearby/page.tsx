import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import NearbySection from '@/components/NearbySection';
import { nearbyAlternates, nearbyPath } from '@/config/nearby';
import { nearbyCopy } from '@/config/nearby-copy';
import type { Locale } from '@/i18n/routing';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const { title, intro } = nearbyCopy[locale];
  return {
    title,
    description: intro,
    alternates: nearbyAlternates(locale, nearbyPath),
    openGraph: { title, description: intro, url: nearbyAlternates(locale, nearbyPath).canonical },
    twitter: { card: 'summary', title, description: intro },
  };
}

export default async function NearbyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = nearbyCopy[locale];

  return (
    <>
      <Header />
      <main>
        <div className="bg-[#234830] px-6 pt-28 pb-14 text-white">
          <div className="mx-auto max-w-5xl">
            <Link href={`/${locale}`} className="underline">{copy.home}</Link>
            <h1 className="mt-4 font-display text-4xl font-semibold sm:text-5xl">{copy.title}</h1>
            <p className="mt-4 text-lg">{copy.directoryIntro}</p>
          </div>
        </div>
        <NearbySection locale={locale} directory />
      </main>
      <Footer />
    </>
  );
}

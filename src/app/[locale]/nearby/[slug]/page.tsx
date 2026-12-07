import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import type { ReactNode } from 'react';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { groups, guideMap, guidePath, nearbyAlternates, nearbyPath, nearbyPlaces, onwardStops, venueInfo, visitDetails } from '@/config/nearby';
import { guideStay } from '@/config/nearby-stays';
import { nearbyCopy } from '@/config/nearby-copy';
import { site } from '@/config/site';
import type { Locale } from '@/i18n/routing';

type Props = { params: Promise<{ locale: Locale; slug: string }> };
type Kind = keyof (typeof nearbyCopy)['en']['kinds'];

export const dynamicParams = false;

export function generateStaticParams() {
  return nearbyPlaces.map(({ slug }) => ({ slug }));
}

function findPlace(slug: string) {
  const place = nearbyPlaces.find((entry) => entry.slug === slug);
  if (!place) notFound();
  return place;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const place = findPlace(slug);
  const { name, intro } = place[locale];
  const alternates = nearbyAlternates(locale, guidePath(slug));
  const title = `${name} | ${locale === 'zh' ? '索菲亚游览指南' : locale === 'bg' ? 'Пътеводител за София' : 'Sofia Visitor Guide'}`;
  const images = place.photo ? [{ url: `/nearby/${slug}.webp`, alt: name }] : [];
  return {
    title, description: intro, alternates,
    openGraph: { title, description: intro, url: alternates.canonical, images },
    twitter: { card: 'summary_large_image', title, description: intro, images },
  };
}

function GuideSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-b py-8 leading-relaxed" style={{ borderColor: 'var(--border-color)' }}>
      <h2 className="mb-4 font-display text-2xl font-semibold sm:text-3xl">{title}</h2>
      {children}
    </section>
  );
}

export default async function GuidePage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const place = findPlace(slug);
  const { name, intro, tip, detail, look, walk, photoTip, faq, address, highlight, notice, planningFaq } = place[locale];
  const copy = nearbyCopy[locale];
  const kind = place.kind as Kind;
  const map = guideMap(place);
  const venue = venueInfo[slug];
  const source = venue?.url ?? place.source;
  const index = nearbyPlaces.indexOf(place);
  const groupIndex = groups.findIndex(({ end }) => index < end);
  const group = groups[groupIndex];
  const groupPlaces = nearbyPlaces.slice(groups[groupIndex - 1]?.end ?? 0, group.end);
  const related = groupPlaces
    .filter((entry) => entry.slug !== slug)
    .sort((first, second) => Math.abs(nearbyPlaces.indexOf(first) - index) - Math.abs(nearbyPlaces.indexOf(second) - index))
    .slice(0, 3);
  const pairedPlace = nearbyPlaces.find((entry) => entry.slug === onwardStops[slug]) ?? related[0];
  const paired = <Link className="underline" href={`/${locale}${guidePath(pairedPlace.slug)}`}>{pairedPlace[locale].name}</Link>;
  const indoors = kind === 'museum' || kind === 'zoo' || kind === 'market';
  const visit = visitDetails[slug];
  const station = visit?.station ?? group.station;
  const hours = visit?.hours?.[locale] ?? (indoors ? copy.venueHours : kind === 'church' ? copy.worshipHours : copy.publicHours);
  const fee = visit?.fee?.[locale] ?? (kind === 'market' ? copy.publicFee : indoors ? copy.venueFee : kind === 'church' ? copy.worshipFee : kind === 'exterior' ? copy.exteriorFee : copy.publicFee);
  const mapLabel = copy.mapTo.replace('{name}', name);
  const stationName = station?.[locale];
  const localName = <bdi lang="bg">{place.bg.name}</bdi>;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    name,
    description: intro,
    url: nearbyAlternates(locale, guidePath(slug)).canonical,
    inLanguage: locale,
    ...(place.photo && { image: `${site.url}/nearby/${slug}.webp` }),
    hasMap: map,
    address: { '@type': 'PostalAddress', streetAddress: address, addressLocality: 'Sofia', addressCountry: 'BG' },
  };

  return (
    <>
      <Header />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
        <section className="relative isolate flex min-h-[27rem] items-end bg-[#234830] pt-24 text-white">
          {place.photo && (
            <>
              <Image fill priority sizes="100vw" src={`/nearby/${slug}.webp`} alt={name} className="-z-20 object-cover" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 to-black/45" />
            </>
          )}
          <div className="mx-auto w-full max-w-5xl px-6 pb-12">
            <nav className="mb-4 flex flex-wrap gap-x-4 gap-y-2 text-sm underline">
              <Link href={`/${locale}`}>{copy.home}</Link>
              <Link href={`/${locale}${nearbyPath}`}>{copy.all}</Link>
            </nav>
            <h1 className="font-display text-4xl font-semibold sm:text-6xl">{name}</h1>
            <p className="mt-4 max-w-2xl text-lg">{highlight}</p>
            <p className="mt-4 text-sm">{hours}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a className="rounded-full bg-white/20 px-4 py-2" href={map}>{mapLabel}</a>
              <a className="rounded-full bg-white/20 px-4 py-2" href="#reviews">☆ {copy.rating}</a>
            </div>
          </div>
        </section>
        <div className="mx-auto max-w-5xl px-6 pb-12">
          <GuideSection title={copy.explore.replace('{name}', name)}>
            <p>{intro}</p>
          </GuideSection>
          <GuideSection title={copy.visitTip}>
            <p>{tip}</p>
          </GuideSection>
          <GuideSection title={copy.highlights}>
            <p>{highlight}</p>
          </GuideSection>
          <GuideSection title={copy.aboutPlace.replace('{name}', name)}>
            <div className="rounded-xl border p-5 sm:p-6" style={{ background: 'var(--bg-tertiary)', borderColor: 'var(--border-color)' }}>
              <h3 className="mb-2 font-display text-lg font-semibold">{copy.management}</h3>
              {venue?.operator ? (
                <p className="mb-3">{venue.operator[locale]} · <a className="underline" href={source}>{copy.source}</a></p>
              ) : (
                <p className="mb-3">{copy.venueInfo} <a className="underline" href={source}>{copy.source}</a></p>
              )}
              <p>{detail}</p>
            </div>
          </GuideSection>
          <GuideSection title={copy.basics}>
            <table className="w-full table-fixed text-left">
              <tbody>
                {[
                  [copy.localName, localName],
                  [copy.area, `${copy.city} · ${group.title[locale]}`],
                  [copy.address, address],
                  [copy.type, copy.kinds[kind]],
                  [copy.stay, copy.times[kind]],
                  [copy.tickets, fee],
                  [copy.hours, hours],
                  [copy.rating, <a className="underline" href={map}>{copy.reviewLink}</a>],
                ].map(([label, value], row) => (
                  <tr key={row} className="border-b align-top" style={{ borderColor: 'var(--border-color)' }}>
                    <th scope="row" className="w-2/5 py-2 pr-3 font-semibold sm:w-1/3">{label}</th>
                    <td className="py-2">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </GuideSection>
          <GuideSection title={copy.hours}><p>{hours}</p><a className="underline" href={visit?.hoursUrl ?? source}>{copy.source}</a></GuideSection>
          <GuideSection title={copy.tickets}><p>{fee}</p>{visit?.ticketsUrl && <a className="underline" href={visit.ticketsUrl}>{copy.source}</a>}</GuideSection>
          <GuideSection title={copy.transport}>
            <p>{walk[0]}</p>
            {stationName && <p className="mt-2">{copy.metro} · {stationName}</p>}
            <p className="mt-2"><bdi>{address}</bdi> · <a href={map} className="underline">{mapLabel}</a></p>
            <a className="underline" href="https://www.metropolitan.bg/en/scheme/metro-map">{copy.transit}</a>
          </GuideSection>
          <GuideSection title={copy.historyAndLook}>
            <p>{look}</p>
            {source !== place.source && <a className="mt-2 inline-block underline" href={place.source}>{copy.historySource}</a>}
          </GuideSection>
          <GuideSection title={copy.route}>
            <ol className="list-decimal space-y-2 pl-5">
              {walk.map((step) => <li key={step}>{step}</li>)}
            </ol>
            <p className="mt-4">{copy.next} {paired}.</p>
          </GuideSection>
          <GuideSection title={copy.notice}>
            <p>{notice}</p>
          </GuideSection>
          <GuideSection title={copy.photography}>
            <p>{photoTip}</p>
            {place.photo && <a className="mt-2 inline-block underline" href={place.photo}>{copy.photo}</a>}
          </GuideSection>
          <GuideSection title={copy.lodging}>
            <p>{guideStay(slug, groupIndex, locale)}</p>
          </GuideSection>
          <div id="reviews" className="scroll-mt-20">
            <GuideSection title={copy.reviews}>
              <a href={map} className="underline">{copy.reviewLink}</a>
            </GuideSection>
          </div>
          <GuideSection title={copy.mapSection}>
            <p>{address} · {copy.city}</p>
            <ul className="mt-3 space-y-2">
              <li><a href={map} className="underline">{mapLabel}</a></li>
              <li><a href="https://www.sofiatraffic.bg/en/public-transport" className="underline">{copy.transitPlanner}</a></li>
            </ul>
          </GuideSection>
          <GuideSection title={copy.faq}>
            <dl className="space-y-4">
              {[[faq.question, faq.answer], [planningFaq.question, planningFaq.answer], [copy.arrive, walk[0]], [copy.cost, fee], [copy.timing, hours], [copy.photoQuestion, photoTip], [copy.combine, paired]].map(([question, answer], questionIndex) => (
                <div key={questionIndex}><dt className="font-semibold">{question}</dt><dd>{answer}</dd></div>
              ))}
            </dl>
          </GuideSection>
          <GuideSection title={copy.related}>
            <ul className="space-y-2">
              {related.map((entry) => (
                <li key={entry.slug}><Link className="underline" href={`/${locale}${guidePath(entry.slug)}`}>{entry[locale].name}</Link></li>
              ))}
            </ul>
          </GuideSection>
        </div>
      </main>
      <Footer />
    </>
  );
}

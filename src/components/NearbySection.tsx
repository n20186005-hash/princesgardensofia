import Link from 'next/link';
import { groups, guidePath, nearbyPath, nearbyPlaces } from '@/config/nearby';
import { nearbyCopy } from '@/config/nearby-copy';
import type { Locale } from '@/i18n/routing';

export default function NearbySection({ locale, directory = false }: { locale: Locale; directory?: boolean }) {
  const copy = nearbyCopy[locale];

  return (
    <section id="nearby" className="section-padding" style={{ background: 'var(--bg-primary)' }}>
      <div className="mx-auto max-w-5xl">
        {!directory && (
          <>
            <h2 className="mb-4 font-display text-3xl font-semibold sm:text-4xl">{copy.title}</h2>
            <p className="mb-4 text-lg" style={{ color: 'var(--text-secondary)' }}>{copy.intro}</p>
            <Link className="underline" href={`/${locale}${nearbyPath}`}>{copy.all}</Link>
          </>
        )}
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {groups.map((group, index) => (
            <section key={group.end} className="rounded-xl border p-6" style={{ background: 'var(--bg-tertiary)', borderColor: 'var(--border-color)' }}>
              <h3 className="mb-3 font-display text-xl font-semibold">{group.title[locale]}</h3>
              <ul className="space-y-3">
                {nearbyPlaces.slice(groups[index - 1]?.end ?? 0, group.end).map((place) => (
                  <li key={place.slug}>
                    <Link className="underline underline-offset-4" href={`/${locale}${guidePath(place.slug)}`}>
                      {place[locale].name}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}

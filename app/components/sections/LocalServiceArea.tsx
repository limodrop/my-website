import Link from 'next/link';
import { Icons } from '@/app/components/Icons';

type LocalServiceAreaProps = { locale?: string; variant?: 'homepage' | 'default' };

const localizedContent: Record<string, { eyebrow: string; title: string; description: string; reachTitle: string; reachDescription: string }> = {
  en: { eyebrow: 'OUR SERVICE AREAS', title: 'Serving Portland & Surrounding Cities', description: 'Professional chauffeur service throughout the Portland metropolitan area and beyond.', reachTitle: 'Local Expertise. Worldwide Reach.', reachDescription: 'Portland · Nationwide · Worldwide' },
  es: { eyebrow: 'NUESTRAS ÁREAS DE SERVICIO', title: 'Servimos a Portland y ciudades cercanas', description: 'Servicio profesional de chófer en el área metropolitana de Portland y más allá.', reachTitle: 'Experiencia local. Alcance mundial.', reachDescription: 'Portland · Nacional · Mundial' },
  fr: { eyebrow: 'NOS ZONES DE SERVICE', title: 'Portland et les villes environnantes', description: 'Service de chauffeur professionnel dans la région métropolitaine de Portland et au-delà.', reachTitle: 'Expertise locale. Portée mondiale.', reachDescription: 'Portland · National · International' },
  zh: { eyebrow: '我们的服务区域', title: '服务波特兰及周边城市', description: '为波特兰都会区及更广泛地区提供专业礼宾车服务。', reachTitle: '本地专长，全球服务。', reachDescription: '波特兰 · 全美 · 全球' },
  ar: { eyebrow: 'مناطق خدمتنا', title: 'نخدم بورتلاند والمدن المحيطة', description: 'خدمة سائق محترف في منطقة بورتلاند الكبرى وما حولها.', reachTitle: 'خبرة محلية. انتشار عالمي.', reachDescription: 'بورتلاند · على مستوى البلاد · حول العالم' },
};

const serviceAreas = [
  { name: 'Portland', slug: 'portland' },
  { name: 'Beaverton', slug: 'beaverton' },
  { name: 'Lake Oswego', slug: 'lake-oswego' },
  { name: 'Tigard', slug: 'tigard' },
  { name: 'Hillsboro', slug: 'hillsboro' },
  { name: 'Vancouver, WA', slug: 'vancouver-wa' },
];

export function LocalServiceArea({ locale = 'en', variant = 'default' }: LocalServiceAreaProps) {
  if (variant !== 'homepage') {
    return (
      <div className="bg-surface border-y border-border">
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="mb-3 text-xl font-bold sm:text-2xl">Serving Portland &amp; Surrounding Cities</h2>
            <p className="mb-6 text-text-secondary">Professional chauffeur service throughout the Portland metropolitan area and beyond.</p>
            <div className="flex flex-wrap justify-center gap-3">
              {serviceAreas.map((area) => <Link key={area.slug} href={`/en/cities/${area.slug}`} className="rounded-lg border border-border px-4 py-2 text-sm transition-colors hover:border-primary hover:text-primary">{area.name}</Link>)}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const content = localizedContent[locale] ?? localizedContent.en;
  return (
    <section className="border-y border-[#E7DED0] bg-[#F7F6F2]" dir={locale === 'ar' ? 'rtl' : undefined}>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mb-2 flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#20558A]">
            <span className="h-px w-8 bg-[#D2BB91]" aria-hidden="true" />
            <Icons.location className="h-4 w-4 text-[#D2BB91]" aria-hidden="true" />
            <span>{content.eyebrow}</span>
            <span className="h-px w-8 bg-[#D2BB91]" aria-hidden="true" />
          </div>
          <h2 className="text-2xl font-bold text-[#101F30] sm:text-3xl">{content.title}</h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-[#25282B] sm:text-base">{content.description}</p>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {serviceAreas.map((area) => (
            <Link key={area.slug} href={`/${locale}/cities/${area.slug}`} className="group flex min-h-[86px] items-center justify-between gap-2 rounded-xl border border-[#E7DED0] bg-white px-3 py-3 text-[#101F30] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#D2BB91] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#20558A] focus:ring-offset-2 focus:ring-offset-[#F7F6F2]">
              <span className="flex min-w-0 items-center gap-2 text-sm font-semibold"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#101F30]"><Icons.location className="h-4 w-4 text-[#D2BB91]" aria-hidden="true" /></span><span>{area.name}</span></span>
              <Icons.arrow className="h-4 w-4 shrink-0 text-[#D2BB91] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-lg bg-[#101F30] px-4 py-3 text-center text-white">
          <Icons.globe className="h-4 w-4 text-[#D2BB91]" aria-hidden="true" />
          <span className="font-semibold">{content.reachTitle}</span>
          <span className="hidden text-[#D2BB91] sm:inline" aria-hidden="true">|</span>
          <span className="text-sm text-white/80">{content.reachDescription}</span>
        </div>
      </div>
    </section>
  );
}

import { SmartImage } from "@/app/components/SmartImage";
import { Icons } from "@/app/components/Icons";

interface FleetPreviewProps {
  locale: string;
  labels: any;
}

export function FleetPreview({ locale, labels }: FleetPreviewProps) {
  const vehicles = [
    { name: "Luxury Sedan", image: "/images/fleet/sedan.jpg", passengers: "2 passengers", luggage: "2 large bags", slug: "luxury-sedan" },
    { name: "Black SUV", image: "/images/fleet/suv.jpg", passengers: "6 passengers", luggage: "6 large bags", slug: "black-suv" },
    { name: "Executive Van", image: "/images/fleet/van.jpg", passengers: "14 passengers", luggage: "10 large bags", slug: "executive-van" },
    { name: "Mini Coach", image: "/images/fleet/mini-coach.jpg", passengers: "20–30 passengers", luggage: "20+ large bags", slug: "mini-coach" },
  ];

  return (
    <section dir={locale === "ar" ? "rtl" : "ltr"} className="border-y border-[var(--border)] bg-[#F7F6F2] py-10 sm:py-14">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-7 text-center sm:mb-9">
          <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#101F30]">
            <Icons.fleet className="h-5 w-5 text-[#D2BB91]" aria-hidden="true" />
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-[#101F30] sm:text-3xl lg:text-4xl">{labels.heading}</h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-[var(--textMuted)] sm:text-base lg:text-lg">{labels.subtitle}</p>
          <div className="mt-4 flex items-center justify-center gap-3" aria-hidden="true">
            <span className="h-px w-12 bg-[#D2BB91]" /><span className="h-1.5 w-1.5 rounded-full bg-[#D2BB91]" /><span className="h-px w-12 bg-[#D2BB91]" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {vehicles.map((vehicle, index) => (
            <a key={vehicle.slug} href={`/${locale}/fleet/${vehicle.slug}`} className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-[#E7DED0] bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D2BB91] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#20558A] focus:ring-offset-2">
              {index === 1 && <div className="absolute end-3 top-3 z-10 rounded-full bg-[#101F30] px-3 py-1 text-xs font-semibold text-[#D2BB91]">{labels.mostPopular}</div>}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FCFBF8]">
                <SmartImage src={vehicle.image} alt={vehicle.name} className="absolute inset-0 h-full w-full object-contain object-center transition-transform duration-300 group-hover:scale-[1.02]" />
              </div>
              <div className="h-px w-full bg-[#D2BB91]" aria-hidden="true" />
              <div className="flex flex-1 flex-col gap-4 p-5">
                <h3 className="text-lg font-semibold text-[#101F30] sm:text-xl">{vehicle.name}</h3>
                <div className="flex flex-col gap-2 text-sm text-[var(--textMuted)]">
                  <div className="flex items-center gap-2"><Icons.user className="h-4 w-4 text-[#D2BB91]" aria-hidden="true" /><span>{vehicle.passengers}</span></div>
                  <div className="flex items-center gap-2"><Icons.briefcase className="h-4 w-4 text-[#D2BB91]" aria-hidden="true" /><span>{vehicle.luggage}</span></div>
                </div>
                <div className="mt-auto flex items-center gap-1 text-sm font-semibold text-[#20558A] transition-colors group-hover:text-[#101F30]">
                  <span>{labels.viewDetails}</span><Icons.arrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" aria-hidden="true" />
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-7 text-center">
          <a href={`/${locale}/fleet`} className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#101F30] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#20558A] focus:outline-none focus:ring-2 focus:ring-[#20558A] focus:ring-offset-2">
            <span>{labels.exploreAll}</span><Icons.arrow className="ms-2 h-4 w-4 text-[#D2BB91] rtl:rotate-180" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

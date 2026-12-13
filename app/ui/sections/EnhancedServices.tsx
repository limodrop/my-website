import { Icons } from "@/app/components/Icons";
import Image from "next/image";

interface ServiceLabel {
  title: string;
  description: string;
}

interface EnhancedServicesLabels {
  heading: string;
  subtitle: string;
  learnMore: string;
  exploreAll: string;
  services: ServiceLabel[];
}

interface EnhancedServicesProps {
  locale: string;
  labels: EnhancedServicesLabels;
}

export function EnhancedServices({ locale, labels }: EnhancedServicesProps) {
  const services = [
    {
      icon: Icons.airport,
      image: "/images/services/airport-transportation.webp",
      link: `/${locale}/services/airport-transportation`
    },
    {
      icon: Icons.airport,
      image: "/images/services/private-aviation.webp",
      link: `/${locale}/services/private-aviation-transportation`
    },
    {
      icon: Icons.briefcase,
      image: "/images/services/corporate-travel.webp",
      link: `/${locale}/services/corporate-travel`
    },
    {
      icon: Icons.clock,
      image: "/images/services/hourly-chauffeur.webp",
      link: `/${locale}/services/hourly-chauffeur`
    },
    {
      icon: Icons.wine,
      image: "/images/services/wine-tours.webp",
      link: `/${locale}/services/wine-tours`
    },
    {
      icon: Icons.user,
      image: "/images/services/vip-arrival.webp",
      link: `/${locale}/services/vip-arrival`
    },
    {
      icon: Icons.star,
      image: "/images/services/special-events.webp",
      link: `/${locale}/services/special-events`
    }
  ];

  return (
    <section className="bg-[#F7F6F2] px-4 py-14 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="services-heading">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center sm:mb-14">
          <div className="mb-4 flex items-center justify-center gap-4 text-[#D2BB91]" aria-hidden="true">
            <span className="h-px w-12 bg-[#D2BB91] sm:w-20" />
            <Icons.car className="h-5 w-5" />
            <span className="h-px w-12 bg-[#D2BB91] sm:w-20" />
          </div>
          <h2 id="services-heading" className="font-serif text-3xl font-semibold tracking-tight text-[#101F30] sm:text-4xl lg:text-5xl">
            {labels.heading}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-[#25282B]/75 sm:text-lg">
            {labels.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            const copy = labels.services[index];
            return (
              <article
                key={service.link}
                className={`group relative flex min-h-[210px] overflow-hidden rounded-2xl border border-[#D8D8D2] bg-white shadow-[0_8px_24px_rgba(16,31,48,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(16,31,48,0.14)] ${index === services.length - 1 ? "lg:col-start-2" : ""}`}
              >
                <div className="relative w-[38%] shrink-0 overflow-hidden bg-[#101F30] sm:w-[40%]">
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    sizes="(max-width: 639px) 38vw, (max-width: 1023px) 30vw, 16vw"
                    className="object-cover grayscale-[12%] transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#101F30]/15" />
                  <div className="absolute -right-8 top-0 h-full w-14 skew-x-[-14deg] bg-white sm:-right-10 sm:w-16" aria-hidden="true" />
                </div>

                <div className="flex min-w-0 flex-1 flex-col justify-between p-5 pl-4 sm:p-6 sm:pl-5">
                  <div>
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#F7F6F2] text-[#20558A]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-semibold leading-snug text-[#101F30] sm:text-xl">
                      {copy.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#25282B]/70">
                      {copy.description}
                    </p>
                  </div>
                  <a
                    href={service.link}
                    className="mt-4 inline-flex min-h-[44px] items-center gap-2 self-start text-sm font-semibold text-[#20558A] transition-all hover:gap-3 focus:outline-none focus:ring-2 focus:ring-[#D2BB91] focus:ring-offset-2"
                  >
                    {labels.learnMore}
                    <Icons.arrow className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex items-center justify-center gap-4 text-[#D2BB91] sm:mt-12" aria-hidden="true">
          <span className="h-px w-12 bg-[#D2BB91] sm:w-24" />
          <a
            href={`/${locale}/services`}
            aria-label={labels.exploreAll}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#101F30] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#20558A] focus:outline-none focus:ring-2 focus:ring-[#D2BB91] focus:ring-offset-2 focus:ring-offset-[#F7F6F2]"
          >
            {labels.exploreAll}
            <Icons.arrow className="h-4 w-4" aria-hidden="true" />
          </a>
          <span className="h-px w-12 bg-[#D2BB91] sm:w-24" />
        </div>
      </div>
    </section>
  );
}

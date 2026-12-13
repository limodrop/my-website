import { Icons, IconType } from "@/app/components/Icons";

const defaultLabels = {
  heading: "Why Choose Oregon Town Car",
  subtitle: "Exceptional service. Uncompromising standards.",
  benefits: {
    licensed: { title: "Licensed & Insured", description: "All chauffeurs are fully licensed, commercially insured, and thoroughly background-checked" },
    pricing: { title: "Fixed Pricing", description: "Transparent quotes with no surge pricing or hidden fees" },
    flightTracking: { title: "Flight Tracking", description: "Real-time monitoring with automatic pickup adjustments for delays" },
    fleet: { title: "Premium Fleet", description: "Late-model luxury sedans and SUVs, immaculately maintained" },
    network: { title: "Worldwide Network", description: "Seamless service in 64+ cities across 13 countries" },
    support: { title: "24/7 Support", description: "Round-the-clock customer service for reservations and assistance" },
  },
};

export function WhyChooseUs({ labels = defaultLabels }: { labels?: typeof defaultLabels }) {
  const benefits: { icon: IconType; title: string; description: string }[] = [
    { icon: Icons.shield, title: labels.benefits.licensed.title, description: labels.benefits.licensed.description },
    { icon: Icons.dollarSign, title: labels.benefits.pricing.title, description: labels.benefits.pricing.description },
    { icon: Icons.clock, title: labels.benefits.flightTracking.title, description: labels.benefits.flightTracking.description },
    { icon: Icons.star, title: labels.benefits.fleet.title, description: labels.benefits.fleet.description },
    { icon: Icons.globe, title: labels.benefits.network.title, description: labels.benefits.network.description },
    { icon: Icons.contact, title: labels.benefits.support.title, description: labels.benefits.support.description },
  ];

  return (
    <section className="bg-[#F7F6F2] border-y border-[var(--border)]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-7 sm:mb-9">
            <div className="w-10 h-10 mx-auto mb-3 rounded-full bg-[var(--primary)] flex items-center justify-center">
              <Icons.shield className="w-5 h-5 text-[#D2BB91]" aria-hidden="true" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#101F30]">{labels.heading}</h2>
            <p className="mt-2 text-sm sm:text-base text-[var(--textMuted)]">{labels.subtitle}</p>
            <div className="mt-4 flex items-center justify-center gap-3" aria-hidden="true">
              <span className="h-px w-12 bg-[#D2BB91]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#D2BB91]" />
              <span className="h-px w-12 bg-[#D2BB91]" />
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
            {benefits.map(({ icon: Icon, title, description }) => (
              <article key={title} className="flex h-full flex-col rounded-xl border border-[var(--border)] bg-white p-4 sm:p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#D2BB91] hover:shadow-md">
                <div className="w-10 h-10 sm:w-11 sm:h-11 mb-3 sm:mb-4 rounded-full bg-[#101F30] flex items-center justify-center">
                  <Icon className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-[#D2BB91]" aria-hidden="true" />
                </div>
                <h3 className="text-sm sm:text-base font-semibold text-[#101F30]">{title}</h3>
                <div className="mt-2 mb-2.5 h-px w-8 bg-[#D2BB91]" aria-hidden="true" />
                <p className="text-xs sm:text-sm leading-relaxed text-[var(--textMuted)]">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

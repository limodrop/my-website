import { Icons } from "@/app/components/Icons";

const testimonials = [
  { quote: "Professional, punctual, and pristine vehicles. Best chauffeur service in Portland.", name: "Sarah M.", category: "Corporate Client", initials: "SM" },
  { quote: "Never late to PDX. Fixed pricing means no surprises. Highly recommend!", name: "Michael T.", category: "Frequent Traveler", initials: "MT" },
];

function RatingStars() {
  return (
    <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
      {[1, 2, 3, 4, 5].map((star) => <Icons.star key={star} className="h-4 w-4 fill-[#D2BB91] text-[#D2BB91]" aria-hidden="true" />)}
    </div>
  );
}

export function SocialProof({ labels }: { labels: any }) {
  return (
    <section className="bg-[#F7F6F2] border-y border-[var(--border)]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-7 sm:mb-9">
            <div className="w-10 h-10 mx-auto mb-3 rounded-full bg-[#101F30] flex items-center justify-center">
              <Icons.award className="w-5 h-5 text-[#D2BB91]" aria-hidden="true" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#101F30]">{labels.heading}</h2>
            <p className="mt-2 text-sm sm:text-base text-[var(--textMuted)]">{labels.subtitle}</p>
            <div className="mt-4 flex items-center justify-center gap-3" aria-hidden="true">
              <span className="h-px w-12 bg-[#D2BB91]" /><span className="h-1.5 w-1.5 rounded-full bg-[#D2BB91]" /><span className="h-px w-12 bg-[#D2BB91]" />
            </div>
          </div>

          <div className="space-y-5">
            <div className="mx-auto flex max-w-xl items-center justify-center gap-5 rounded-xl border border-[var(--border)] bg-white p-5 sm:p-6 shadow-sm">
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-[#101F30]">10,000+</div>
                <p className="mt-1 text-xs sm:text-sm text-[var(--textMuted)]">{labels.rides}</p>
              </div>
              <div className="h-12 w-px bg-[#D2BB91] lg:h-px lg:w-16" aria-hidden="true" />
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-[#101F30]">4.9/5</div>
                <div className="mt-1 flex justify-center" aria-label="4.9 out of 5 stars"><RatingStars /></div>
                <p className="mt-1 text-xs sm:text-sm text-[var(--textMuted)]">{labels.rating}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 items-stretch">
              {testimonials.map((testimonial) => (
              <article key={testimonial.name} className="flex h-full flex-col rounded-xl border border-[var(--border)] bg-white p-5 sm:p-6 shadow-sm">
                <div className="mb-3 flex items-start justify-between">
                  <span className="text-4xl leading-none font-serif text-[#D2BB91]" aria-hidden="true">“</span>
                  <RatingStars />
                </div>
                <p className="flex-1 text-sm leading-relaxed text-[#101F30] italic">“{testimonial.quote}”</p>
                <div className="mt-5 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#101F30] text-xs font-semibold text-[#D2BB91]" aria-hidden="true">{testimonial.initials}</div>
                  <div>
                    <p className="text-sm font-semibold text-[#101F30]">{testimonial.name}</p>
                    <p className="text-xs text-[var(--textMuted)]">{labels.categories[testimonial.category] || testimonial.category}</p>
                  </div>
                </div>
              </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

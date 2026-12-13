import { Icons } from "@/app/components/Icons";
import { LIMODROP_URLS } from "@/lib/config/limodrop";

export function ClarityBlock({ labels }: { labels: any }) {
  return (
    <section className="py-10 sm:py-14 bg-[var(--background)]">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-7 sm:mb-9">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text)]">{labels.heading}</h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--textMuted)] max-w-2xl mx-auto">{labels.subtitle}</p>
          <div className="mt-4 flex items-center justify-center gap-3" aria-hidden="true">
            <span className="h-px w-12 bg-[var(--accent)]" /><span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" /><span className="h-px w-12 bg-[var(--accent)]" />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          <div className="flex flex-col bg-white border border-[var(--border)] rounded-xl p-6 sm:p-7 shadow-sm hover:border-[var(--accent)] hover:shadow-md transition-all">
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[var(--background)] border border-[var(--accent)] flex items-center justify-center"><Icons.car className="w-6 h-6 text-[var(--primary)]" aria-hidden="true" /></div>
            <h3 className="text-lg sm:text-xl font-semibold text-[var(--text)] text-center mb-4">{labels.cards.tailored.title}</h3>
            <ul className="space-y-2 text-sm text-[var(--textMuted)] text-start">
              {labels.cards.tailored.items.map((item: string) => <li key={item} className="flex items-start gap-2"><span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" /><span>{item}</span></li>)}
            </ul>
          </div>
          <div className="flex flex-col bg-white border border-[var(--border)] rounded-xl p-6 sm:p-7 shadow-sm hover:border-[var(--accent)] hover:shadow-md transition-all">
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[var(--background)] border border-[var(--accent)] flex items-center justify-center"><Icons.shield className="w-6 h-6 text-[var(--primary)]" aria-hidden="true" /></div>
            <h3 className="text-lg sm:text-xl font-semibold text-[var(--text)] text-center mb-4">{labels.cards.standard.title}</h3>
            <ul className="space-y-2 text-sm text-[var(--textMuted)] text-start">
              {labels.cards.standard.items.map((item: string) => <li key={item} className="flex items-start gap-2"><span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" /><span>{item}</span></li>)}
            </ul>
          </div>
          <div className="flex flex-col bg-[var(--text)] rounded-xl p-6 sm:p-7 text-white shadow-sm hover:shadow-md transition-all">
            <div className="w-12 h-12 mx-auto mb-4 rounded-full border border-[var(--accent)] flex items-center justify-center"><Icons.checkCircle className="w-6 h-6 text-[var(--accent)]" aria-hidden="true" /></div>
            <h3 className="text-lg sm:text-xl font-semibold text-white text-center mb-4">{labels.cards.booking.title}</h3>
            <ol className="space-y-2 text-sm text-white/85">
              {labels.cards.booking.steps.map((step: string, index: number) => <li key={step} className="flex items-center gap-3"><span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-xs font-semibold text-[var(--text)]">{index + 1}</span><span>{step}</span></li>)}
            </ol>
            <a href={LIMODROP_URLS.BOOKING_URL} className="mt-auto pt-5"><span className="inline-flex w-full items-center justify-center rounded-md bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--text)] transition-colors hover:bg-[#e1cea9] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 focus:ring-offset-[var(--text)]">{labels.cards.booking.cta}<Icons.arrow className="ms-2 h-4 w-4" aria-hidden="true" /></span></a>
          </div>
        </div>
      </div>
    </section>
  );
}

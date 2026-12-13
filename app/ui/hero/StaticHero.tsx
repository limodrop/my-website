"use client";

import { useState } from "react";
import { SmartImage } from "@/app/components/SmartImage";
import { Icons } from "@/app/components/Icons";
import { QuoteModal } from "@/app/components/QuoteModal";
import { LIMODROP_URLS } from "@/lib/config/limodrop";
import { Locale } from "@/lib/i18n/types";

const widgetClickLabels: Record<Locale, string> = {
  en: "Click to open secure booking",
  es: "Haz clic para abrir la reserva segura",
  fr: "Cliquez pour ouvrir la réservation sécurisée",
  zh: "点击打开安全预订页面",
  ar: "انقر لفتح صفحة الحجز الآمنة",
};

export function StaticHero({ locale }: { locale: Locale }) {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const widgetClickLabel = widgetClickLabels[locale];

  return (
    <>
      <section className="mb-6 w-full sm:mb-10">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-xl border border-[#E7DED0] bg-white shadow-sm sm:rounded-2xl">
          <div className="bg-[#F7F6F2] px-5 pb-4 pt-6 text-center sm:px-8 sm:pb-5 sm:pt-7">
            <div className="mb-2 flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#20558A]">
              <span className="h-px w-8 bg-[#D2BB91]" aria-hidden="true" />
              <span>Private chauffeur service</span>
              <span className="h-px w-8 bg-[#D2BB91]" aria-hidden="true" />
            </div>
            <h1 className="text-3xl font-bold leading-tight text-[var(--text)] sm:text-4xl">
              Luxury Chauffeur Service in Portland, Oregon
            </h1>
            <p className="mx-auto mt-2 max-w-3xl text-base leading-relaxed text-[var(--textMuted)] sm:text-lg">
              Premium airport transfers, corporate travel, and private chauffeur service
            </p>
          </div>

          <div className="grid items-start gap-3 bg-[#F7F6F2] px-4 pb-4 sm:px-6 sm:pb-6 lg:grid-cols-2 lg:gap-4 lg:px-8">
            <div>
              <a
                href={LIMODROP_URLS.BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={widgetClickLabel}
                className="group relative block aspect-[4/3] overflow-hidden rounded-lg bg-white shadow-sm transition-shadow hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#20558A] focus:ring-offset-2"
              >
                <SmartImage
                  src="/images/hero/limodrop-booking-widget.webp"
                  alt="Empty Oregon Town Car LimoDrop booking form"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="absolute inset-0 h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.01] sm:p-3"
                  placeholder="empty"
                />
              </a>
              <p className="mt-2 text-center text-xs font-semibold text-[#20558A]">{widgetClickLabel}</p>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#F7F6F2]">
              <SmartImage
                src="/images/hero/chauffeur-service.jpg"
                alt="Luxury chauffeur vehicle in Portland, Oregon"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="absolute inset-0 h-full w-full object-cover lg:object-[center_20%]"
                placeholder="empty"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/20" />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-[#E7DED0] bg-white px-4 py-3 text-xs text-[var(--textMuted)] sm:gap-x-6 sm:px-6 sm:text-sm">
            <button onClick={() => setQuoteModalOpen(true)} className="inline-flex items-center gap-1.5 font-semibold text-[#20558A] transition-colors hover:text-[#101F30] focus:outline-none focus:ring-2 focus:ring-[#20558A] focus:ring-offset-2">
              <span>Get a Quote</span><Icons.arrow className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="hidden h-4 w-px bg-[#D2BB91] sm:block" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5"><Icons.checkCircle className="h-4 w-4 text-[var(--primary)]" /><span>Instant confirmation</span></span>
            <span className="inline-flex items-center gap-1.5"><Icons.checkCircle className="h-4 w-4 text-[var(--primary)]" /><span>Fixed pricing</span></span>
            <span className="inline-flex items-center gap-1.5"><Icons.checkCircle className="h-4 w-4 text-[var(--primary)]" /><span>Flight tracking</span></span>
            <span className="hidden h-4 w-px bg-[#D2BB91] lg:block" aria-hidden="true" />
            <span>Serving Portland, Oregon • PDX • Willamette Valley • Worldwide</span>
          </div>
        </div>
      </section>

      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
      />
    </>
  );
}

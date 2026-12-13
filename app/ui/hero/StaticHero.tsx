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
      <section className="w-full mb-6 sm:mb-10">
        {/* Framed Hero Container */}
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-[#E7DED0] overflow-hidden max-w-7xl mx-auto">
          
          {/* Mobile: Stacked Layout | Desktop: 2-Column Grid */}
          <div className="lg:grid lg:grid-cols-[55fr_45fr] lg:gap-0">
            
            {/* Left Column - Text Content */}
            <div className="px-5 sm:px-8 lg:px-8 pt-6 sm:pt-8 pb-5 sm:pb-6 lg:py-8 flex flex-col justify-center bg-[#F7F6F2]">
              <div className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#20558A]">
                <span className="h-px w-8 bg-[#D2BB91]" aria-hidden="true" />
                <span>Private chauffeur service</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-4xl font-bold text-[var(--text)] mb-2 sm:mb-3 leading-tight">
                Luxury Chauffeur Service<br />
                in Portland, Oregon
              </h1>
              
              <p className="text-base sm:text-lg lg:text-xl text-[var(--textMuted)] leading-relaxed mb-4 lg:mb-5">
                Premium airport transfers, corporate travel, and private chauffeur service
              </p>

              <a
                href={LIMODROP_URLS.BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={widgetClickLabel}
                className="group relative mb-4 block aspect-[3/2] overflow-hidden rounded-xl border border-[#E7DED0] bg-[#F7F6F2] shadow-sm transition-shadow hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#20558A] focus:ring-offset-2"
              >
                <SmartImage
                  src="/images/hero/limodrop-booking-widget.webp"
                  alt="Empty Oregon Town Car LimoDrop booking form"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="absolute inset-0 h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.01] sm:p-4"
                  placeholder="empty"
                />
                <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-[#101F30]/90 px-3 py-1.5 text-center text-xs font-semibold text-white shadow-sm sm:bottom-4 sm:px-4">
                  {widgetClickLabel}
                </span>
              </a>

              <div className="mb-4 flex flex-wrap gap-3">
                <button onClick={() => setQuoteModalOpen(true)} className="inline-flex items-center gap-2 rounded-md border border-[#20558A] px-4 py-2 text-sm font-semibold text-[#20558A] transition-colors hover:bg-white focus:outline-none focus:ring-2 focus:ring-[#20558A] focus:ring-offset-2">
                  <span>Get a Quote</span><Icons.arrow className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm text-[var(--textMuted)] mb-3">
                <div className="flex items-center gap-1.5">
                  <Icons.checkCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--primary)]" />
                  <span>Instant confirmation</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Icons.checkCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--primary)]" />
                  <span>Fixed pricing</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Icons.checkCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--primary)]" />
                  <span>Flight tracking</span>
                </div>
              </div>

              {/* Service Area Line */}
              <p className="text-sm text-[var(--textMuted)]">
                Serving Portland, Oregon • PDX • Willamette Valley • Worldwide
              </p>
            </div>

            {/* Right Column - Image */}
            <div className="relative flex w-full items-center justify-center bg-[#F7F6F2] lg:h-full">
              <div className="relative aspect-[3/2] w-full overflow-hidden">
                <SmartImage
                  src="/images/hero/chauffeur-service.jpg"
                  alt="Luxury chauffeur vehicle in Portland, Oregon"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="absolute inset-0 w-full h-full object-cover lg:object-[center_20%]"
                  placeholder="empty"
                />
                {/* Subtle dark overlay for image contrast */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/20"></div>
              </div>
            </div>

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

"use client";

import { useState } from "react";
import { SmartImage } from "@/app/components/SmartImage";
import { Icons } from "@/app/components/Icons";
import { QuoteModal } from "@/app/components/QuoteModal";
import { LIMODROP_URLS } from "@/lib/config/limodrop";

export function StaticHero() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);

  return (
    <>
      <section className="w-full mb-6 sm:mb-10">
        {/* Framed Hero Container */}
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-[#E7DED0] overflow-hidden max-w-7xl mx-auto">
          
          {/* Mobile: Stacked Layout | Desktop: 2-Column Grid */}
          <div className="lg:grid lg:grid-cols-2 lg:gap-0">
            
            {/* Left Column - Text Content */}
            <div className="px-5 sm:px-8 lg:px-10 pt-6 sm:pt-8 pb-5 sm:pb-6 lg:py-8 flex flex-col justify-center bg-[#F7F6F2]">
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

              <div className="mb-4 overflow-hidden rounded-xl border border-[#E7DED0] bg-white shadow-sm">
                <iframe
                  src={LIMODROP_URLS.BOOKING_URL}
                  title="Oregon Town Car luxury booking"
                  className="block h-[720px] min-h-[680px] w-full border-0 sm:h-[760px]"
                  loading="eager"
                  allow="payment; clipboard-write"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
                <div className="border-t border-[#E7DED0] px-4 py-2 text-center text-xs text-[var(--textMuted)]">
                  <a href={LIMODROP_URLS.BOOKING_URL} className="font-semibold text-[#20558A] underline underline-offset-2 hover:text-[#101F30] focus:outline-none focus:ring-2 focus:ring-[#20558A]">Open the booking portal directly</a>
                </div>
              </div>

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
            <div className="relative w-full lg:h-full">
              <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] lg:aspect-auto lg:h-full overflow-hidden">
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

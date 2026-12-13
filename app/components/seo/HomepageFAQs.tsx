"use client";

import { useState } from 'react';
import { Locale } from '@/lib/i18n/types';
import Link from 'next/link';
import { Icons } from '@/app/components/Icons';

interface FAQItem {
  question: string;
  answer: string;
}

interface HomepageFAQsProps {
  locale: Locale;
  labels: {
    intro: string;
    subtitle: string;
    assistanceHeading: string;
    assistanceSubtitle: string;
    moreQuestions: string;
    contactUs: string;
    viewAllFaqs: string;
    expandQuestion: string;
    collapseQuestion: string;
  };
}

const faqs: FAQItem[] = [
  {
    question: 'How far in advance should I book chauffeur service?',
    answer: 'We recommend booking at least 24-48 hours in advance for airport transfers to ensure vehicle and chauffeur availability. For corporate events, special occasions, or group transportation, book 3-7 days ahead. However, we accommodate last-minute requests whenever possible—contact us for same-day availability.',
  },
  {
    question: 'Do you track flights for airport pickups?',
    answer: 'Yes, we monitor all flights in real-time for airport transfers. If your flight is delayed, your chauffeur will automatically adjust the pickup time at no extra charge. You don\'t need to notify us of delays—we track them proactively using flight monitoring systems.',
  },
  {
    question: 'Is pricing fixed or does it change based on traffic?',
    answer: 'Airport transfers and point-to-point service use transparent fixed pricing confirmed at booking. Traffic, tolls, and wait time are included in the quoted rate. Hourly chauffeur service is billed at a fixed hourly rate with a minimum booking period, typically 3-4 hours.',
  },
  {
    question: 'What areas do you serve in Portland?',
    answer: 'We serve all of the Portland metro area including downtown Portland, Beaverton, Hillsboro, Lake Oswego, Tigard, Vancouver WA, and surrounding suburbs. We also provide wine country transportation to Willamette Valley, and long-distance transfers to Eugene, Salem, and the Oregon coast.',
  },
  {
    question: 'What types of vehicles are available?',
    answer: 'Our luxury fleet includes Luxury Sedans (2 passengers), Executive SUVs (6 passengers), Executive Vans (14 passengers), and Mini Coaches (27 passengers). All vehicles are late-model, professionally maintained, and equipped with climate control, premium water, and passenger amenities.',
  },
  {
    question: 'Do you offer corporate accounts and billing?',
    answer: 'Yes, we provide dedicated corporate account management for companies with frequent chauffeur needs. Corporate accounts receive centralized billing, travel reporting, priority booking, and consistent service for all employees. Contact us to set up a corporate account.',
  },
  {
    question: 'Can I book chauffeur service for multiple days or events?',
    answer: 'Absolutely. We handle multi-day itineraries, conferences, corporate roadshows, and extended travel. Our hourly chauffeur service is ideal for full-day or multi-day bookings. We can coordinate transportation for groups across multiple vehicles and days.',
  },
  {
    question: 'What is your cancellation policy?',
    answer: 'Cancellations made 24+ hours before pickup receive a full refund. Cancellations within 24 hours may incur a fee depending on vehicle type and booking details. We understand travel plans change—contact us as soon as possible if you need to modify or cancel your reservation.',
  },
];

export function HomepageFAQs({ locale, labels }: HomepageFAQsProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqs.map(faq => ({
      '@type': 'Question',
      'name': faq.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.answer,
      },
    })),
  };

  return (
    <section dir={locale === 'ar' ? 'rtl' : 'ltr'} className="border-y border-[var(--border)] bg-[#F7F6F2] py-10 sm:py-14">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-7 text-center">
            <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#101F30]">
              <Icons.messageCircle className="h-5 w-5 text-[#D2BB91]" aria-hidden="true" />
            </div>
            <h2 className="mb-2 text-2xl font-semibold tracking-tight text-[#101F30] sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-[var(--textMuted)] sm:text-base">{labels.subtitle}</p>
            <div className="mt-4 flex items-center justify-center gap-3" aria-hidden="true">
              <span className="h-px w-12 bg-[#D2BB91]" /><span className="h-1.5 w-1.5 rounded-full bg-[#D2BB91]" /><span className="h-px w-12 bg-[#D2BB91]" />
            </div>
          </div>

          <div className="space-y-2">
            {faqs.map((faq, index) => (
              <div key={index} className={`overflow-hidden rounded-lg border bg-white shadow-sm transition-colors ${openIndex === index ? 'border-[#D2BB91]' : 'border-[#E7DED0] hover:border-[#D2BB91]'}`}>
                <button
                  type="button"
                  onClick={() => setOpenIndex((current) => current === index ? null : index)}
                  aria-expanded={openIndex === index}
                  aria-controls={`homepage-faq-answer-${index}`}
                  aria-label={openIndex === index ? labels.collapseQuestion : labels.expandQuestion}
                  className="flex min-h-[52px] w-full items-center justify-between gap-3 px-3 py-3 text-start font-semibold text-[#101F30] transition hover:bg-[#FCFBF8] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#20558A] sm:px-4"
                >
                  <span className="flex min-w-0 items-center gap-3"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#101F30] text-xs font-semibold text-[#D2BB91]">{String(index + 1).padStart(2, '0')}</span><span>{faq.question}</span></span>
                  {openIndex === index ? <Icons.minus aria-hidden="true" className="h-5 w-5 shrink-0 text-[#D2BB91]" /> : <Icons.plus aria-hidden="true" className="h-5 w-5 shrink-0 text-[#D2BB91]" />}
                </button>
                <div id={`homepage-faq-answer-${index}`} hidden={openIndex !== index} className="border-t border-[#E7DED0] px-4 pb-4 pt-3 text-sm leading-7 text-[var(--textMuted)] sm:px-5">
                  {faq.answer}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-col items-center gap-3 rounded-xl border border-[#E7DED0] bg-white p-5 text-center sm:flex-row sm:justify-between sm:px-6">
            <div className="flex items-center gap-3 text-start">
              <Icons.messageCircle className="h-6 w-6 shrink-0 text-[#D2BB91]" aria-hidden="true" />
              <div><p className="font-semibold text-[#101F30]">{labels.assistanceHeading}</p><p className="text-sm text-[var(--textMuted)]">{labels.assistanceSubtitle}</p></div>
            </div>
            <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            <Link href={`/${locale}/contact`} className="inline-flex min-h-[42px] items-center justify-center rounded-md border border-[#20558A] px-4 py-2 text-sm font-semibold text-[#20558A] transition hover:bg-[#F7F6F2] focus:outline-none focus:ring-2 focus:ring-[#20558A] focus:ring-offset-2">
              {labels.contactUs}
            </Link>
            <Link href={`/${locale}/faq`} className="inline-flex min-h-[42px] items-center justify-center rounded-md bg-[#101F30] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#20558A] focus:outline-none focus:ring-2 focus:ring-[#20558A] focus:ring-offset-2">
              {labels.viewAllFaqs}
              <Icons.arrow className="ms-2 h-4 w-4 text-[#D2BB91]" aria-hidden="true" />
            </Link>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </section>
  );
}

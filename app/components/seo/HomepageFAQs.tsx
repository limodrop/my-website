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
    <section dir={locale === 'ar' ? 'rtl' : 'ltr'} className="bg-[var(--surface)] py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 text-center">
            <h2 className="mb-3 text-3xl font-bold text-[var(--text)]">
              Frequently Asked Questions
            </h2>
            <p className="text-base text-[var(--textMuted)]">{labels.intro}</p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div key={index} className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--background)]">
                <button
                  type="button"
                  onClick={() => setOpenIndex((current) => current === index ? null : index)}
                  aria-expanded={openIndex === index}
                  aria-controls={`homepage-faq-answer-${index}`}
                  aria-label={openIndex === index ? labels.collapseQuestion : labels.expandQuestion}
                  className="flex min-h-[52px] w-full items-center justify-between gap-4 px-4 py-3 text-start font-semibold text-[var(--text)] transition hover:bg-[var(--surface)] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[var(--primary)] sm:px-5"
                >
                  <span>{faq.question}</span>
                  {openIndex === index ? <Icons.minus aria-hidden="true" className="h-5 w-5 shrink-0 text-[var(--primary)]" /> : <Icons.plus aria-hidden="true" className="h-5 w-5 shrink-0 text-[var(--primary)]" />}
                </button>
                <div id={`homepage-faq-answer-${index}`} hidden={openIndex !== index} className="border-t border-[var(--border)] px-4 pb-4 pt-3 text-sm leading-7 text-[var(--textMuted)] sm:px-5">
                  {faq.answer}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-center">
            <p className="text-sm text-[var(--textMuted)]">{labels.moreQuestions}</p>
            <Link href={`/${locale}/contact`} className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[var(--border)] px-5 py-2.5 font-semibold text-[var(--text)] transition hover:bg-[var(--background)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:ring-offset-2">
              {labels.contactUs}
            </Link>
            <Link href={`/${locale}/faq`} className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[var(--primary)] px-5 py-2.5 font-semibold text-white transition hover:bg-[var(--primaryHover)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:ring-offset-2">
              {labels.viewAllFaqs}
            </Link>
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

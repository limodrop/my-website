import { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/app/components/seo/JsonLd";
import { FAQExplorer, FAQExplorerCategory } from "@/app/components/faq/FAQExplorer";
import { getDictionary } from "@/app/i18n";
import { LIMODROP_URLS } from "@/lib/config/limodrop";
import { buildLocalBusinessSchema } from "@/lib/seo/schema";

export const metadata: Metadata = {
  title: "Frequently Asked Questions - Chauffeur Service | Oregon Town Car",
  description: "Common questions about our chauffeur service, airport transportation, pricing, booking, vehicles, and worldwide coverage. Get answers to all your questions.",
  openGraph: {
    title: "FAQ - Chauffeur Service Questions | Oregon Town Car",
    description: "Find answers to common questions about our premium chauffeur service.",
  },
};

export default async function FAQPage({ params }: { params: { lang: string } }) {
  const dict = await getDictionary(params.lang);
  const faq = dict.faq;

  const faqCategories: FAQExplorerCategory[] = [
    {
      id: "booking",
      name: faq.categories.booking,
      icon: "date",
      faqs: [
        { question: "How far in advance should I book chauffeur service?", answer: "We recommend booking 24-48 hours in advance for best availability. However, we accept same-day and last-minute bookings when possible. For special events, corporate roadshows, or large groups, booking 1-2 weeks ahead ensures your preferred vehicle and chauffeur." },
        { question: "What payment methods do you accept?", answer: "We accept all major credit cards (Visa, Mastercard, American Express, Discover), corporate accounts with monthly billing, and payment via mobile apps. Corporate clients can set up invoicing with Net-15 or Net-30 terms." },
        { question: "Is there a cancellation fee?", answer: "Cancellations made 24+ hours before pickup are free. Cancellations within 24 hours may incur a fee depending on the booking. No-shows are charged the full fare. We understand plans change—contact us as early as possible for best flexibility." },
        { question: "Do you offer fixed pricing or is it metered?", answer: "All our services use fixed pricing quoted upfront—no surge pricing, no hidden fees, and no meter surprises. You know exactly what you will pay before booking. The only exception is if you add extra stops or extend hourly service beyond the agreed time." },
      ],
    },
    {
      id: "airport",
      name: faq.categories.airport,
      icon: "airport",
      faqs: [
        { question: "How does meet-and-greet service work?", answer: "Your chauffeur tracks your flight in real-time and meets you inside the airport at baggage claim with a name sign. They assist with luggage and escort you to the vehicle in the premium pickup zone. No waiting outside or searching for a car." },
        { question: "What happens if my flight is delayed or arrives early?", answer: "We monitor all flights automatically. If your flight is delayed, your chauffeur adjusts pickup time at no extra charge. If you land early, we do our best to accommodate but cannot guarantee immediate pickup for very early arrivals. Flight tracking is included free." },
        { question: "How much wait time is included for airport pickups?", answer: "Domestic flights include 60 minutes of free wait time from landing. International flights include 90 minutes to account for customs and immigration. This allows you to retrieve baggage and clear the airport without rushing or extra charges." },
        { question: "Can the chauffeur help with luggage?", answer: "Absolutely. All chauffeurs assist with loading and unloading luggage, including oversized items like golf clubs, ski equipment, or business materials. If you have extra cargo, let us know when booking so we can provide an appropriately sized vehicle." },
      ],
    },
    {
      id: "chauffeur",
      name: faq.categories.chauffeur,
      icon: "car",
      faqs: [
        { question: "Are your chauffeurs licensed and background-checked?", answer: "Yes. All chauffeurs are commercially licensed, fully insured, and pass comprehensive background checks. We also provide ongoing training in customer service, defensive driving, and local area knowledge to ensure the highest standards." },
        { question: "Can I request a specific chauffeur?", answer: "Yes, especially for corporate accounts or regular clients. If you have worked with one of our chauffeurs before and prefer them, let us know when booking. We will do our best to assign that chauffeur based on availability." },
        { question: "Do chauffeurs assist with special requests like grocery stops or errands?", answer: "Yes. For hourly service, your chauffeur can accommodate grocery stops, pharmacy pickups, or other errands along your route. Just communicate your needs when booking so we can allocate appropriate time. Point-to-point trips typically do not include extra stops." },
        { question: "What languages do your chauffeurs speak?", answer: "All chauffeurs speak English fluently. For international clients or specific language needs, we can arrange chauffeurs who speak Spanish, French, Mandarin, or other languages with advance notice. Contact us for availability." },
      ],
    },
    {
      id: "worldwide",
      name: faq.categories.worldwide,
      icon: "globe",
      faqs: [
        { question: "How does worldwide chauffeur service work?", answer: "We partner with vetted chauffeur companies in 64+ cities across 13 countries. You book through Oregon Town Car, and we coordinate with local partners to ensure consistent quality, pricing, and service standards. You get the same level of professionalism anywhere in the world." },
        { question: "Which cities and countries do you serve?", answer: "We serve major cities across the United States, United Kingdom, France, Germany, Spain, Italy, UAE, Australia, Japan, Singapore, Hong Kong, Canada, and Mexico. View our complete list of cities and airports on the Worldwide page." },
        { question: "Is pricing consistent across different cities?", answer: "Pricing varies by city based on local market rates, distance, and demand. However, all quotes are fixed and provided upfront—no surprises. For multi-city itineraries like roadshows, we provide consolidated pricing for easier budgeting." },
        { question: "Can you handle multi-city business travel or roadshows?", answer: "Absolutely. We specialize in coordinating transportation across multiple cities for investor roadshows, sales tours, and executive travel. You get one point of contact, one invoice, and seamless service in every city on your itinerary." },
      ],
    },
    {
      id: "vehicles",
      name: faq.categories.vehicles,
      icon: "fleet",
      faqs: [
        { question: "What types of vehicles are available?", answer: "Our fleet includes the black Cadillac XTS luxury sedan, executive SUVs (Cadillac Escalade, Lincoln Navigator), and sprinter vans for larger groups. All vehicles are late-model (3 years old or newer), immaculately maintained, and equipped with premium amenities." },
        { question: "Do vehicles have Wi-Fi and phone chargers?", answer: "Yes. All vehicles include complimentary Wi-Fi, USB and wireless phone chargers, bottled water, and climate control. Executive sedans and SUVs also offer premium sound systems and privacy partitions upon request." },
        { question: "How many passengers fit in each vehicle type?", answer: "The Cadillac XTS sedan comfortably seats 2 passengers with 2 large bags. SUVs seat 5-6 passengers with luggage. Sprinter vans accommodate 8-10 passengers or equivalent cargo. For large groups, we can coordinate multiple vehicles departing simultaneously." },
        { question: "Are vehicles wheelchair accessible?", answer: "We can arrange wheelchair-accessible vehicles with advance notice. Please specify accessibility needs when booking so we can provide the appropriate vehicle and ensure a smooth experience." },
      ],
    },
    {
      id: "policies",
      name: faq.categories.policies,
      icon: "security",
      faqs: [
        { question: "What is your cancellation policy?", answer: "Free cancellations up to 24 hours before scheduled pickup. Cancellations within 24 hours may incur a fee (typically 50% of fare). No-shows are charged the full amount. For corporate accounts, we offer more flexible policies based on volume." },
        { question: "What happens if I need to change my pickup time or location?", answer: "Changes made more than 2 hours before pickup are free. Last-minute changes (within 2 hours) are accommodated when possible but may incur fees. For flight-related changes, we track automatically at no charge." },
        { question: "Do you offer refunds for service issues?", answer: "Yes. If service does not meet expectations due to our error (late pickup, vehicle issue, unprofessional behavior), we will investigate and offer partial or full refunds as appropriate. Customer satisfaction is our priority." },
        { question: "What happens if the chauffeur is delayed or does not show up?", answer: "In the rare event of a delay, we contact you immediately with updates and ETA. If a chauffeur cannot reach you (mechanical issue, emergency), we dispatch a replacement vehicle immediately at no extra charge. Our on-time rate is 98%+." },
      ],
    },
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqCategories.flatMap((category) => category.faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    }))),
  };

  return (
    <>
      <JsonLd data={buildLocalBusinessSchema()} />
      <JsonLd data={faqSchema} />

      <div className="mx-auto max-w-5xl py-2 sm:py-6">
        <header className="mb-8 max-w-3xl">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">Oregon Town Car</p>
          <h1 className="text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl">Frequently Asked Questions</h1>
          <p className="mt-3 text-base leading-7 text-[var(--textMuted)] sm:text-lg">Everything you need to know about our premium chauffeur service.</p>
        </header>

        <FAQExplorer categories={faqCategories} locale={params.lang} labels={faq} />

        <section className="mt-10 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-7 text-center shadow-sm sm:px-8">
          <h2 className="text-2xl font-semibold text-[var(--text)]">{faq.stillHaveQuestions}</h2>
          <p className="mt-2 text-[var(--textMuted)]">{faq.assistance}</p>
          <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href={`/${params.lang}/contact`} className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[var(--border)] px-5 py-2.5 font-semibold text-[var(--text)] transition hover:bg-[var(--background)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:ring-offset-2">
              {faq.contactUs}
            </Link>
            <a href={LIMODROP_URLS.BOOKING_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[var(--primary)] px-5 py-2.5 font-semibold text-white transition hover:bg-[var(--primaryHover)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:ring-offset-2">
              {faq.bookNow}
            </a>
          </div>
        </section>
      </div>
    </>
  );
}

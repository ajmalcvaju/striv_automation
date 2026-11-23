import { getFaqs } from "@/services/content";
import { PageHero } from "@/components/sections/PageHero";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { QuoteSection } from "@/components/sections/QuoteSection";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
} from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "FAQs | B2B Automation & Access Products",
  description:
    "Frequently asked questions about STRIV Automation's B2B product range, Gate Automation, Shutter Motors, Curtain Motors, Digital Door Locks, Zipscreen Automation, and project quotations.",
  path: "/faqs",
  image: "/images/product-curtain-motors.jpg",
});

export default async function FaqsPage() {
  const faqs = await getFaqs();

  const grouped = faqs.reduce<Record<string, typeof faqs>>((acc, item) => {
    const cat = item.category || "GENERAL";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(item);
    return acc;
  }, {});

  const categories = Object.entries(grouped);

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "FAQs", path: "/faqs" },
  ]);
  const faqJsonLd = buildFaqJsonLd(faqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <PageHero
        eyebrow="Support & Answers"
        title="FAQs"
        subtitle="Clear answers on STRIV Automation's B2B product lines, project planning, and quotation process."
        image="/images/product-curtain-motors.jpg"
        imageAlt="STRIV Automation motorized curtains and modern interior"
      />

      {/* Categorized FAQs (AHA-inspired sticky left heading + warm-stone right accordion pills) */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-6xl space-y-16 px-6 lg:px-8">
          {categories.map(([category, items]) => (
            <div
              key={category}
              className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10"
            >
              <div className="lg:col-span-4">
                <h2 className="text-xl font-bold uppercase tracking-[0.08em] text-[#0A2240] lg:sticky lg:top-28">
                  {category}
                </h2>
              </div>
              <div className="lg:col-span-8">
                <FaqAccordion items={items} variant="pill" />
              </div>
            </div>
          ))}
        </div>
      </section>

      <QuoteSection
        eyebrow="STILL HAVE QUESTIONS?"
        title="Speak directly with our B2B team"
        sourcePage="/faqs"
      />
    </>
  );
}

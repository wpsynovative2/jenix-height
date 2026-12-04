import { EnquiryProvider } from "@/components/enquiry/enquiry-provider";
import { Motion } from "@/components/motion";
import { QuickActions } from "@/components/quick-actions";
import { ScrollThread } from "@/components/scroll-thread";
import { About } from "@/components/sections/about";
import { Amenities } from "@/components/sections/amenities";
import { Configurations } from "@/components/sections/configurations";
import { Connectivity } from "@/components/sections/connectivity";
import { Contact } from "@/components/sections/contact";
import { Faq } from "@/components/sections/faq";
import { FloorPlans } from "@/components/sections/floor-plans";
import { Gallery } from "@/components/sections/gallery";
import { Hero } from "@/components/sections/hero";
import { Highlights } from "@/components/sections/highlights";
import { Overview } from "@/components/sections/overview";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { FAQS } from "@/lib/content";
import { SITE } from "@/lib/site";

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "ApartmentComplex",
    name: SITE.name,
    description: SITE.description,
    url: SITE.url,
    image: `${SITE.url}/opengraph-image.jpg`,
    telephone: SITE.phones.map((p) => p.tel),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Plot no. 482, MM Chotani Road, Mahim West",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      postalCode: "400016",
      addressCountry: "IN",
    },
    amenityFeature: ["Rooftop pool", "Sky café", "Fire-pit lounge", "Entrance lobby"].map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true,
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  },
];

export default function Home() {
  return (
    <EnquiryProvider>
      <Motion />
      <a
        href="#overview"
        className="sr-only z-[60] rounded-full bg-rust px-5 py-3 text-ivory focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main className="relative">
        <ScrollThread />
        <Hero />
        <Overview />
        <About />
        <Highlights />
        <Amenities />
        <Configurations />
        <FloorPlans />
        <Connectivity />
        <Gallery />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
      <QuickActions />
      <script
        type="application/ld+json"
        // Static, developer-authored JSON; "<" is escaped so it can't close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
    </EnquiryProvider>
  );
}

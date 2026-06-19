import { brand, services } from "@/content/site-content";

/** LocalBusiness + Service JSON-LD (Phase 4 Track B). */
export function StructuredData() {
  const json = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: brand.name,
    description:
      "Premium solar installations, battery storage and monitoring services.",
    telephone: brand.phone,
    email: brand.email,
    url: "https://stellarsolar.example",
    image: "https://stellarsolar.example/images/og-image.jpg",
    priceRange: "££",
    areaServed: "United Kingdom",
    makesOffer: services.map((s) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: s.title,
        description: s.description,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}

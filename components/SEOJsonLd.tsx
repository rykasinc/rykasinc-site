import { brandSafeCards, partnershipProcessSteps, siteConfig, snapshotChecklist, supportLevels } from "@/lib/brand-content";

export function SEOJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteConfig.siteUrl}/#organization`,
        name: siteConfig.name,
        url: siteConfig.siteUrl,
        email: siteConfig.email,
        description: siteConfig.description
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteConfig.siteUrl}/#professional-service`,
        name: siteConfig.name,
        url: siteConfig.siteUrl,
        email: siteConfig.email,
        description:
          "Brand-direct Amazon resale support for consumer brands and distributors that need channel control, FBA inventory coverage, pricing discipline, and catalog growth.",
        areaServed: "United States",
        provider: { "@id": `${siteConfig.siteUrl}/#organization` },
        knowsAbout: [
          "Authorized Amazon resale",
          "Amazon FBA inventory coverage",
          "Keepa-based demand analysis",
          "Amazon Buy Box review",
          "MAP-aware pricing support",
          "Amazon catalog opportunity review",
          "Amazon listing and catalog review",
          "Bundle and multipack strategy",
          "Amazon marketplace reporting",
          "Optional Amazon ad visibility support"
        ]
      },
      {
        "@type": "Service",
        "@id": `${siteConfig.siteUrl}/#free-amazon-channel-snapshot`,
        name: "Free Amazon Channel Snapshot",
        serviceType:
          "Public Amazon marketplace review for seller count, Buy Box presence, pricing risk, listing gaps, FBA coverage, and SKU opportunity",
        provider: { "@id": `${siteConfig.siteUrl}/#organization` },
        areaServed: "United States",
        audience: {
          "@type": "BusinessAudience",
          audienceType: "Consumer brands, distributors, ecommerce managers, sales directors, and operations managers"
        },
        description:
          "A low-risk Amazon channel snapshot using public marketplace data and optional catalog review to identify controlled resale fit, catalog growth fit, or no fit.",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Rykas Amazon Channel Snapshot, Authorized Resale, and Marketplace Growth Support",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Free Amazon Channel Snapshot",
                description: snapshotChecklist.join(", ")
              }
            },
            ...brandSafeCards.map((card) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: card.title,
                description: card.copy
              }
            })),
            ...supportLevels.map((level) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: level.title,
                description: `${level.copy} ${level.includes.join(", ")}`
              }
            })),
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Brand Partner Process",
                description: partnershipProcessSteps.join(", ")
              }
            }
          ]
        }
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
    />
  );
}

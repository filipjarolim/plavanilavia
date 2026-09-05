import { site } from "@/lib/site";

function jsonLdScript(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        inLanguage: "cs",
        publisher: { "@id": `${site.url}/#organization` },
      },
      {
        "@type": ["SportsClub", "LocalBusiness"],
        "@id": `${site.url}/#organization`,
        name: site.name,
        legalName: site.person,
        url: site.url,
        image: `${site.url}/images/slider-1.jpg`,
        logo: `${site.url}/images/logo.png`,
        email: site.email,
        telephone: "+420603543597",
        foundingDate: String(site.since),
        taxID: site.ico,
        founder: {
          "@type": "Person",
          name: site.person,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.street,
          addressLocality: site.address.city,
          postalCode: site.address.zip,
          addressCountry: "CZ",
        },
        areaServed: {
          "@type": "City",
          name: "Brno",
        },
        description:
          "Plavecká škola Lavia Brno — výuka a kurzy plavání v Brně pro děti i dospělé. Malé skupinky, výuka hrou. Od roku 1995.",
        location: [
          {
            "@type": "SportsActivityLocation",
            name: "Bazén ZŠ Horní",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Horní 16",
              addressLocality: "Brno",
              addressCountry: "CZ",
            },
          },
          {
            "@type": "SportsActivityLocation",
            name: "Bazén ZŠ Jasanová",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Jasanová 2",
              addressLocality: "Brno",
              addressCountry: "CZ",
            },
          },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLdScript(data) }}
    />
  );
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; path: string }[];
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path === "/" ? "/" : item.path}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLdScript(data) }}
    />
  );
}

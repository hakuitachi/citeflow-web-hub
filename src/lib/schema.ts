import { EXTENSIONS, SITE } from "@/config/site";

/** "$15" -> "15", "$29/yr" -> "29". Keeps JSON-LD offer prices tied to src/config/site.ts. */
export function usdAmount(label: string): string {
  const match = label.match(/\$(\d+(?:\.\d+)?)/);
  if (!match) throw new Error(`Unexpected price label: ${label}`);
  return match[1];
}

export function organizationSchema() {
  return {
    "@type": "Organization",
    "@id": `${SITE.url}/#organization`,
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    sameAs: [SITE.githubOrg],
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function extensionSoftwareSchema(
  extensionKey: "citeguard" | "texclip",
  freeToolUrl: string,
  overrideName?: string,
  overrideDescription?: string
) {
  const ext = EXTENSIONS[extensionKey];
  const offers = [
    {
      "@type": "Offer",
      name: `${ext.name} free tier: ${ext.freeTier}`,
      price: "0",
      priceCurrency: "USD",
      url: freeToolUrl,
    },
    {
      "@type": "Offer",
      name: `${ext.name} Pro lifetime`,
      price: usdAmount(ext.proLifetimePrice),
      priceCurrency: "USD",
      url: ext.creemLifetimeUrl,
    },
    ...(extensionKey === "citeguard"
      ? [
          {
            "@type": "Offer",
            name: "CiteGuard Pro annual",
            price: usdAmount(EXTENSIONS.citeguard.proAnnualPrice),
            priceCurrency: "USD",
            url: EXTENSIONS.citeguard.creemAnnualUrl,
          },
        ]
      : []),
  ];

  return {
    "@type": "SoftwareApplication",
    name: overrideName || ext.name,
    applicationCategory:
      extensionKey === "citeguard" ? "EducationalApplication" : "ProductivityApplication",
    operatingSystem: "Web Browser, Chrome, Edge, Firefox",
    url: freeToolUrl,
    description: overrideDescription || ext.description,
    publisher: { "@id": `${SITE.url}/#organization` },
    offers,
  };
}

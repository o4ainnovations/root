import { COMPANY } from "./constants";
import { BreadcrumbItem, NewsArticleConfig, PersonConfig, JobPostingConfig, EventConfig } from "./types";

export function buildCorporationSchema() {
  const contactPoints = [
    { type: "media relations", email: COMPANY.contact.press },
    { type: "investor relations", email: COMPANY.contact.investors },
    { type: "partnerships", email: COMPANY.contact.partnerships },
  ]
    .filter((item) => item.email)
    .map((item) => ({
      "@type": "ContactPoint",
      email: item.email,
      contactType: item.type,
      areaServed: "NG",
      availableLanguage: ["en"],
    }));

  return {
    "@context": "https://schema.org",
    "@id": `${COMPANY.url}/#organization`,
    "@type": "Corporation",
    name: COMPANY.name,
    legalName: COMPANY.legalName,
    alternateName: COMPANY.alternateName,
    url: COMPANY.url,
    sameAs: COMPANY.sameAs,
    logo: {
      "@type": "ImageObject",
      url: COMPANY.logo,
    },
    description: COMPANY.description,
    slogan: COMPANY.slogan,
    foundingDate: COMPANY.foundingDate,
    knowsAbout: [
      "software development",
      "technology investment",
      "venture investment",
      "Nigeria technology",
      "holding company operations",
    ],
    brand: {
      "@type": "Brand",
      name: "O4A World",
      url: COMPANY.worldUrl,
      description:
        "The public showcase of companies, platforms, products and stories across the O4A group.",
    },
    contactPoint: contactPoints.length === 1 ? contactPoints[0] : contactPoints,
    address: {
      "@type": "PostalAddress",
      addressCountry: COMPANY.address.addressCountry,
    },
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@id": `${COMPANY.url}/#website`,
    "@type": "WebSite",
    name: COMPANY.name,
    alternateName: [...COMPANY.alternateName, "O4A World"],
    url: COMPANY.url,
    description:
      "Official corporate website of O4A Innovations, a Nigeria-based investment company building software businesses and backing selected ventures.",
    inLanguage: "en",
    publisher: { "@id": `${COMPANY.url}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${COMPANY.url}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  const list = [
    { "@type": "ListItem" as const, position: 1, name: "O4A", item: COMPANY.url },
    ...items.map((item, i) => ({
      "@type": "ListItem" as const,
      position: i + 2,
      name: item.name,
      item: item.href ? `${COMPANY.url}${item.href}` : undefined,
    })),
  ];

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: list.filter((l) => l.item),
  };
}

export function buildNewsArticleSchema(config: NewsArticleConfig) {
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: config.headline,
    description: config.description,
    image: [config.imageUrl],
    datePublished: config.datePublished,
    dateModified: config.dateModified || config.datePublished,
    ...(config.articleSection && { articleSection: config.articleSection }),
    ...(config.keywords?.length && { keywords: config.keywords }),
    inLanguage: "en",
    isAccessibleForFree: true,
    author: {
      "@type": "Organization",
      "@id": `${COMPANY.url}/#organization`,
      name: COMPANY.name,
      url: COMPANY.url,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${COMPANY.url}/#organization`,
      name: COMPANY.name,
      logo: {
        "@type": "ImageObject",
        url: COMPANY.logo,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": config.url,
    },
  };
}

export function buildPersonSchema(config: PersonConfig) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: config.name,
    jobTitle: config.jobTitle,
    description: config.description,
    ...(config.imageUrl && { image: config.imageUrl }),
    url: config.url,
    worksFor: {
      "@type": "Organization",
      name: COMPANY.name,
      url: COMPANY.url,
    },
  };
}

export function buildFaqSchema(questions: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: q.answer,
      },
    })),
  };
}

export function buildJobPostingSchema(config: JobPostingConfig) {
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: config.title,
    description: config.description,
    datePosted: config.datePosted,
    hiringOrganization: {
      "@type": "Organization",
      name: COMPANY.name,
      sameAs: COMPANY.url,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: config.location,
      },
    },
    employmentType: config.employmentType,
  };
}

export function buildEventSchema(config: EventConfig) {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: config.name,
    startDate: config.startDate,
    endDate: config.endDate,
    location: {
      "@type": "Place",
      name: config.location,
    },
    description: config.description,
    url: config.url,
    organizer: {
      "@type": "Organization",
      name: COMPANY.name,
      url: COMPANY.url,
    },
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
  };
}

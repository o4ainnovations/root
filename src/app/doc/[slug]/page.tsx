import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { sanityClientFresh } from "@/lib/sanity";
import { PortableText } from "@/components/blog/post-body";
import { FadeIn } from "@/components/animations/fade-in";
import { JsonLd, buildMetadata, BreadcrumbSchema } from "@/lib/seo";
import { COMPANY } from "@/lib/seo/constants";
import type { PageContent } from "@/types";

const DOC_QUERY = `*[_type == "pageContent" && slug.current == $slug && defined(body)][0] {
  _id,
  _updatedAt,
  title,
  "slug": slug.current,
  body,
  lastUpdated,
  seo
}`;

const DOC_LINKS = [
  {
    slug: "investment-framework",
    title: "Investment framework",
  },
  {
    slug: "general-venture-requirements",
    title: "General venture requirements",
  },
  {
    slug: "software-requirements",
    title: "Software business & product requirements",
  },
];

const ANNOUNCEMENT = {
  href: "/news/o4a-innovations-opens-investment-programme",
  title: "O4A Innovations opens its investment programme",
};

type Doc = PageContent & { _updatedAt?: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = await sanityClientFresh.fetch<Doc | null>(DOC_QUERY, { slug });
  if (!doc) return { title: "Not Found" };

  return buildMetadata({
    title: doc.seo?.metaTitle || doc.title,
    description:
      doc.seo?.metaDescription ||
      `${doc.title} — documentation for the O4A Innovations investment programme.`,
    path: `/doc/${slug}`,
    keywords: doc.seo?.keywords,
    ogType: "article",
    article: {
      publishedTime: doc.lastUpdated,
      modifiedTime: doc._updatedAt || doc.lastUpdated,
    },
    robots: doc.seo?.noindex
      ? { index: false, follow: true }
      : { index: true, follow: true },
  });
}

export default async function DocumentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = await sanityClientFresh.fetch<Doc | null>(DOC_QUERY, { slug });

  if (!doc) notFound();

  const otherDocs = DOC_LINKS.filter((item) => item.slug !== slug);
  const updated = new Date(doc.lastUpdated);
  const updatedLabel = Number.isNaN(updated.getTime())
    ? ""
    : updated.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Newsroom", href: "/news" },
          { name: doc.title, href: `/doc/${slug}` },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: doc.title,
          description: doc.seo?.metaDescription || doc.title,
          inLanguage: "en",
          datePublished: doc.lastUpdated,
          dateModified: doc._updatedAt || doc.lastUpdated,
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
            logo: { "@type": "ImageObject", url: COMPANY.logo },
          },
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": `${COMPANY.url}/doc/${slug}`,
          },
        }}
        id="article"
      />
      <div className="mx-auto max-w-3xl px-6 py-16">
        <FadeIn>
          <div className="page-header">
            <p className="label-uppercase mb-3">Investment Programme · Documentation</p>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-ink mb-4">
              {doc.title}
            </h1>
            {updatedLabel ? (
              <p className="font-sans text-xs uppercase tracking-widest text-muted-foreground">
                Last updated {updatedLabel}
              </p>
            ) : null}
          </div>
        </FadeIn>

        <hr className="my-8 border-hairline" />

        <FadeIn delay={0.1}>
          <div className="font-serif text-lg leading-relaxed">
            <PortableText value={doc.body} />
          </div>
        </FadeIn>

        <div className="mt-12 border border-border p-6">
          <p className="label-uppercase mb-2">Important legal notice</p>
          <p className="font-serif text-sm leading-relaxed text-muted-foreground">
            This document is general information about O4A&apos;s internal investment review
            process. It is not an offer or solicitation of securities, investment advice, or a
            promise to invest. Read the full{" "}
            <Link href="/legal#investment-terms" className="underline hover:text-gold">
              investment programme legal notice and disclaimers
            </Link>
            .
          </p>
        </div>

        <div className="mt-10 border-t border-hairline pt-6">
          <p className="label-uppercase mb-3">Related documents</p>
          <ul className="space-y-2 font-serif text-base">
            {otherDocs.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/doc/${item.slug}`}
                  className="text-ink underline underline-offset-2 hover:text-gold transition-colors"
                >
                  {item.title}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={ANNOUNCEMENT.href}
                className="text-ink underline underline-offset-2 hover:text-gold transition-colors"
              >
                Announcement: {ANNOUNCEMENT.title}
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}

import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { buildMetadata, BreadcrumbSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Legal, Privacy & Investment Disclaimers",
  description:
    "Privacy policy, terms of service, data protection, and investment programme legal notices for O4A Innovations.",
  path: "/legal",
});

const EFFECTIVE = "Effective: 23 December 2026";

const sections = [
  {
    id: "privacy",
    title: "Privacy Policy",
    effective: EFFECTIVE,
    content: `O4A Innovations ("O4A", "we", "us", or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit www.o4ainnovations.com.

We collect only the information you voluntarily provide through our contact form (name, email address, inquiry category, optional subject, and message). We use that information solely to respond to your inquiry, manage our relationship with you, and maintain appropriate business records.

Contact form submissions are stored in our Sanity content management system and accessed only by authorised O4A personnel. We use Google Analytics to understand aggregate website traffic; Google Analytics may set cookies and process usage data as described in our Cookie Policy. We do not sell your personal data.

We retain inquiry information only for as long as necessary to respond and meet legal or operational requirements. You may request access to, correction of, or deletion of your personal data by contacting us through the contact form and selecting the Legal & Compliance category.`,
  },
  {
    id: "terms",
    title: "Terms of Service",
    effective: EFFECTIVE,
    content: `By accessing and using www.o4ainnovations.com, you accept and agree to be bound by these Terms of Service. If you do not agree, you must not use this website.

This website and its content are owned by O4A Innovations or its licensors. All content, trademarks, logos, and intellectual property displayed are the property of O4A or their respective owners. You may not copy, reproduce, or redistribute material from this website without prior written permission, except for normal browsing and sharing links.

The information on this website is provided for general informational purposes only. It does not constitute an offer, solicitation, or professional advice, and must not be relied upon as legal, tax, accounting, or investment advice. O4A makes no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, or availability of the website or the information on it.

To the fullest extent permitted by law, O4A shall not be liable for any loss or damage arising from the use of this website. Links to external websites are provided for convenience only; O4A does not endorse or assume responsibility for third-party content or practices.

These Terms are governed by the laws of the Federal Republic of Nigeria, and the courts of Nigeria shall have jurisdiction over any dispute, without prejudice to any mandatory consumer protections that may apply. We may update these Terms from time to time by posting a revised version on this page.`,
  },
  {
    id: "cookies",
    title: "Cookie Policy",
    effective: EFFECTIVE,
    content: `Our website uses a small number of cookies and similar technologies. Google Analytics uses cookies to collect aggregated, usage-based information about how visitors use the site. We do not use advertising cookies or sell data collected through cookies.

You can control or delete cookies through your browser settings. Disabling cookies may affect some features or the accuracy of aggregate analytics, but the core informational pages of this website remain accessible.`,
  },
  {
    id: "gdpr",
    title: "Data Protection (NDPA & GDPR)",
    effective: EFFECTIVE,
    content: `O4A processes personal data in accordance with the Nigeria Data Protection Act 2023 (NDPA) and, where applicable to visitors in the European Economic Area, the General Data Protection Regulation (GDPR).

Depending on your location and interaction with us, you may have the right to:
• request access to your personal data;
• request correction of inaccurate or incomplete data;
• request deletion of your personal data;
• restrict or object to certain processing;
• request data portability; and
• withdraw consent where processing is based on consent.

To exercise any of these rights, contact us through the contact form and select the Legal & Compliance category. We may need to verify your identity before acting on a request and will respond within the timeframe required by applicable law.`,
  },
  {
    id: "investment-terms",
    title: "Investment Programme — Legal Notice & Disclaimers",
    effective: EFFECTIVE,
    content: `Nothing on this website, in our newsroom, in our investment documentation, or in any communication from O4A is an offer, invitation, or solicitation to buy or sell securities, shares, debentures, units in a collective investment scheme, or any other financial instrument. Nothing on this website constitutes a prospectus, an advertisement for a public offer, or an invitation to the public to subscribe for securities.

O4A Innovations Ltd is a private limited liability company. We do not accept public deposits, do not operate a public investment fund, and do not manage third-party funds. We do not make public offers of securities. Any future offering of securities would be made only in compliance with applicable Nigerian law, including the Companies and Allied Matters Act 2020, the Investments and Securities Act 2025, and applicable rules of the Securities and Exchange Commission of Nigeria.

The O4A investment programme is an internal process through which O4A reviews proposals from founders, companies, and businesses seeking capital, partnership, or operational support. It is not an investment product or a public offering. Any funding, investment, partnership, or support is entirely at O4A's sole discretion, is subject to satisfactory due diligence, internal approvals, and definitive written agreements, and creates no obligation on O4A to invest, negotiate, or proceed.

We do not charge a fee to submit a proposal and we do not ask applicants for payment, bank details, or deposits. Do not send money or sensitive personal or financial data through our website or by email. Submitting a proposal or using this website does not create a partnership, agency, fiduciary, advisory, or other legal relationship between you and O4A, and does not make you an investor, shareholder, or security holder of O4A.

Information about the programme, eligibility criteria, and documentation is provided for general guidance only. Eligibility does not guarantee funding. Any discussion is confidential and subject to written agreement. Nothing on this website is legal, tax, accounting, or investment advice; you should obtain independent professional advice before making any decision.

For software businesses and products, O4A considers opportunities globally. For non-software and general venture investments, O4A's current focus is Nigeria and Nigerian-focused businesses. These Terms and any investment-related communication are governed by the laws of the Federal Republic of Nigeria.`,
  },
  {
    id: "whistleblower",
    title: "Whistleblower Policy",
    effective: EFFECTIVE,
    content: `O4A is committed to maintaining the highest standards of ethical conduct and integrity. We encourage employees, partners, and stakeholders to report any suspected violations of law, regulation, or company policy.

Reports can be made confidentially and, where legally permitted, anonymously. O4A prohibits retaliation against any individual who reports concerns in good faith.

To report a concern, contact us through the contact form and select the Legal & Compliance category.`,
  },
];

export default function LegalPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Legal & Governance", href: "/legal" }]} />
      <div className="mx-auto max-w-3xl px-6 py-16">
      <ScrollReveal>
        <div className="page-header">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-ink">
            Legal &amp; Governance
          </h1>
          <p className="font-serif text-lg text-muted-foreground mt-4 leading-relaxed">
            Our legal policies, terms, data protection commitments, and investment programme disclaimers.
          </p>
        </div>
      </ScrollReveal>

      <nav className="mb-12 border border-border p-6">
        <h4 className="font-heading text-lg font-bold text-ink mb-3">
          On this page
        </h4>
        <ul className="space-y-1">
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className="nav-link text-xs text-ink hover:text-gold transition-colors"
              >
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="space-y-16">
        {sections.map((s) => (
          <ScrollReveal key={s.id}>
            <section id={s.id}>
              <h2 className="font-heading text-2xl font-bold text-ink mb-2 border-b border-hairline pb-3">
                {s.title}
              </h2>
              <p className="label-uppercase mb-4">{s.effective}</p>
              <div className="font-serif text-lg leading-relaxed whitespace-pre-line">
                {s.content}
              </div>
            </section>
          </ScrollReveal>
        ))}
      </div>
    </div>
    </>
  );
}

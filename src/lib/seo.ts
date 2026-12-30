import type { FileRoutesByTo } from "@/routeTree.gen";

// TODO: replace with your real details
export const SITE = {
  name: "Practic Legal",
  url: "https://www.practiclegal.com", // no trailing slash
  image: "/og-image.jpg", // 1200x630, placed in /public
  locale: "en_IN",
  phone: "+91-85888-36030",
  city: "Delhi",
};

type Path = Exclude<keyof FileRoutesByTo, "/sitemap.xml">;
type Page = [title: string, description: string];


// TypeScript reports an error if a route is missing here
const PAGES: Record<Path, Page> = {
  "/": ["Law Firm in Delhi", "Legal services in civil, criminal, matrimonial, intellectual property and cheque bounce matters in Delhi."],
  "/about": ["About Us", "Learn about our firm, our approach and our areas of practice."],
  "/contact": ["Contact Us", "Get in touch with our office in Delhi about your legal matter."],

  "/practice/civil-litigation": ["Civil Litigation", "Representation in property, recovery, tenancy, succession and other civil disputes."],
  "/practice/civil-litigation/builder-buyer-disputes": ["Builder Buyer Disputes", "Legal help with delayed possession, refunds and builder agreement disputes."],
  "/practice/civil-litigation/insurance-claims": ["Insurance Claim Disputes", "Legal assistance with rejected, delayed or underpaid insurance claims."],
  "/practice/civil-litigation/landlord-tenant": ["Landlord Tenant Disputes", "Advice and representation on eviction, rent and lease disputes."],
  "/practice/civil-litigation/mcd-tribunal-matters": ["MCD Tribunal Matters", "Representation in sealing, demolition and other MCD tribunal matters."],
  "/practice/civil-litigation/probate-of-will": ["Probate of Will", "Assistance with filing and contesting probate petitions."],
  "/practice/civil-litigation/property-disputes": ["Property Disputes", "Representation in title, partition, possession and injunction matters."],
  "/practice/civil-litigation/public-nuisance-litigation": ["Public Nuisance Litigation", "Legal remedies against public nuisance affecting residents and communities."],
  "/practice/civil-litigation/recovery-suits": ["Recovery Suits", "Legal action for recovery of money and outstanding dues."],
  "/practice/civil-litigation/rwa-election-matters": ["RWA Election Matters", "Legal advice on RWA elections, governance and related disputes."],
  "/practice/civil-litigation/succession-certificate": ["Succession Certificate", "Help with applying for a succession certificate for debts and securities."],

  "/practice/criminal-matters": ["Criminal Matters", "Representation in bail, trials, appeals and other criminal proceedings."],
  "/practice/criminal-matters/bail-and-anticipatory": ["Bail and Anticipatory Bail", "Legal representation in regular and anticipatory bail applications."],
  "/practice/criminal-matters/crimes-against-women": ["Crimes Against Women", "Legal representation in cases involving offences against women."],
  "/practice/criminal-matters/criminal-appeals": ["Criminal Appeals", "Appeals and revisions against criminal court orders and convictions."],
  "/practice/criminal-matters/cyber-crimes-legal-representation": ["Cyber Crime Cases", "Representation in online fraud, data misuse and other cyber offences."],
  "/practice/criminal-matters/economic-offences": ["Economic Offences", "Representation in financial fraud and other economic offence cases."],
  "/practice/criminal-matters/offences-against-the-human-body": ["Offences Against the Human Body", "Representation in hurt, assault and other offences against persons."],
  "/practice/criminal-matters/offences-against-property": ["Offences Against Property", "Representation in theft, cheating, breach of trust and related cases."],
  "/practice/criminal-matters/white-collar-crimes": ["White Collar Crimes", "Legal representation in corporate and white collar crime cases."],

  "/practice/intellectual-property-rights": ["Intellectual Property Rights", "Services for trademarks, patents and intellectual property protection."],
  "/practice/intellectual-property-rights/intellectual-property": ["Intellectual Property Protection", "Guidance on protecting and enforcing your intellectual property."],
  "/practice/intellectual-property-rights/patent-registration": ["Patent Registration", "Assistance with patent search, drafting, filing and prosecution."],
  "/practice/intellectual-property-rights/trademark-registration": ["Trademark Registration", "Assistance with trademark search, filing, objections and opposition."],

  "/practice/matrimonial-matters": ["Matrimonial Matters", "Representation in divorce, custody, maintenance and related family matters."],
  "/practice/matrimonial-matters/child-custody": ["Child Custody", "Legal help with child custody, guardianship and visitation."],
  "/practice/matrimonial-matters/divorce-and-mutual-consent": ["Divorce and Mutual Consent", "Representation in contested and mutual consent divorce."],
  "/practice/matrimonial-matters/domestic-violence": ["Domestic Violence Cases", "Legal assistance with protection, residence and relief orders."],
  "/practice/matrimonial-matters/maintenance-and-alimony": ["Maintenance and Alimony", "Advice and representation on maintenance and alimony claims."],
  "/practice/matrimonial-matters/nullity-of-marriage": ["Nullity of Marriage", "Representation in petitions for annulment of void and voidable marriages."],
  "/practice/matrimonial-matters/restitution-of-conjugal-rights": ["Restitution of Conjugal Rights", "Legal representation in restitution of conjugal rights petitions."],

  "/practice/ni-act": ["Cheque Bounce (NI Act)", "Representation in cheque dishonour cases under Section 138 of the NI Act."],
};

export function seo(path: Path) {
  const [pageTitle, description] = PAGES[path];
  const title = `${pageTitle} | ${SITE.name}`;
  const url = `${SITE.url}${path}`;
  const image = `${SITE.url}${SITE.image}`;

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: SITE.name },
      { property: "og:locale", content: SITE.locale },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts:
      path === "/"
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "LegalService",
                name: SITE.name,
                url: SITE.url,
                image,
                telephone: SITE.phone,
                address: { "@type": "PostalAddress", addressLocality: SITE.city, addressCountry: "IN" },
              }),
            },
          ]
        : [],
  };
}

export function sitemapXml() {
  const urls = Object.keys(PAGES)
    .map((path) => `<url><loc>${SITE.url}${path}</loc></url>`)
    .join("");
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;
}
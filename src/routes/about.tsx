import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import Reveal from "@/components/Reveal";
import { Stagger, StaggerItem } from "@/components/Stagger";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => seo("/about"),
  component: About,
});

/* Same side padding as the header, so every section lines up with the logo */
const container = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 xl:px-10";
const columns = "grid gap-8 lg:grid-cols-2 lg:gap-16";
const copy = "space-y-5 text-justify hyphens-auto text-base leading-relaxed text-muted-foreground";

/* To add another advocate, copy this object and change the details */
const team = [
  {
    name: "Ajit Singh",
    role: "Founder & Principal Advocate",
    photo: "", // e.g. "/team/ajit-singh.jpg" (file goes in public/team/)
    credentials: ["B.A. LL.B. (Hons.)", "Enrolled in 2010", "Bar Council of Delhi"],
    intro: [
      "Ajit Singh is the Founder and Principal Advocate of PracticLegal, with over 16 years of experience in litigation. A graduate of Guru Gobind Singh Indraprastha University, Delhi, he commenced his legal practice in 2010.",
    ],
    civilIntro: "His principal area of practice is civil litigation, encompassing:",
    civilMatters: [
      "Property and title disputes",
      "Partition suits",
      "Suits for declaration, possession and injunction",
      "Specific performance",
      "Recovery proceedings",
      "Landlord–tenant disputes",
      "Probate and succession matters",
      "Contractual disputes",
    ],
    sections: [
      {
        title: "Criminal Litigation",
        body: "His criminal litigation practice includes conducting substantive criminal trials involving penal offences, alongside bail proceedings and prosecutions under the Negotiable Instruments Act.",
      },
      {
        title: "Trial Advocacy",
        body: "Trial advocacy forms the cornerstone of his practice, with particular emphasis on the formulation of pleadings, identification of evidentiary issues, examination and cross-examination of witnesses, appreciation of evidence and presentation of legal arguments.",
      },
      {
        title: "Other Experience",
        body: "His professional experience also extends to consumer disputes, matrimonial litigation, service matters and proceedings before the Debt Recovery Tribunal. He has handled legal matters for corporate entities, including Hero FinCorp and Shyam Spectra.",
      },
      {
        title: "Courts",
        body: "He primarily practises before the District Courts in Delhi and the High Court of Delhi.",
      },
    ],
    philosophy:
      "His professional philosophy is grounded in diligent representation and the effective application of law as an instrument for securing meaningful relief for his clients.",
  },
  {
    name: "Abhinav Kumar",
    role: "Principal Advocate",
    photo: "", // e.g. "/team/abhinav-kumar.jpg" (file goes in public/team/)
    credentials: ["Advocate", "LL.B., University of Delhi (2011)"],
    intro: [
      "Abhinav Kumar is a Delhi-based advocate with over a decade and a half of legal experience across litigation, dispute resolution, and advisory work. A 2011 graduate of the Faculty of Law, University of Delhi, his core practice focuses on Criminal Law, Arbitration, and Section 138 (Negotiable Instruments Act) matters.",
    ],
    civilIntro: "Core areas of practice include:",
    civilMatters: [
      "Criminal Law & Litigation",
      "Domestic & Commercial Arbitration",
      "Section 138 NI Act (Cheque Bounce) Matters",
      "Legal Drafting, Notices & Advisory (including RWA Bye-Laws & MoUs)",
    ],
    sections: [
      {
        title: "Advisory Work",
        body: "In addition to courtroom representation, Abhinav advises individuals and resident welfare associations on legal notices, constitutional bye-laws, and compliance documentation.",
      },
    ],
    philosophy:
      "Known for a pragmatic, thorough, and clear-headed approach, he emphasizes practical dispute resolution and precise drafting to protect his clients' interests.",
  },
  {
    name: "Gaurav Kajla",
    role: "Principal Advocate",
    photo: "", // e.g. "/team/gaurav-kajla.jpg" (file goes in public/team/)
    credentials: ["B.Com.", "LL.B.", "Enrolled in 2008", "Bar Council of Delhi"],
    intro: [
      "Gaurav Kajla holds a Bachelor’s degree in Commerce from the University of Delhi and a law degree from Chaudhary Charan Singh University, Meerut. Enrolled with the Bar Council of Delhi in 2008, he has extensive experience in banking, commercial and recovery matters.",
    ],
    civilIntro: "His practice primarily encompasses:",
    civilMatters: [
      "Commercial litigation",
      "Debt recovery proceedings",
      "Representation before Debt Recovery Tribunals (DRTs)",
      "Advisory on banking transactions and regulatory compliance",
      "Property due diligence and title verification",
      "Scrutiny of property documents and title search reports",
      "Legal opinions on the enforceability of securities",
    ],
    sections: [
      {
        title: "Empanelments",
        body: "He is empanelled as an advocate with the Bank of Maharashtra and Punjab National Bank.",
      },
      {
        title: "Background",
        body: "His academic foundation in commerce complements his legal practice, bringing a broader understanding of the financial and commercial considerations underlying transactions and disputes.",
      },
    ],
    philosophy: "",
  },
  {
    name: "Mukesh Hooda",
    role: "Associate Advocate",
    photo: "", // e.g. "/team/mukesh-hooda.jpg" (file goes in public/team/)
    credentials: ["B.Com.", "LL.B.", "Practising since 2018"],
    intro: [
      "Mukesh Hooda holds a Bachelor’s degree in Commerce from the University of Delhi and a law degree from Chaudhary Charan Singh University, Meerut. He commenced his legal practice in 2018, with a primary focus on matrimonial and family law.",
    ],
    civilIntro: "His matrimonial and family law practice encompasses:",
    civilMatters: [
      "Divorce proceedings by mutual consent",
      "Contested divorce petitions",
      "Maintenance and alimony claims",
      "Child custody and visitation rights",
      "Proceedings under the Protection of Women from Domestic Violence Act, 2005",
    ],
    sections: [
      {
        title: "Mediation & Settlements",
        body: "He also assists parties in resolving matrimonial disputes through mediation and negotiated settlements, including the formulation of settlement terms concerning financial arrangements, custody and other ancillary matrimonial issues.",
      },
    ],
    philosophy:
      "Recognising the sensitive and personal nature of family disputes, his approach places emphasis on understanding the circumstances of each matter, safeguarding individual rights and exploring the possibility of amicable resolution wherever appropriate.",
  },
  {
    name: "Amit Kumar Rawat",
    role: "Associate Advocate",
    photo: "", // e.g. "/team/amit-kumar-rawat.jpg" (file goes in public/team/)
    credentials: ["LL.B.", "LL.M.", "Practising since 2010"],
    intro: [
      "Amit Kumar Rawat obtained his Bachelor’s and Master’s degrees in Law from Jiwaji University, Gwalior. He commenced his legal practice in 2010 with the State Bar Council of Madhya Pradesh and subsequently transferred his enrolment to the Bar Council of Delhi in 2019.",
    ],
    civilIntro: "His practice primarily encompasses:",
    civilMatters: [
      "Civil litigation and civil recovery",
      "Enforcement of monetary claims",
      "Matrimonial matters",
      "Motor accident compensation claims (MACT)",
      "Proceedings under the Negotiable Instruments Act, 1881 (cheque dishonour)",
    ],
    sections: [
      {
        title: "Tribunals & Corporate Work",
        body: "His practice extends to representation before Motor Accident Claims Tribunals (MACT) in matters relating to compensation arising out of motor vehicle accidents. He is currently handling civil recovery matters for Shyam Spectra involving the recovery of outstanding commercial dues through civil proceedings.",
      },
    ],
    philosophy: "",
  },
  {
    name: "Lalit Maini",
    role: "Associate Advocate",
    photo: "", // e.g. "/team/lalit-maini.jpg" (file goes in public/team/)
    credentials: ["B.Com.", "PG Diploma in Journalism", "M.A. (Social Work)", "LL.B."],
    intro: [
      "Lalit Maini holds a Bachelor’s degree in Commerce from the University of Delhi, a Postgraduate Diploma in Journalism from YMCA and a Master’s degree in Social Work from Calorx Teachers’ University. He obtained his law degree from Chaudhary Charan Singh University, Meerut.",
    ],
    civilIntro: "His practice primarily encompasses:",
    civilMatters: [
      "Contested and mutual consent divorce proceedings",
      "Maintenance claims",
      "Restitution of conjugal rights",
      "Child custody and visitation disputes",
      "Proceedings under the Protection of Women from Domestic Violence Act, 2005",
      "Civil recovery suits and injunction proceedings",
      "Proceedings under the Negotiable Instruments Act, 1881 (cheque dishonour)",
    ],
    sections: [
      {
        title: "Mediation & Perspective",
        body: "He also assists in the resolution of matrimonial disputes through mediation and negotiated settlements. His academic background in journalism and social work brings an interdisciplinary perspective to legal practice, particularly in understanding the social and interpersonal dimensions of matrimonial disputes.",
      },
    ],
    philosophy: "",
  },
];

function About() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <PageHero />
      <Story />
      <Culture />
      <Team />
      <CTA />
      <SiteFooter />
    </div>
  );
}

function PageHero() {
  return (
    <section className="relative overflow-hidden bg-[var(--ink)] text-[var(--ink-foreground)]">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, oklch(0.66 0.135 55 / 0.35), transparent 50%), radial-gradient(circle at 80% 70%, oklch(0.4 0.05 60 / 0.4), transparent 55%)",
        }}
      />
      <Stagger className={`relative py-16 md:py-28 ${container}`}>
        <StaggerItem>
          <h1 className="font-display text-3xl font-extrabold uppercase leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
            About PracticLegal
          </h1>
        </StaggerItem>
        <StaggerItem>
          <p className="mt-8 max-w-2xl text-justify hyphens-auto text-base leading-relaxed text-[var(--ink-foreground)]/75 sm:text-lg">
            We started PracticLegal with a simple belief: lawyers do better work when they share
            what they know, hear different points of view and learn from one another’s experience.
          </p>
        </StaggerItem>
      </Stagger>
    </section>
  );
}

function Story() {
  return (
    <section className={`overflow-x-clip py-16 md:py-24 ${container}`}>
      <div className={`${columns} lg:items-stretch`}>
        <Reveal direction="left">
          <p className="eyebrow">Who We Are</p>
          <h2 className="section-title mt-3 text-3xl md:text-4xl">Different Strengths, One Team</h2>
          <span className="mt-4 block h-1 w-16 bg-primary" />
          <Stagger className={`mt-8 ${copy}`}>
            <StaggerItem>
              <p>
                Our lawyers come from different backgrounds and work in different areas of law. That
                mix matters to us. What one person knows well often helps the rest of us see a
                problem more clearly.
              </p>
            </StaggerItem>
            <StaggerItem>
              <p>
                Legal problems rarely fit neatly into one box. A property dispute can raise family,
                criminal or commercial questions too, so we talk matters through and look at them
                from more than one side.
              </p>
            </StaggerItem>
          </Stagger>
        </Reveal>
        <Reveal direction="right">
          <div className="h-full min-h-72 w-full rounded-sm bg-gradient-to-br from-muted to-secondary shadow-lg" />
        </Reveal>
      </div>
    </section>
  );
}

function Culture() {
  return (
    <section className="bg-secondary/50 py-16 md:py-24">
      <div className={`${columns} ${container}`}>
        <Reveal>
          <p className="eyebrow">How we work</p>
          <h2 className="section-title mt-3 text-3xl md:text-4xl">Our Working Culture</h2>
          <span className="mt-4 block h-1 w-16 bg-primary" />
        </Reveal>
        <Stagger className={copy}>
          <StaggerItem>
            <p>
              We like open conversations. People are encouraged to ask questions, disagree politely
              and think for themselves. When a matter touches several branches of law, we bring
              those views to the same table.
            </p>
          </StaggerItem>
          <StaggerItem>
            <p>
              We also never really stop studying. Reading, legal research and mentoring are part of
              everyday work here, because the law keeps changing and we need to keep up with it.
            </p>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}

function Team() {
  return (
    <section className={`overflow-x-clip py-16 md:py-24 ${container}`}>
      <div className={columns}>
        <Reveal>
          <p className="eyebrow">The people</p>
          <h2 className="section-title mt-3 text-3xl md:text-4xl">Our Team</h2>
          <span className="mt-4 block h-1 w-16 bg-primary" />
        </Reveal>
        <Stagger className={copy}>
          <StaggerItem>
            <p>
              Our team includes advocates at different stages of their careers, some with more than
              15 years in the legal profession.
            </p>
          </StaggerItem>
          <StaggerItem>
            <p>
              Senior advocates bring their courtroom experience. Younger colleagues bring current
              research and a fresh way of looking at things. We work side by side, and everyone adds
              something to what the firm knows and how it works.
            </p>
          </StaggerItem>
        </Stagger>
      </div>

      <div className="mt-12 divide-y divide-border border-y border-border">
        {team.map((member) => (
          <article key={member.name} className="grid gap-10 py-12 lg:grid-cols-12 lg:gap-16">
            {/* Photo and name: stays in view on desktop while the bio scrolls */}
            <div className="lg:col-span-4">
              <div className="mx-auto max-w-sm lg:sticky lg:top-24">
                <Reveal direction="left">
                  {member.photo ? (
                    <img
                      src={member.photo}
                      alt={member.name}
                      className="aspect-[3/4] w-full rounded-sm object-cover shadow-lg"
                    />
                  ) : (
                    <div className="aspect-[3/4] w-full rounded-sm bg-gradient-to-br from-muted to-border shadow-lg" />
                  )}
                  <h3 className="mt-6 font-display text-2xl font-bold uppercase tracking-wide">
                    {member.name}
                  </h3>
                  <p className="mt-2 text-xs uppercase tracking-widest text-primary">
                    {member.role}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {member.credentials.map((item) => (
                      <li
                        key={item}
                        className="rounded-sm border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </div>

            {/* Bio */}
            <div className="space-y-10 text-base leading-relaxed text-muted-foreground lg:col-span-8">
              <Reveal>
                <div className="space-y-4 hyphens-auto text-justify text-lg">
                  {member.intro.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </div>
              </Reveal>

              <div>
                <Reveal>
                  <h4 className="font-display text-lg font-bold uppercase text-foreground">
                    Civil Litigation
                  </h4>
                  <p className="mt-3">{member.civilIntro}</p>
                </Reveal>
                <Stagger className="mt-5 grid gap-x-10 gap-y-3 sm:grid-cols-2">
                  {member.civilMatters.map((item) => (
                    <StaggerItem key={item}>
                      <div className="flex items-start gap-3">
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />
                        <p>{item}</p>
                      </div>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>

              {member.sections.map((section) => (
                <Reveal key={section.title}>
                  <h4 className="font-display text-lg font-bold uppercase text-foreground">
                    {section.title}
                  </h4>
                  <p className="mt-3 hyphens-auto text-justify">{section.body}</p>
                </Reveal>
              ))}

              <Reveal>
                <blockquote className="border-l-4 border-primary bg-secondary/50 p-6 text-lg text-foreground">
                  {member.philosophy}
                </blockquote>
              </Reveal>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="bg-secondary/50 py-14 md:py-20">
      <div className={`${columns} ${container}`}>
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h2 className="section-title mt-3 text-3xl md:text-4xl">Have a question for us?</h2>
          <span className="mt-4 block h-1 w-16 bg-primary" />
        </Reveal>
        <Reveal delay={0.15}>
          <p className="text-justify hyphens-auto text-base leading-relaxed text-muted-foreground">
            If you would like to know more about the firm or our areas of practice, please write to
            us.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center rounded-sm bg-primary px-7 py-3 text-sm font-semibold uppercase tracking-widest text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            Contact Us
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

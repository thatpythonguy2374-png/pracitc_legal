import { o as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react, t as QueryClientProvider } from "../_libs/react+tanstack__react-query.mjs";
import { c as HeadContent, d as createRouter, f as Outlet, g as Link, h as createRootRouteWithContext, m as createFileRoute, p as lazyRouteComponent, s as Scripts, v as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as AnimatePresence, t as motion } from "../_libs/framer-motion.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-CqDnsL9A.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function DisclaimerModal() {
	const [open, setOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const lastSeen = localStorage.getItem("disclaimerTime");
		if (!lastSeen || Date.now() - lastSeen > 1440 * 60 * 1e3) setTimeout(() => setOpen(true), 400);
	}, []);
	const handleAccept = () => {
		localStorage.setItem("disclaimerTime", Date.now());
		setOpen(false);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		className: "fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]",
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 }
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		className: "fixed inset-0 z-[100] flex items-center justify-center px-3 py-4 sm:px-4",
		initial: {
			opacity: 0,
			scale: .95,
			y: 40
		},
		animate: {
			opacity: 1,
			scale: 1,
			y: 0
		},
		exit: {
			opacity: 0,
			scale: .95,
			y: 40
		},
		transition: { duration: .4 },
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex max-h-[90svh] w-full max-w-xl flex-col bg-[var(--ink)] border border-white/10 p-5 shadow-xl rounded-md sm:p-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg sm:text-xl font-bold mb-4 text-white",
					children: "Disclaimer"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-h-0 flex-1 text-white/70 text-sm leading-relaxed text-justify space-y-4 overflow-y-auto overscroll-contain pr-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "In accordance with the rules and regulations prescribed by the Bar Council of India, advocates and law firms are prohibited from soliciting work or advertising their services." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "By accessing this website, you acknowledge and confirm that:" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
							className: "list-decimal pl-5 space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "You are accessing this website voluntarily and solely for the purpose of obtaining information about our practice, areas of expertise, and legal services." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Neither this website nor any of its contents constitutes an advertisement, solicitation, invitation, inducement, or personal communication intended to attract clients or legal work." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "No lawyer, partner, associate, employee, or representative of this firm has approached, contacted, or otherwise encouraged you to visit this website for the purpose of seeking legal services." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Any information made available on this website is provided exclusively for general informational purposes and should not be construed as legal advice." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Your use of this website, including any communication through it, does not create an advocate-client, attorney-client, or fiduciary relationship between you and the firm." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Any materials, documents, publications, or resources downloaded from this website are obtained at your own discretion and initiative." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "While reasonable efforts are made to ensure the accuracy and currency of the information provided, we do not warrant its completeness, reliability, or suitability for any specific purpose." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "We shall not be responsible for any loss, damage, or consequences arising from reliance upon the information contained on this website." })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "pt-2",
							children: [
								"By clicking ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-white font-medium",
									children: "\"I Agree\""
								}),
								" or continuing to access this website, you confirm that you have read, understood, and accepted the terms of this disclaimer."
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-5 flex shrink-0 justify-end sm:mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: handleAccept,
						className: "w-full bg-primary text-primary-foreground px-5 py-3 text-sm hover:opacity-90 transition sm:w-auto sm:py-2",
						children: "I Agree"
					})
				})
			]
		})
	})] }) });
}
var favicon_default = "/assets/favicon-CR_XVz6Q.ico";
var favicon_32x32_default = "/assets/favicon-32x32-CJk8-pV2.png";
var apple_touch_icon_default = "/assets/apple-touch-icon-CBmZ8rDg.png";
var styles_default = "/assets/styles-4yOkWQdK.css";
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$35 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Practic Legal — Full-Service Law Firm" },
			{
				name: "description",
				content: "Practic Legal is a full-service law firm delivering strategic legal counsel across corporate, finance, disputes, and ESG practice areas."
			},
			{
				name: "author",
				content: "Practic Legal"
			},
			{
				property: "og:title",
				content: "Practic Legal — Full-Service Law Firm"
			},
			{
				property: "og:description",
				content: "Strategic legal counsel across corporate, finance, disputes, and ESG practice areas."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				property: "og:image",
				content: "https://yourdomain.com/og-image.png"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&family=Inter:wght@400;500;600&display=swap"
			},
			{
				rel: "icon",
				href: favicon_default,
				sizes: "any"
			},
			{
				rel: "icon",
				type: "image/png",
				sizes: "32x32",
				href: favicon_32x32_default
			},
			{
				rel: "apple-touch-icon",
				sizes: "180x180",
				href: apple_touch_icon_default
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DisclaimerModal, {}),
			children,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$35.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
	});
}
var SITE = {
	name: "Practic Legal",
	url: "https://www.practiclegal.com",
	image: "/og-image.jpg",
	locale: "en_IN",
	phone: "+91-85888-36030",
	city: "Delhi"
};
var PAGES = {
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
	"/practice/ni-act": ["Cheque Bounce (NI Act)", "Representation in cheque dishonour cases under Section 138 of the NI Act."]
};
function seo(path) {
	const [pageTitle, description] = PAGES[path];
	const title = `${pageTitle} | ${SITE.name}`;
	const url = `${SITE.url}${path}`;
	const image = `${SITE.url}${SITE.image}`;
	return {
		meta: [
			{ title },
			{
				name: "description",
				content: description
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				property: "og:site_name",
				content: SITE.name
			},
			{
				property: "og:locale",
				content: SITE.locale
			},
			{
				property: "og:title",
				content: title
			},
			{
				property: "og:description",
				content: description
			},
			{
				property: "og:url",
				content: url
			},
			{
				property: "og:image",
				content: image
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "canonical",
			href: url
		}],
		scripts: path === "/" ? [{
			type: "application/ld+json",
			children: JSON.stringify({
				"@context": "https://schema.org",
				"@type": "LegalService",
				name: SITE.name,
				url: SITE.url,
				image,
				telephone: SITE.phone,
				address: {
					"@type": "PostalAddress",
					addressLocality: SITE.city,
					addressCountry: "IN"
				}
			})
		}] : []
	};
}
var $$splitComponentImporter$34 = () => import("./routes-PwErhsj5.mjs");
var Route$34 = createFileRoute("/")({
	head: () => seo("/"),
	component: lazyRouteComponent($$splitComponentImporter$34, "component")
});
var $$splitComponentImporter$33 = () => import("./about-BIq7P_5X.mjs");
var Route$33 = createFileRoute("/about")({
	head: () => seo("/about"),
	component: lazyRouteComponent($$splitComponentImporter$33, "component")
});
var $$splitComponentImporter$32 = () => import("./contact-52mfVK3R.mjs");
var Route$32 = createFileRoute("/contact")({
	head: () => seo("/contact"),
	component: lazyRouteComponent($$splitComponentImporter$32, "component")
});
var $$splitComponentImporter$31 = () => import("./civil-litigation-CTpPdehQ.mjs");
var Route$31 = createFileRoute("/practice/civil-litigation/")({
	head: () => seo("/practice/civil-litigation"),
	component: lazyRouteComponent($$splitComponentImporter$31, "component")
});
var $$splitComponentImporter$30 = () => import("./builder-buyer-disputes-YRBNcC1W.mjs");
var Route$30 = createFileRoute("/practice/civil-litigation/builder-buyer-disputes")({
	head: () => seo("/practice/civil-litigation/builder-buyer-disputes"),
	component: lazyRouteComponent($$splitComponentImporter$30, "component")
});
var $$splitComponentImporter$29 = () => import("./insurance-claims-DQYk_3je.mjs");
var Route$29 = createFileRoute("/practice/civil-litigation/insurance-claims")({
	head: () => seo("/practice/civil-litigation/insurance-claims"),
	component: lazyRouteComponent($$splitComponentImporter$29, "component")
});
var $$splitComponentImporter$28 = () => import("./landlord-tenant-DkMvcmpY.mjs");
var Route$28 = createFileRoute("/practice/civil-litigation/landlord-tenant")({
	head: () => seo("/practice/civil-litigation/landlord-tenant"),
	component: lazyRouteComponent($$splitComponentImporter$28, "component")
});
var $$splitComponentImporter$27 = () => import("./mcd-tribunal-matters-DM1CPSeL.mjs");
var Route$27 = createFileRoute("/practice/civil-litigation/mcd-tribunal-matters")({
	head: () => seo("/practice/civil-litigation/mcd-tribunal-matters"),
	component: lazyRouteComponent($$splitComponentImporter$27, "component")
});
var $$splitComponentImporter$26 = () => import("./probate-of-will-Clvq-tmH.mjs");
var Route$26 = createFileRoute("/practice/civil-litigation/probate-of-will")({
	head: () => seo("/practice/civil-litigation/probate-of-will"),
	component: lazyRouteComponent($$splitComponentImporter$26, "component")
});
var $$splitComponentImporter$25 = () => import("./property-disputes-DmjVEKvi.mjs");
var Route$25 = createFileRoute("/practice/civil-litigation/property-disputes")({
	head: () => seo("/practice/civil-litigation/property-disputes"),
	component: lazyRouteComponent($$splitComponentImporter$25, "component")
});
var $$splitComponentImporter$24 = () => import("./public-nuisance-litigation-DeaHAs7B.mjs");
var Route$24 = createFileRoute("/practice/civil-litigation/public-nuisance-litigation")({
	head: () => seo("/practice/civil-litigation/public-nuisance-litigation"),
	component: lazyRouteComponent($$splitComponentImporter$24, "component")
});
var $$splitComponentImporter$23 = () => import("./recovery-suits-4FNFYPiQ.mjs");
var Route$23 = createFileRoute("/practice/civil-litigation/recovery-suits")({
	head: () => seo("/practice/civil-litigation/recovery-suits"),
	component: lazyRouteComponent($$splitComponentImporter$23, "component")
});
var $$splitComponentImporter$22 = () => import("./rwa-election-matters-nLa99In5.mjs");
var Route$22 = createFileRoute("/practice/civil-litigation/rwa-election-matters")({
	head: () => seo("/practice/civil-litigation/rwa-election-matters"),
	component: lazyRouteComponent($$splitComponentImporter$22, "component")
});
var $$splitComponentImporter$21 = () => import("./succession-certificate-DOPJWaLe.mjs");
var Route$21 = createFileRoute("/practice/civil-litigation/succession-certificate")({
	head: () => seo("/practice/civil-litigation/succession-certificate"),
	component: lazyRouteComponent($$splitComponentImporter$21, "component")
});
var $$splitComponentImporter$20 = () => import("./criminal-matters-Co3xHDLH.mjs");
var Route$20 = createFileRoute("/practice/criminal-matters/")({
	head: () => seo("/practice/criminal-matters"),
	component: lazyRouteComponent($$splitComponentImporter$20, "component")
});
var $$splitComponentImporter$19 = () => import("./bail-and-anticipatory-BPYGgV-S.mjs");
var Route$19 = createFileRoute("/practice/criminal-matters/bail-and-anticipatory")({
	head: () => seo("/practice/criminal-matters/bail-and-anticipatory"),
	component: lazyRouteComponent($$splitComponentImporter$19, "component")
});
var $$splitComponentImporter$18 = () => import("./crimes-against-women-DwE9iIdG.mjs");
var Route$18 = createFileRoute("/practice/criminal-matters/crimes-against-women")({
	head: () => seo("/practice/criminal-matters/crimes-against-women"),
	component: lazyRouteComponent($$splitComponentImporter$18, "component")
});
var $$splitComponentImporter$17 = () => import("./criminal-appeals-DJMHhMQT.mjs");
var Route$17 = createFileRoute("/practice/criminal-matters/criminal-appeals")({
	head: () => seo("/practice/criminal-matters/criminal-appeals"),
	component: lazyRouteComponent($$splitComponentImporter$17, "component")
});
var $$splitComponentImporter$16 = () => import("./cyber-crimes-legal-representation-Ceko_cS9.mjs");
var Route$16 = createFileRoute("/practice/criminal-matters/cyber-crimes-legal-representation")({
	head: () => seo("/practice/criminal-matters/cyber-crimes-legal-representation"),
	component: lazyRouteComponent($$splitComponentImporter$16, "component")
});
var $$splitComponentImporter$15 = () => import("./economic-offences-CK1HB3xW.mjs");
var Route$15 = createFileRoute("/practice/criminal-matters/economic-offences")({
	head: () => seo("/practice/criminal-matters/economic-offences"),
	component: lazyRouteComponent($$splitComponentImporter$15, "component")
});
var $$splitComponentImporter$14 = () => import("./offences-against-property-CGWNqlWO.mjs");
var Route$14 = createFileRoute("/practice/criminal-matters/offences-against-property")({
	head: () => seo("/practice/criminal-matters/offences-against-property"),
	component: lazyRouteComponent($$splitComponentImporter$14, "component")
});
var $$splitComponentImporter$13 = () => import("./offences-against-the-human-body-BeSn_mtD.mjs");
var Route$13 = createFileRoute("/practice/criminal-matters/offences-against-the-human-body")({
	head: () => seo("/practice/criminal-matters/offences-against-the-human-body"),
	component: lazyRouteComponent($$splitComponentImporter$13, "component")
});
var $$splitComponentImporter$12 = () => import("./white-collar-crimes-kfjZIh-c.mjs");
var Route$12 = createFileRoute("/practice/criminal-matters/white-collar-crimes")({
	head: () => seo("/practice/criminal-matters/white-collar-crimes"),
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
var $$splitComponentImporter$11 = () => import("./intellectual-property-rights-BJX92de8.mjs");
var Route$11 = createFileRoute("/practice/intellectual-property-rights/")({
	head: () => seo("/practice/intellectual-property-rights"),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("./intellectual-property-DfzY9xrN.mjs");
var Route$10 = createFileRoute("/practice/intellectual-property-rights/intellectual-property")({
	head: () => seo("/practice/intellectual-property-rights/intellectual-property"),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./patent-registration-DshWqrrw.mjs");
var Route$9 = createFileRoute("/practice/intellectual-property-rights/patent-registration")({
	head: () => seo("/practice/intellectual-property-rights/patent-registration"),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./trademark-registration-BONCMye2.mjs");
var Route$8 = createFileRoute("/practice/intellectual-property-rights/trademark-registration")({
	head: () => seo("/practice/intellectual-property-rights/trademark-registration"),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./matrimonial-matters-C4U_Wioi.mjs");
var Route$7 = createFileRoute("/practice/matrimonial-matters/")({
	head: () => seo("/practice/matrimonial-matters"),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./child-custody-D6DsZUMK.mjs");
var Route$6 = createFileRoute("/practice/matrimonial-matters/child-custody")({
	head: () => seo("/practice/matrimonial-matters/child-custody"),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./divorce-and-mutual-consent-Cj_UnRnU.mjs");
var Route$5 = createFileRoute("/practice/matrimonial-matters/divorce-and-mutual-consent")({
	head: () => seo("/practice/matrimonial-matters/divorce-and-mutual-consent"),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./domestic-violence-D0ZGPRTx.mjs");
var Route$4 = createFileRoute("/practice/matrimonial-matters/domestic-violence")({
	head: () => seo("/practice/matrimonial-matters/domestic-violence"),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./maintenance-and-alimony-_BFjTDP_.mjs");
var Route$3 = createFileRoute("/practice/matrimonial-matters/maintenance-and-alimony")({
	head: () => seo("/practice/matrimonial-matters/maintenance-and-alimony"),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./nullity-of-marriage-lT9ou7wd.mjs");
var Route$2 = createFileRoute("/practice/matrimonial-matters/nullity-of-marriage")({
	head: () => seo("/practice/matrimonial-matters/nullity-of-marriage"),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./restitution-of-conjugal-rights-QQy_xmrJ.mjs");
var Route$1 = createFileRoute("/practice/matrimonial-matters/restitution-of-conjugal-rights")({
	head: () => seo("/practice/matrimonial-matters/restitution-of-conjugal-rights"),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./ni-act-CLqXtGc0.mjs");
var Route = createFileRoute("/practice/ni-act/")({
	head: () => seo("/practice/ni-act"),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$34.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$35
});
var AboutRoute = Route$33.update({
	id: "/about",
	path: "/about",
	getParentRoute: () => Route$35
});
var ContactRoute = Route$32.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => Route$35
});
var PracticeCivilLitigationIndexRoute = Route$31.update({
	id: "/practice/civil-litigation/",
	path: "/practice/civil-litigation/",
	getParentRoute: () => Route$35
});
var PracticeCivilLitigationBuilderBuyerDisputesRoute = Route$30.update({
	id: "/practice/civil-litigation/builder-buyer-disputes",
	path: "/practice/civil-litigation/builder-buyer-disputes",
	getParentRoute: () => Route$35
});
var PracticeCivilLitigationInsuranceClaimsRoute = Route$29.update({
	id: "/practice/civil-litigation/insurance-claims",
	path: "/practice/civil-litigation/insurance-claims",
	getParentRoute: () => Route$35
});
var PracticeCivilLitigationLandlordTenantRoute = Route$28.update({
	id: "/practice/civil-litigation/landlord-tenant",
	path: "/practice/civil-litigation/landlord-tenant",
	getParentRoute: () => Route$35
});
var PracticeCivilLitigationMcdTribunalMattersRoute = Route$27.update({
	id: "/practice/civil-litigation/mcd-tribunal-matters",
	path: "/practice/civil-litigation/mcd-tribunal-matters",
	getParentRoute: () => Route$35
});
var PracticeCivilLitigationProbateOfWillRoute = Route$26.update({
	id: "/practice/civil-litigation/probate-of-will",
	path: "/practice/civil-litigation/probate-of-will",
	getParentRoute: () => Route$35
});
var PracticeCivilLitigationPropertyDisputesRoute = Route$25.update({
	id: "/practice/civil-litigation/property-disputes",
	path: "/practice/civil-litigation/property-disputes",
	getParentRoute: () => Route$35
});
var PracticeCivilLitigationPublicNuisanceLitigationRoute = Route$24.update({
	id: "/practice/civil-litigation/public-nuisance-litigation",
	path: "/practice/civil-litigation/public-nuisance-litigation",
	getParentRoute: () => Route$35
});
var PracticeCivilLitigationRecoverySuitsRoute = Route$23.update({
	id: "/practice/civil-litigation/recovery-suits",
	path: "/practice/civil-litigation/recovery-suits",
	getParentRoute: () => Route$35
});
var PracticeCivilLitigationRwaElectionMattersRoute = Route$22.update({
	id: "/practice/civil-litigation/rwa-election-matters",
	path: "/practice/civil-litigation/rwa-election-matters",
	getParentRoute: () => Route$35
});
var PracticeCivilLitigationSuccessionCertificateRoute = Route$21.update({
	id: "/practice/civil-litigation/succession-certificate",
	path: "/practice/civil-litigation/succession-certificate",
	getParentRoute: () => Route$35
});
var PracticeCriminalMattersIndexRoute = Route$20.update({
	id: "/practice/criminal-matters/",
	path: "/practice/criminal-matters/",
	getParentRoute: () => Route$35
});
var PracticeCriminalMattersBailAndAnticipatoryRoute = Route$19.update({
	id: "/practice/criminal-matters/bail-and-anticipatory",
	path: "/practice/criminal-matters/bail-and-anticipatory",
	getParentRoute: () => Route$35
});
var PracticeCriminalMattersCrimesAgainstWomenRoute = Route$18.update({
	id: "/practice/criminal-matters/crimes-against-women",
	path: "/practice/criminal-matters/crimes-against-women",
	getParentRoute: () => Route$35
});
var PracticeCriminalMattersCriminalAppealsRoute = Route$17.update({
	id: "/practice/criminal-matters/criminal-appeals",
	path: "/practice/criminal-matters/criminal-appeals",
	getParentRoute: () => Route$35
});
var PracticeCriminalMattersCyberCrimesLegalRepresentationRoute = Route$16.update({
	id: "/practice/criminal-matters/cyber-crimes-legal-representation",
	path: "/practice/criminal-matters/cyber-crimes-legal-representation",
	getParentRoute: () => Route$35
});
var PracticeCriminalMattersEconomicOffencesRoute = Route$15.update({
	id: "/practice/criminal-matters/economic-offences",
	path: "/practice/criminal-matters/economic-offences",
	getParentRoute: () => Route$35
});
var PracticeCriminalMattersOffencesAgainstPropertyRoute = Route$14.update({
	id: "/practice/criminal-matters/offences-against-property",
	path: "/practice/criminal-matters/offences-against-property",
	getParentRoute: () => Route$35
});
var PracticeCriminalMattersOffencesAgainstTheHumanBodyRoute = Route$13.update({
	id: "/practice/criminal-matters/offences-against-the-human-body",
	path: "/practice/criminal-matters/offences-against-the-human-body",
	getParentRoute: () => Route$35
});
var PracticeCriminalMattersWhiteCollarCrimesRoute = Route$12.update({
	id: "/practice/criminal-matters/white-collar-crimes",
	path: "/practice/criminal-matters/white-collar-crimes",
	getParentRoute: () => Route$35
});
var PracticeIntellectualPropertyRightsIndexRoute = Route$11.update({
	id: "/practice/intellectual-property-rights/",
	path: "/practice/intellectual-property-rights/",
	getParentRoute: () => Route$35
});
var PracticeIntellectualPropertyRightsIntellectualPropertyRoute = Route$10.update({
	id: "/practice/intellectual-property-rights/intellectual-property",
	path: "/practice/intellectual-property-rights/intellectual-property",
	getParentRoute: () => Route$35
});
var PracticeIntellectualPropertyRightsPatentRegistrationRoute = Route$9.update({
	id: "/practice/intellectual-property-rights/patent-registration",
	path: "/practice/intellectual-property-rights/patent-registration",
	getParentRoute: () => Route$35
});
var PracticeIntellectualPropertyRightsTrademarkRegistrationRoute = Route$8.update({
	id: "/practice/intellectual-property-rights/trademark-registration",
	path: "/practice/intellectual-property-rights/trademark-registration",
	getParentRoute: () => Route$35
});
var PracticeMatrimonialMattersIndexRoute = Route$7.update({
	id: "/practice/matrimonial-matters/",
	path: "/practice/matrimonial-matters/",
	getParentRoute: () => Route$35
});
var rootRouteChildren = {
	IndexRoute,
	AboutRoute,
	ContactRoute,
	PracticeCivilLitigationBuilderBuyerDisputesRoute,
	PracticeCivilLitigationInsuranceClaimsRoute,
	PracticeCivilLitigationLandlordTenantRoute,
	PracticeCivilLitigationMcdTribunalMattersRoute,
	PracticeCivilLitigationProbateOfWillRoute,
	PracticeCivilLitigationPropertyDisputesRoute,
	PracticeCivilLitigationPublicNuisanceLitigationRoute,
	PracticeCivilLitigationRecoverySuitsRoute,
	PracticeCivilLitigationRwaElectionMattersRoute,
	PracticeCivilLitigationSuccessionCertificateRoute,
	PracticeCriminalMattersBailAndAnticipatoryRoute,
	PracticeCriminalMattersCrimesAgainstWomenRoute,
	PracticeCriminalMattersCriminalAppealsRoute,
	PracticeCriminalMattersCyberCrimesLegalRepresentationRoute,
	PracticeCriminalMattersEconomicOffencesRoute,
	PracticeCriminalMattersOffencesAgainstPropertyRoute,
	PracticeCriminalMattersOffencesAgainstTheHumanBodyRoute,
	PracticeCriminalMattersWhiteCollarCrimesRoute,
	PracticeIntellectualPropertyRightsIntellectualPropertyRoute,
	PracticeIntellectualPropertyRightsPatentRegistrationRoute,
	PracticeIntellectualPropertyRightsTrademarkRegistrationRoute,
	PracticeMatrimonialMattersChildCustodyRoute: Route$6.update({
		id: "/practice/matrimonial-matters/child-custody",
		path: "/practice/matrimonial-matters/child-custody",
		getParentRoute: () => Route$35
	}),
	PracticeMatrimonialMattersDivorceAndMutualConsentRoute: Route$5.update({
		id: "/practice/matrimonial-matters/divorce-and-mutual-consent",
		path: "/practice/matrimonial-matters/divorce-and-mutual-consent",
		getParentRoute: () => Route$35
	}),
	PracticeMatrimonialMattersDomesticViolenceRoute: Route$4.update({
		id: "/practice/matrimonial-matters/domestic-violence",
		path: "/practice/matrimonial-matters/domestic-violence",
		getParentRoute: () => Route$35
	}),
	PracticeMatrimonialMattersMaintenanceAndAlimonyRoute: Route$3.update({
		id: "/practice/matrimonial-matters/maintenance-and-alimony",
		path: "/practice/matrimonial-matters/maintenance-and-alimony",
		getParentRoute: () => Route$35
	}),
	PracticeMatrimonialMattersNullityOfMarriageRoute: Route$2.update({
		id: "/practice/matrimonial-matters/nullity-of-marriage",
		path: "/practice/matrimonial-matters/nullity-of-marriage",
		getParentRoute: () => Route$35
	}),
	PracticeMatrimonialMattersRestitutionOfConjugalRightsRoute: Route$1.update({
		id: "/practice/matrimonial-matters/restitution-of-conjugal-rights",
		path: "/practice/matrimonial-matters/restitution-of-conjugal-rights",
		getParentRoute: () => Route$35
	}),
	PracticeCivilLitigationIndexRoute,
	PracticeCriminalMattersIndexRoute,
	PracticeIntellectualPropertyRightsIndexRoute,
	PracticeMatrimonialMattersIndexRoute,
	PracticeNiActIndexRoute: Route.update({
		id: "/practice/ni-act/",
		path: "/practice/ni-act/",
		getParentRoute: () => Route$35
	})
};
var routeTree = Route$35._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };

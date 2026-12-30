import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as SiteHeader, r as practiceNav, t as SiteFooter } from "./SiteFooter-LwSEd4Kr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-PwErhsj5.js
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background text-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhyChooseUs, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PracticeAreas, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
function Hero() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative min-h-[85svh] overflow-hidden bg-[var(--ink)] text-[var(--ink-foreground)] md:min-h-[92vh]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 opacity-30",
				style: { backgroundImage: `
            radial-gradient(circle at 20% 20%, oklch(0.66 0.13 55 / .35), transparent 40%),
            radial-gradient(circle at 80% 80%, oklch(0.42 0.05 55 / .35), transparent 45%)
          ` }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative mx-auto flex min-h-[85svh] max-w-7xl items-center px-6 py-20 md:min-h-[92vh]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-3xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex items-center gap-4" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "mt-8 font-display text-2xl font-extrabold uppercase leading-[1.02] tracking-tight min-[400px]:text-3xl sm:text-4xl md:text-5xl lg:text-6xl",
							children: [
								"Legal Insight.",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-primary text-1xl",
									children: "Practical Perspective."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg md:mt-10 md:text-xl",
							children: "PracticLegal is a multidisciplinary law firm engaged in litigation, dispute resolution and legal advisory. Our practice encompasses civil, commercial, criminal and regulatory matters, with representation before courts, tribunals and statutory authorities."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-10 flex flex-col gap-4 sm:flex-row sm:gap-5 md:mt-14",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/contact",
								className: "inline-flex items-center justify-center rounded-sm bg-primary px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground transition-all duration-300 hover:-translate-y-1 sm:px-8 sm:text-sm",
								children: "Consult Our Experts"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#practice",
								className: "inline-flex items-center justify-center rounded-sm border border-white/20 px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:border-primary hover:bg-white/5 sm:px-8 sm:text-sm",
								children: "View Practice Areas"
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-primary/50 to-transparent" })
		]
	});
}
function PracticeAreas() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "practice",
		className: "bg-background py-16 md:py-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-3xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow text-primary",
						children: "Our Expertise"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "section-title mt-4 text-3xl font-bold sm:text-4xl md:text-6xl",
						children: [
							"Legal Services",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Tailored To",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Your Needs"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-8 text-lg leading-relaxed text-muted-foreground",
						children: "We advise businesses, institutions and individuals across complex legal matters with commercially focused solutions and courtroom excellence."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-12 grid gap-6 md:mt-20 md:grid-cols-2 md:gap-8 xl:grid-cols-4",
				children: practiceNav.map((practice) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: practice.href,
					className: "group relative overflow-hidden rounded-sm border border-border bg-card p-6 transition-all duration-500 hover:-translate-y-2 hover:border-primary hover:shadow-2xl sm:p-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute left-0 top-0 h-1 w-0 bg-primary transition-all duration-500 group-hover:w-full" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "font-display text-5xl font-black text-primary/15 transition-all duration-500 group-hover:text-primary",
							children: ["0", practiceNav.indexOf(practice) + 1]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-8 font-display text-xl font-bold uppercase leading-tight transition-colors duration-300 group-hover:text-primary sm:text-2xl",
							children: practice.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 leading-7 text-muted-foreground",
							children: practice.desc
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-10 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-primary",
							children: ["Explore", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "transition-transform duration-300 group-hover:translate-x-2",
								children: "→"
							})]
						})
					]
				}, practice.slug))
			})]
		})
	});
}
function WhyChooseUs() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "bg-background py-16 md:py-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-start lg:gap-20",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lg:sticky lg:top-28",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow text-primary",
						children: "Why Partner With Us"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "section-title mt-4 text-3xl font-bold sm:text-4xl md:text-6xl",
						children: [
							"Trusted Legal",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Counsel Built",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"On Experience"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-8 h-1 w-20 bg-primary" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-10 text-lg leading-relaxed text-muted-foreground",
						children: "We recognise that legal issues often extend beyond the immediate dispute, carrying personal, financial and commercial implications. Understanding these wider considerations forms an essential part of our practice."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 leading-7 text-muted-foreground",
						children: "Our Approach Every matter begins with an understanding of its facts, circumstances and underlying objectives. We examine the applicable legal framework, assess available remedies and consider the practical implications of each course of action."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-6 md:gap-8",
				children: [
					{
						number: "01",
						title: "Integrity",
						body: "Independence of judgment and adherence to professional ethics."
					},
					{
						number: "02",
						title: "Clarity",
						body: "Communicating legal issues, available remedies and associated risks in understandable terms."
					},
					{
						number: "03",
						title: "Diligence",
						body: "Attention to detail at every stage of research, preparation and representation."
					},
					{
						number: "04",
						title: "Confidentiality",
						body: "Respecting the trust and safeguarding the information entrusted to us."
					}
				].map((feature) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "group relative overflow-hidden rounded-sm border border-border bg-card p-6 transition-all duration-500 hover:-translate-y-2 hover:border-primary hover:shadow-2xl sm:p-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute left-0 top-0 h-1 w-0 bg-primary transition-all duration-500 group-hover:w-full" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-start gap-3 sm:flex-row sm:gap-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-5xl font-black text-primary/15 transition-all duration-500 group-hover:text-primary",
							children: feature.number
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-xl font-bold uppercase leading-tight transition-colors duration-300 group-hover:text-primary sm:text-2xl",
							children: feature.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 leading-7 text-muted-foreground",
							children: feature.body
						})] })]
					})]
				}, feature.number))
			})]
		})
	});
}
//#endregion
export { Home as component };

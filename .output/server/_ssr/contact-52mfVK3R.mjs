import { o as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { a as Mail, c as ArrowRight, i as MapPin, n as Phone } from "../_libs/lucide-react.mjs";
import { n as SiteHeader, r as practiceNav, t as SiteFooter } from "./SiteFooter-LwSEd4Kr.mjs";
import { t as motion } from "../_libs/framer-motion.mjs";
import { t as getServerFnById } from "../__23tanstack-start-server-fn-resolver-Zw-fW-K_.mjs";
import { c as createServerFn, i as TSS_SERVER_FUNCTION } from "./createServerFn-CIHAFgYl.mjs";
import { n as stringType, t as objectType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-52mfVK3R.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var schema = objectType({
	name: stringType().trim().min(2, "Enter your name").max(100),
	email: stringType().trim().email("Enter a valid email").max(200),
	phone: stringType().trim().max(20),
	area: stringType().trim().max(100),
	message: stringType().trim().min(10, "Message is too short").max(3e3),
	website: stringType().max(200)
});
var sendEnquiry = createServerFn({ method: "POST" }).inputValidator(schema).handler(createSsrRpc("45c162b4731ce8757496d62913bb04bbb6ce40b9bd2fb5c96367897e5fe897be"));
var label = "mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground";
var field = "h-14 w-full rounded-sm border border-input bg-background px-4 transition-all focus:border-primary focus:outline-none";
function ContactForm() {
	const [sending, setSending] = (0, import_react.useState)(false);
	const [status, setStatus] = (0, import_react.useState)("");
	async function handleSubmit(event) {
		event.preventDefault();
		const form = event.currentTarget;
		const values = new FormData(form);
		const get = (key) => String(values.get(key) ?? "");
		setSending(true);
		setStatus("");
		try {
			if (!(await sendEnquiry({ data: {
				name: get("name"),
				email: get("email"),
				phone: get("phone"),
				area: get("area"),
				message: get("message"),
				website: get("website")
			} })).ok) throw new Error("Send failed");
			form.reset();
			setStatus("Thank you. Your message has been sent.");
		} catch {
			setStatus("Your message could not be sent. Please check the details or call us.");
		} finally {
			setSending(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: handleSubmit,
		className: "mt-8 space-y-6 md:mt-10 md:space-y-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 md:grid-cols-2 md:gap-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: label,
					children: "Full Name"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					name: "name",
					required: true,
					minLength: 2,
					maxLength: 100,
					placeholder: "John Doe",
					className: field
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: label,
					children: "Email"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					name: "email",
					type: "email",
					required: true,
					maxLength: 200,
					placeholder: "john@example.com",
					className: field
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 md:grid-cols-2 md:gap-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: label,
					children: "Phone Number"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					name: "phone",
					type: "tel",
					maxLength: 20,
					placeholder: "+91 98765 43210",
					className: field
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: label,
					children: "Practice Area"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					name: "area",
					className: field,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "",
						children: "Select Practice Area"
					}), practiceNav.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: p.title }, p.slug))]
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: label,
					children: "Message"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					name: "message",
					required: true,
					minLength: 10,
					maxLength: 3e3,
					rows: 6,
					placeholder: "Briefly describe your legal matter...",
					className: "w-full rounded-sm border border-input bg-background p-4 leading-7 focus:border-primary focus:outline-none"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				name: "website",
				tabIndex: -1,
				autoComplete: "off",
				"aria-hidden": "true",
				className: "hidden"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "submit",
				disabled: sending,
				className: "group inline-flex w-full items-center justify-center gap-4 rounded-sm bg-primary px-6 py-4 font-semibold uppercase tracking-[0.2em] text-primary-foreground transition-all hover:-translate-y-1 disabled:opacity-60 sm:w-auto sm:px-10",
				children: [sending ? "Sending..." : "Send Message", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
					size: 18,
					className: "transition-transform group-hover:translate-x-1"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "status",
				className: "text-sm text-muted-foreground",
				children: status
			})
		]
	});
}
function ContactPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-background text-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroSection, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactSection, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ValuesSection, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
function HeroSection() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative overflow-hidden bg-[var(--ink)] text-[var(--ink-foreground)]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-black/70" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 opacity-30",
				style: { backgroundImage: "radial-gradient(circle at 20% 30%, oklch(0.66 0.135 55 / 0.35), transparent 50%), radial-gradient(circle at 80% 70%, oklch(0.4 0.05 60 / 0.4), transparent 55%)" }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative mx-auto flex min-h-[65vh] max-w-7xl items-center px-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						opacity: 0,
						y: 60
					},
					animate: {
						opacity: 1,
						y: 0
					},
					transition: { duration: .8 },
					className: "max-w-3xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mb-8 h-1 w-20 bg-primary" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow text-primary",
							children: "Get In Touch"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "mt-6 font-display text-4xl font-black leading-tight sm:text-5xl md:text-7xl",
							children: [
								"Contact",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"Our Experts"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-8 text-base leading-8 text-white/75 sm:text-lg md:text-xl",
							children: "Reach out to our legal team for a confidential consultation regarding your matter. We combine strategic thinking, legal precision and unwavering advocacy."
						})
					]
				})
			})
		]
	});
}
function InfoCard({ icon, title, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-start gap-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-primary/10 text-primary sm:h-14 sm:w-14",
			children: icon
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold uppercase tracking-[0.2em] text-primary",
				children: title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 break-words leading-7 text-muted-foreground",
				children: value
			})]
		})]
	});
}
function ContactSection() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "overflow-x-clip bg-background py-16 md:py-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:gap-20",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				initial: {
					opacity: 0,
					x: -40
				},
				whileInView: {
					opacity: 1,
					x: 0
				},
				viewport: { once: true },
				transition: { duration: .6 },
				className: "lg:col-span-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mb-5 h-1 w-16 bg-primary" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow text-primary",
						children: "Contact Information"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl",
						children: [
							"Establish A",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Professional",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Connection"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-8 text-lg leading-8 text-muted-foreground",
						children: "Whether you're an individual, entrepreneur or business, our lawyers are available to discuss your legal concerns with complete confidentiality."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-10 space-y-6 md:mt-14 md:space-y-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoCard, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { size: 22 }),
								title: "Office Address",
								value: "New Delhi, India"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoCard, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 22 }),
								title: "Phone",
								value: "+91 8076 319 608"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoCard, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { size: 22 }),
								title: "Email",
								value: "practiclegal1@gmail.com"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-10 border-l-4 border-primary bg-card p-6 sm:p-8 md:mt-16",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-2xl font-bold",
							children: "Global Reach."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 leading-8 text-muted-foreground italic",
							children: "We combine local legal expertise with an international perspective, helping clients confidently navigate complex legal matters across jurisdictions."
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: {
					opacity: 0,
					x: 40
				},
				whileInView: {
					opacity: 1,
					x: 0
				},
				viewport: { once: true },
				transition: { duration: .7 },
				className: "lg:col-span-7",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-sm border border-border bg-card p-5 shadow-xl sm:p-8 md:p-12",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-3xl font-bold",
							children: "Request A Consultation"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-muted-foreground",
							children: "Complete the form below and one of our legal experts will contact you shortly."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactForm, {})
					]
				})
			})]
		})
	});
}
function ValuesSection() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "bg-secondary/20 py-16 md:py-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-auto mb-6 h-1 w-20 bg-primary" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow text-primary",
						children: "Why Clients Trust Us"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "mt-4 font-display text-3xl font-bold sm:text-4xl md:text-6xl",
						children: [
							"Commitment To",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Professional Excellence"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mx-auto mt-8 max-w-3xl text-lg leading-8 text-muted-foreground",
						children: "Every client relationship is built on integrity, transparency and practical legal advice tailored to individual business and personal objectives."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-12 grid gap-6 md:mt-20 md:gap-8 lg:grid-cols-3",
				children: [
					{
						number: "01",
						title: "Rapid Response",
						heading: "Timely Communication",
						body: "Every enquiry is reviewed promptly by our legal team. We understand that legal matters often require immediate attention and clear direction."
					},
					{
						number: "02",
						title: "Confidential",
						heading: "Strict Confidentiality",
						body: "Your information remains protected under the highest standards of professional ethics. Every consultation is handled with complete discretion."
					},
					{
						number: "03",
						title: "Professional",
						heading: "Strategic Representation",
						body: "From advisory services to courtroom advocacy, we provide practical legal strategies focused on achieving meaningful commercial and legal outcomes."
					}
				].map((value, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						opacity: 0,
						y: 60
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: { once: true },
					transition: {
						duration: .6,
						delay: index * .15
					},
					className: "group rounded-sm border border-border bg-card p-6 transition-all duration-500 hover:-translate-y-2 hover:border-primary hover:shadow-2xl sm:p-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-5xl font-display font-black text-primary/15 transition-all duration-500 group-hover:text-primary sm:text-6xl",
							children: value.number
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-8 text-xs font-semibold uppercase tracking-[0.3em] text-primary",
							children: value.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-5 font-display text-2xl font-bold",
							children: value.heading
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 leading-8 text-muted-foreground",
							children: value.body
						})
					]
				}, value.number))
			})]
		})
	});
}
//#endregion
export { ContactPage as component };

import { c as createServerFn, i as TSS_SERVER_FUNCTION } from "./createServerFn-CIHAFgYl.mjs";
import { n as stringType, t as objectType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact.functions-Bu0nUGLQ.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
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
var sendEnquiry_createServerFn_handler = createServerRpc({
	id: "45c162b4731ce8757496d62913bb04bbb6ce40b9bd2fb5c96367897e5fe897be",
	name: "sendEnquiry",
	filename: "src/lib/contact.functions.ts"
}, (opts) => sendEnquiry.__executeServer(opts));
var sendEnquiry = createServerFn({ method: "POST" }).inputValidator(schema).handler(sendEnquiry_createServerFn_handler, async ({ data }) => {
	if (data.website) return { ok: true };
	const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
	if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
		console.error("SMTP settings are missing");
		return { ok: false };
	}
	const { default: nodemailer } = await import("../_libs/nodemailer.mjs").then((n) => n.t);
	const port = Number(SMTP_PORT ?? 465);
	const transporter = nodemailer.createTransport({
		host: SMTP_HOST,
		port,
		secure: port === 465,
		auth: {
			user: SMTP_USER,
			pass: SMTP_PASS
		}
	});
	try {
		await transporter.sendMail({
			from: {
				name: "Website Enquiry",
				address: SMTP_USER
			},
			to: CONTACT_TO || SMTP_USER,
			replyTo: {
				name: data.name,
				address: data.email
			},
			subject: `New enquiry: ${data.area || "General"}`,
			text: [
				`Name: ${data.name}`,
				`Email: ${data.email}`,
				`Phone: ${data.phone || "-"}`,
				`Practice area: ${data.area || "-"}`,
				"",
				data.message
			].join("\n")
		});
	} catch (error) {
		console.error("Enquiry email failed", error);
		return { ok: false };
	}
	const safeName = /^[\p{L}\p{M} '-]{2,60}$/u.test(data.name) ? data.name : "";
	try {
		await transporter.sendMail({
			from: {
				name: "Practic Legal",
				address: SMTP_USER
			},
			to: data.email,
			replyTo: CONTACT_TO || SMTP_USER,
			subject: "We have received your enquiry",
			headers: { "Auto-Submitted": "auto-replied" },
			text: [
				safeName ? `Dear ${safeName},` : "Hello,",
				"",
				"Thank you for contacting Practic Legal. We have received your enquiry, and a member of our team will get in touch with you.",
				"",
				"If your matter is urgent, please call us on +91 8076 319 608.",
				"",
				"Please note that submitting an enquiry does not create a lawyer-client relationship.",
				"",
				"Regards,",
				"Practic Legal"
			].join("\n")
		});
	} catch (error) {
		console.error("Acknowledgement email failed", error);
	}
	return { ok: true };
});
//#endregion
export { sendEnquiry_createServerFn_handler };

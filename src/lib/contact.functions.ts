import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(100),
  email: z.string().trim().email("Enter a valid email").max(200),
  phone: z.string().trim().max(20),
  area: z.string().trim().max(100),
  message: z.string().trim().min(10, "Message is too short").max(3000),
  website: z.string().max(200), // hidden spam trap
});

export const sendEnquiry = createServerFn({ method: "POST" })
  .inputValidator(schema)
  .handler(async ({ data }) => {
    if (data.website) return { ok: true }; // bot: ignore quietly

    const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
    if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
      console.error("SMTP settings are missing");
      return { ok: false };
    }

    const { default: nodemailer } = await import("nodemailer");
    const port = Number(SMTP_PORT ?? 465);
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });

    try {
      await transporter.sendMail({
        from: { name: "Website Enquiry", address: SMTP_USER },
        to: CONTACT_TO || SMTP_USER,
        replyTo: { name: data.name, address: data.email },
        subject: `New enquiry: ${data.area || "General"}`,
        text: [
          `Name: ${data.name}`,
          `Email: ${data.email}`,
          `Phone: ${data.phone || "-"}`,
          `Practice area: ${data.area || "-"}`,
          "",
          data.message,
        ].join("\n"),
      });
    } catch (error) {
      console.error("Enquiry email failed", error);
      return { ok: false };
    }

    // Acknowledgement to the sender. The enquiry has already reached you,
    // so a failure here must not show an error on the form.
    // Only plain names are repeated back, so spammers can't send links through your mailbox.
    const safeName = /^[\p{L}\p{M} '-]{2,60}$/u.test(data.name) ? data.name : "";

    try {
      await transporter.sendMail({
        from: { name: "Practic Legal", address: SMTP_USER },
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
          "Practic Legal",
        ].join("\n"),
      });
    } catch (error) {
      console.error("Acknowledgement email failed", error);
    }

    return { ok: true };
  });
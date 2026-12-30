import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { sendEnquiry } from "@/lib/contact.functions";
import { practiceNav } from "@/lib/practice-nav";

const label = "mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground";
const field =
  "h-14 w-full rounded-sm border border-input bg-background px-4 transition-all focus:border-primary focus:outline-none";

export function ContactForm() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const get = (key: string) => String(values.get(key) ?? "");

    setSending(true);
    setStatus("");
    try {
      const result = await sendEnquiry({
        data: {
          name: get("name"),
          email: get("email"),
          phone: get("phone"),
          area: get("area"),
          message: get("message"),
          website: get("website"),
        },
      });
      if (!result.ok) throw new Error("Send failed");
      form.reset();
      setStatus("Thank you. Your message has been sent.");
    } catch {
      setStatus("Your message could not be sent. Please check the details or call us.");
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-6 md:mt-10 md:space-y-8">
      <div className="grid gap-6 md:grid-cols-2 md:gap-8">
        <label>
          <span className={label}>Full Name</span>
          <input
            name="name"
            required
            minLength={2}
            maxLength={100}
            placeholder="John Doe"
            className={field}
          />
        </label>
        <label>
          <span className={label}>Email</span>
          <input
            name="email"
            type="email"
            required
            maxLength={200}
            placeholder="john@example.com"
            className={field}
          />
        </label>
      </div>

      <div className="grid gap-6 md:grid-cols-2 md:gap-8">
        <label>
          <span className={label}>Phone Number</span>
          <input
            name="phone"
            type="tel"
            maxLength={20}
            placeholder="+91 98765 43210"
            className={field}
          />
        </label>
        <label>
          <span className={label}>Practice Area</span>
          <select name="area" className={field}>
            <option value="">Select Practice Area</option>
            {practiceNav.map((p) => (
              <option key={p.slug}>{p.title}</option>
            ))}
          </select>
        </label>
      </div>

      <label className="block">
        <span className={label}>Message</span>
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={3000}
          rows={6}
          placeholder="Briefly describe your legal matter..."
          className="w-full rounded-sm border border-input bg-background p-4 leading-7 focus:border-primary focus:outline-none"
        />
      </label>

      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <button
        type="submit"
        disabled={sending}
        className="group inline-flex w-full items-center justify-center gap-4 rounded-sm bg-primary px-6 py-4 font-semibold uppercase tracking-[0.2em] text-primary-foreground transition-all hover:-translate-y-1 disabled:opacity-60 sm:w-auto sm:px-10"
      >
        {sending ? "Sending..." : "Send Message"}
        <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
      </button>

      <p role="status" className="text-sm text-muted-foreground">
        {status}
      </p>
    </form>
  );
}

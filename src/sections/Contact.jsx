import { useState } from "react";
import { useLocation } from "react-router-dom";
import { contact, site } from "@/config/site";
import { serviceOptions } from "@/data/content";

const fieldClass =
  "mt-2 block w-full border-0 border-b border-ink/40 bg-transparent px-0 py-3 text-base text-ink placeholder:text-muted/70 focus:border-brand focus:ring-0 focus:outline-none focus-visible:border-brand focus-visible:shadow-[0_1px_0_0_var(--color-brand)]";

export function Contact() {
  const [status, setStatus] = useState("idle");
  const { state, key } = useLocation();
  const prefill = state ?? {};

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    data.set("form-name", "contact");
    setStatus("sending");

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data).toString(),
      });

      if (!response.ok) {
        throw new Error(`Contact form submission failed: ${response.status}`);
      }

      form.reset();
      setStatus("sent");
    } catch (error) {
      console.error("Contact form submission failed:", error);
      setStatus("error");
    }
  };

  return (
    <section className="pt-32 pb-24 sm:pt-44 sm:pb-32 lg:pb-40">
      <div className="wrap grid gap-x-10 gap-y-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow reveal text-brand">Contact</p>
          <h1 className="display reveal mt-6 text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.05]">
            Tell us what you are building.
          </h1>
          <p className="reveal text-muted mt-6 max-w-sm text-lg">
            Share a few details and we will reply with how we would approach it.{" "}
            {site.division} works remotely with clients worldwide.
          </p>

          <dl className="reveal mt-12 space-y-6">
            <div>
              <dt className="eyebrow text-muted">Email</dt>
              <dd className="mt-1">
                <a
                  href={`mailto:${contact.email}`}
                  className="link-underline text-lg break-all"
                >
                  {contact.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-muted">WhatsApp and calls</dt>
              <dd className="mt-1 text-lg">
                <a
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline"
                >
                  {contact.phone}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <form
          key={key}
          name="contact"
          method="POST"
          action="/"
          data-netlify="true"
          netlify-honeypot="bot-field"
          onSubmit={handleSubmit}
          className="reveal grid gap-8 lg:col-span-6 lg:col-start-7"
        >
          <input type="hidden" name="form-name" value="contact" />
          <div hidden>
            <label>
              Don’t fill this out: <input name="bot-field" />
            </label>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="text-sm font-semibold">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor="email" className="text-sm font-semibold">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                className={fieldClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="service" className="text-sm font-semibold">
              What do you need?
            </label>
            <select
              id="service"
              name="service"
              defaultValue={prefill.service ?? ""}
              className={`${fieldClass} cursor-pointer`}
            >
              <option value="">Select one</option>
              {serviceOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="message" className="text-sm font-semibold">
              About the project
            </label>
            <textarea
              id="message"
              name="message"
              rows={prefill.brief ? 9 : 5}
              defaultValue={prefill.brief ?? ""}
              required
              placeholder="What are you building, and what does success look like?"
              className={`${fieldClass} resize-y`}
            />
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Sending..." : "Send message"}
            </button>
            <p
              role={status === "error" ? "alert" : "status"}
              className="text-muted text-sm"
            >
              {status === "sent"
                ? "Thanks — your message has been received. We’ll be in touch."
                : status === "error"
                  ? `We couldn’t send your message. Please try again or email us at ${contact.email}.`
                  : status === "sending"
                    ? "Sending your message..."
                    : "Your message will be sent directly to our team."}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}

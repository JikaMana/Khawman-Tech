import { SEO } from "@/components/SEO";
import { Contact } from "@/sections/Contact";
import { FAQ } from "@/sections/FAQ";

const steps = [
  {
    title: "You send a brief",
    text: "A few lines about what you want to build is enough.",
  },
  {
    title: "We reply",
    text: "We come back with questions or a suggested approach, in writing.",
  },
  {
    title: "We agree a plan",
    text: "Scope and next steps are settled before any building starts.",
  },
];

export default function ContactPage() {
  return (
    <>
      <SEO
        title="Contact a Web Development Agency in Nigeria | Khawman"
        description="Talk to Khawman Technologies about website design, web application development, e-commerce or a mobile app project."
        path="/contact"
      />
      <Contact />
      <section className="border-line border-t py-24 sm:py-28">
        <div className="wrap">
          <p className="eyebrow text-brand">What happens next</p>
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="reveal border-line border p-8"
                style={{ "--d": `${i * 90}ms` }}
              >
                <span className="display text-brand text-lg">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="display mt-8 text-2xl">{step.title}</h3>
                <p className="text-muted mt-3">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <FAQ />
    </>
  );
}

import { Accordion } from "@/components/Accordion";
import { faqs } from "@/data/content";

export function FAQ() {
  return (
    <section className="py-24 sm:py-32">
      <div className="wrap grid gap-y-10 lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-4">
          <p className="eyebrow text-brand">FAQ</p>
          <h2 className="display reveal mt-6 text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.15]">
            Questions, answered.
          </h2>
        </div>
        <div className="lg:col-span-8">
          <Accordion items={faqs} />
        </div>
      </div>
    </section>
  );
}

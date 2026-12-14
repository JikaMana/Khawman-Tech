import { SEO } from "@/components/SEO";
import { PageHeader } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";
import { Principles } from "@/sections/Principles";
import { ProcessTabs } from "@/sections/ProcessTabs";
import { Standards } from "@/sections/Standards";

export default function About() {
  return (
    <>
      <SEO
        title="About Khawman | Nigerian Software Development Agency"
        description="Meet Khawman Technologies, a Nigeria-based software development agency building and maintaining dependable digital products for organisations worldwide."
        path="/about"
      />
      <PageHeader eyebrow="About" title="Engineering for the long term.">
        Khawman Technologies is a software engineering company. We build for
        founders and organisations who need their software to keep working as
        they grow, and we keep the code readable so your own people can run it.
      </PageHeader>
      <Principles />
      <ProcessTabs />
      <Standards />
      <CtaBand />
    </>
  );
}

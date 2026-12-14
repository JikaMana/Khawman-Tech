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
        title="About | Khawman Technologies"
        description="Khawman is a remote-first software engineering company. Learn how we approach building and maintaining software."
        path="/about"
      />
      <PageHeader eyebrow="About" title="Engineering for the long term.">
        Khawman is a software engineering company. We build for founders and
        organisations who need their software to keep working as they grow, and
        we keep the code readable so your own people can run it.
      </PageHeader>
      <Principles />
      <ProcessTabs />
      <Standards />
      <CtaBand />
    </>
  );
}

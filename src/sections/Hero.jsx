import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Showcase } from "@/components/Showcase";
import { Marquee } from "@/components/Marquee";
import { site } from "@/config/site";
import { technologies } from "@/data/content";

export function Hero() {
  return (
    <section className="pt-28 sm:pt-36 lg:pt-40">
      <div className="wrap grid items-center gap-x-12 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="eyebrow reveal text-brand">{site.division}</p>
          <h1 className="display reveal mt-6 text-[clamp(2.75rem,6.2vw,5.5rem)] leading-[1.02]">
            Software your business can rely on.
          </h1>
          <p
            className="reveal text-muted mt-7 max-w-lg text-lg leading-relaxed sm:text-xl"
            style={{ "--d": "80ms" }}
          >
            Khawman is a web development and software agency in Nigeria. We
            build websites, platforms and mobile apps for clients here and
            around the world, and stay with them after launch.
          </p>
          <div
            className="reveal mt-10 flex flex-wrap items-center gap-x-8 gap-y-5"
            style={{ "--d": "160ms" }}
          >
            <Link to="/contact" className="btn btn-primary group">
              Start a conversation
              <ArrowRight
                size={18}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
            <Link to="/work" className="link-underline font-semibold">
              See our work
            </Link>
          </div>
        </div>

        <div className="reveal lg:col-span-6" style={{ "--d": "120ms" }}>
          <Showcase />
        </div>
      </div>

      <div className="border-line mt-20 border-y py-6 sm:mt-28">
        <Marquee items={technologies} />
      </div>
    </section>
  );
}

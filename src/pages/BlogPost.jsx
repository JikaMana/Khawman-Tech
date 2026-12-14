import { useEffect, useRef, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, Link as LinkIcon } from "lucide-react";
import { SEO } from "@/components/SEO";
import { CtaBand } from "@/components/CtaBand";
import { PostCard } from "@/components/PostCard";
import { formatDate, getPost, posts, readingTime, slugify } from "@/data/posts";
import { site } from "@/config/site";

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPost(slug);
  const [active, setActive] = useState("");
  const [copied, setCopied] = useState(false);
  const barRef = useRef(null);
  const articleRef = useRef(null);

  const headings = post
    ? post.body
        .filter((b) => b.t === "h2")
        .map((b) => ({ text: b.x, id: slugify(b.x) }))
    : [];

  // Reading progress.
  useEffect(() => {
    const update = () => {
      const el = articleRef.current;
      if (!el || !barRef.current) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight * 0.6;
      const done = Math.min(1, Math.max(0, -rect.top / Math.max(total, 1)));
      barRef.current.style.transform = `scaleX(${done})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [slug]);

  // Table of contents highlight.
  useEffect(() => {
    const els = headings
      .map((h) => document.getElementById(h.id))
      .filter(Boolean);
    if (!els.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  if (!post) return <Navigate to="/blog" replace />;

  const related = [
    ...posts.filter(
      (p) => p.slug !== post.slug && p.category === post.category,
    ),
    ...posts.filter(
      (p) => p.slug !== post.slug && p.category !== post.category,
    ),
  ].slice(0, 3);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    datePublished: post.date,
    description: post.excerpt,
    author: { "@type": "Organization", name: site.division },
  };

  return (
    <>
      <SEO
        title={`${post.title} | ${site.division}`}
        description={post.excerpt}
        path={`/blog/${post.slug}`}
        schema={schema}
        type="article"
      />

      <div
        className="fixed inset-x-0 top-16 z-40 h-0.5 bg-transparent sm:top-20"
        aria-hidden="true"
      >
        <div ref={barRef} className="bg-brand h-full origin-left scale-x-0" />
      </div>

      <header className="pt-32 pb-12 sm:pt-44 sm:pb-16">
        <div className="wrap">
          <Link
            to="/blog"
            className="link-underline inline-flex items-center gap-2 text-sm font-semibold"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            All insights
          </Link>
          <p className="eyebrow reveal text-brand mt-10">{post.category}</p>
          <h1 className="display reveal mt-5 max-w-4xl text-[clamp(2.25rem,5.2vw,4.5rem)] leading-[1.06]">
            {post.title}
          </h1>
          <p className="reveal text-muted mt-8">
            {formatDate(post.date)} · {readingTime(post)} min read ·{" "}
            {site.division}
          </p>
        </div>
      </header>

      <div className="wrap grid gap-x-12 gap-y-10 pb-24 lg:grid-cols-12">
        <aside className="lg:order-2 lg:col-span-3">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow text-muted">In this article</p>
            <ul className="border-line mt-4 border-l">
              {headings.map((h) => (
                <li key={h.id}>
                  <a
                    href={`#${h.id}`}
                    className={`-ml-px block border-l-2 py-2 pl-4 text-sm font-medium transition-colors ${
                      active === h.id
                        ? "border-brand text-brand"
                        : "text-ink/60 hover:text-ink border-transparent"
                    }`}
                  >
                    {h.text}
                  </a>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={copyLink}
              className="border-line hover:border-brand hover:text-brand mt-8 inline-flex min-h-11 items-center gap-2 border px-4 text-sm font-semibold transition-colors"
            >
              <LinkIcon size={16} aria-hidden="true" />
              {copied ? "Link copied" : "Copy link"}
            </button>
          </div>
        </aside>

        <article
          ref={articleRef}
          className="max-w-[44rem] lg:order-1 lg:col-span-8"
        >
          {post.body.map((block, i) => {
            if (block.t === "h2")
              return (
                <h2
                  key={i}
                  id={slugify(block.x)}
                  className="display mt-14 mb-4 scroll-mt-28 text-2xl sm:text-3xl"
                >
                  {block.x}
                </h2>
              );
            if (block.t === "ul")
              return (
                <ul key={i} className="my-6 space-y-3">
                  {block.x.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-lg leading-relaxed"
                    >
                      <span
                        className="bg-brand mt-3 size-1.5 shrink-0"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              );
            if (block.t === "quote")
              return (
                <blockquote
                  key={i}
                  className="display border-brand my-12 border-l-4 pl-6 text-2xl leading-snug sm:text-3xl"
                >
                  {block.x}
                </blockquote>
              );
            return (
              <p key={i} className="text-ink/90 my-5 text-lg leading-[1.75]">
                {block.x}
              </p>
            );
          })}
        </article>
      </div>

      <section className="border-line border-t py-24 sm:py-28">
        <div className="wrap">
          <p className="eyebrow text-brand">Keep reading</p>
          <div className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-3">
            {related.map((p, i) => (
              <PostCard key={p.slug} post={p} index={i + 1} delay={i * 80} />
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Want to talk through your own project?" />
    </>
  );
}

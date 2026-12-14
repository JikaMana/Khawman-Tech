import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Search } from "lucide-react";
import { SEO } from "@/components/SEO";
import { PageHeader } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";
import { CoverArt } from "@/components/CoverArt";
import { PostCard } from "@/components/PostCard";
import { formatDate, postCategories, posts, readingTime } from "@/data/posts";

export default function Blog() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        (!q ||
          `${p.title} ${p.excerpt} ${p.category}`.toLowerCase().includes(q)),
    );
  }, [category, query]);

  const isDefault = category === "All" && !query.trim();
  const featured = isDefault ? results[0] : null;
  const rest = featured ? results.slice(1) : results;

  return (
    <>
      <SEO
        title="Insights | Khawman Technologies"
        description="Practical writing on software strategy, engineering, mobile and design from Khawman Technologies."
        path="/blog"
      />
      <PageHeader
        eyebrow="Insights"
        title="Practical writing on building software well."
      >
        Notes on strategy, engineering, mobile and design, from the team at
        Khawman Technologies.
      </PageHeader>

      <section className="pb-24 sm:pb-32">
        <div className="wrap">
          <div className="border-line mb-12 flex flex-col gap-6 border-y py-5 md:flex-row md:items-center md:justify-between">
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter by topic"
            >
              {["All", ...postCategories].map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={category === c}
                  onClick={() => setCategory(c)}
                  className={`min-h-10 border px-4 text-sm font-semibold transition-colors ${
                    category === c
                      ? "border-brand bg-brand text-paper"
                      : "border-line hover:border-brand hover:text-brand"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <label className="relative block md:w-72">
              <span className="sr-only">Search articles</span>
              <Search
                size={18}
                aria-hidden="true"
                className="text-muted pointer-events-none absolute top-1/2 left-0 -translate-y-1/2"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles"
                className="border-ink/40 focus:border-brand block w-full border-0 border-b bg-transparent py-2.5 pl-7 text-base focus:ring-0 focus:outline-none"
              />
            </label>
          </div>

          {featured && (
            <Link
              to={`/blog/${featured.slug}`}
              className="reveal group mb-16 grid gap-8 md:grid-cols-2 md:items-center md:gap-12"
            >
              <CoverArt index={0} label={featured.category} />
              <div>
                <p className="eyebrow text-brand">Latest</p>
                <h2 className="display group-hover:text-brand mt-4 text-3xl leading-tight transition-colors sm:text-4xl">
                  {featured.title}
                </h2>
                <p className="text-muted mt-4 text-lg">{featured.excerpt}</p>
                <p className="text-muted mt-6 flex items-center gap-2 text-sm">
                  {formatDate(featured.date)} · {readingTime(featured)} min read
                  <ArrowUpRight
                    size={18}
                    aria-hidden="true"
                    className="text-brand ml-auto transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </p>
              </div>
            </Link>
          )}

          {results.length === 0 ? (
            <p role="status" className="text-muted py-16 text-lg">
              No articles match that search. Try another word or choose All.
            </p>
          ) : (
            <div
              key={`${category}-${query}`}
              className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
            >
              {rest.map((post, i) => (
                <PostCard
                  key={post.slug}
                  post={post}
                  index={i + 1}
                  delay={(i % 3) * 80}
                />
              ))}
            </div>
          )}
        </div>
      </section>
      <CtaBand />
    </>
  );
}

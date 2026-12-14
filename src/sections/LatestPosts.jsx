import { Link } from "react-router-dom";
import { PostCard } from "@/components/PostCard";
import { posts } from "@/data/posts";

export function LatestPosts() {
  return (
    <section className="border-line border-t py-24 sm:py-32 lg:py-40">
      <div className="wrap">
        <div className="mb-16 grid gap-y-6 lg:grid-cols-12 lg:gap-x-10">
          <p className="eyebrow text-brand lg:col-span-3">Insights</p>
          <h2 className="display reveal text-[clamp(1.75rem,3.8vw,3.25rem)] leading-[1.15] lg:col-span-9">
            Practical writing on building software well.
          </h2>
        </div>
        <div className="grid gap-x-8 gap-y-14 md:grid-cols-3">
          {posts.slice(0, 3).map((post, i) => (
            <PostCard key={post.slug} post={post} index={i} delay={i * 80} />
          ))}
        </div>
        <div className="mt-14">
          <Link to="/blog" className="btn btn-primary">
            All articles
          </Link>
        </div>
      </div>
    </section>
  );
}

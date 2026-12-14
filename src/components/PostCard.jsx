import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { CoverArt } from "@/components/CoverArt";
import { formatDate, readingTime } from "@/data/posts";

export function PostCard({ post, index = 0, delay = 0 }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="reveal group block"
      style={{ "--d": `${delay}ms` }}
    >
      <CoverArt index={index} label={post.category} />
      <p className="text-muted mt-5 text-sm">
        {formatDate(post.date)} · {readingTime(post)} min read
      </p>
      <div className="mt-2 flex items-start justify-between gap-4">
        <h3 className="display group-hover:text-brand text-2xl leading-snug transition-colors duration-200">
          {post.title}
        </h3>
        <ArrowUpRight
          size={22}
          aria-hidden="true"
          className="text-brand mt-1 shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      </div>
      <p className="text-muted mt-3">{post.excerpt}</p>
    </Link>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Clock } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { BLOG_POSTS } from "@/data/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Insurance tips, financial planning, tax saving, passport updates, and loan advice.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Latest Insights"
        description="Practical guides on insurance, financial planning, documentation, and loans."
      />
      <section className="section-pad bg-background">
        <div className="container-narrow grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group overflow-hidden rounded-2xl border border-border bg-surface shadow-[var(--shadow-soft)] transition hover:-translate-y-1"
            >
              <div className="flex h-36 items-end bg-gradient-to-br from-primary to-secondary p-4">
                <span className="rounded-lg bg-white/15 px-2.5 py-1 text-xs font-semibold text-white">
                  {post.category}
                </span>
              </div>
              <div className="p-5">
                <h2 className="font-display text-lg font-semibold group-hover:text-secondary">
                  {post.title}
                </h2>
                <p className="mt-2 text-sm text-muted">{post.excerpt}</p>
                <p className="mt-4 flex items-center gap-2 text-xs text-muted">
                  <Clock className="h-3.5 w-3.5" />
                  {post.readTime} · {new Date(post.date).toLocaleDateString("en-IN")}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

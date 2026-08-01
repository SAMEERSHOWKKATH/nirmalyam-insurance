"use client";

import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { BLOG_POSTS } from "@/data/blog";
import { FadeIn } from "@/components/ui/motion";
import { Button } from "@/components/ui/button";

export function BlogSection({ limit = 3 }: { limit?: number }) {
  const posts = BLOG_POSTS.slice(0, limit);

  return (
    <section className="section-pad bg-background">
      <div className="container-narrow">
        <FadeIn className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-secondary">
              Latest Blog
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-primary dark:text-white md:text-4xl">
              Insights & Guides
            </h2>
          </div>
          <Button href="/blog" variant="primary">
            View All Posts
            <ArrowRight className="h-4 w-4" />
          </Button>
        </FadeIn>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {posts.map((post, i) => (
            <FadeIn key={post.slug} delay={i * 0.08}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-[var(--shadow-soft)] transition hover:-translate-y-1"
              >
                <div className="flex h-40 items-end bg-gradient-to-br from-primary via-primary to-secondary p-5">
                  <span className="rounded-lg bg-white/15 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
                    {post.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-semibold group-hover:text-secondary">
                    {post.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-muted">{post.excerpt}</p>
                  <div className="mt-4 flex items-center gap-2 text-xs text-muted">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readTime} · {new Date(post.date).toLocaleDateString("en-IN")}
                  </div>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

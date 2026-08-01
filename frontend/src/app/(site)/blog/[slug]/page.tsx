import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { BLOG_POSTS } from "@/data/blog";
import { Button } from "@/components/ui/button";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Article" };
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <PageHero eyebrow={post.category} title={post.title} description={post.excerpt} />
      <article className="section-pad bg-background">
        <div className="container-narrow max-w-3xl">
          <p className="text-sm text-muted">
            {new Date(post.date).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}{" "}
            · {post.readTime} read
          </p>
          <div className="prose prose-slate mt-8 max-w-none dark:prose-invert">
            <p>
              At Nirmalyam Insurance, we believe informed customers make stronger financial
              decisions. This guide covers practical points related to{" "}
              <strong>{post.category.toLowerCase()}</strong> for families and professionals in
              Kerala.
            </p>
            <p>
              Every policy and service request is unique. Use this article as a starting point,
              then speak with our advisors for personalised recommendations based on your goals,
              budget, and documentation needs.
            </p>
            <h2>Key takeaways</h2>
            <ul>
              <li>Compare options across trusted insurance partners before deciding.</li>
              <li>Keep KYC and policy documents organised for faster renewals and claims.</li>
              <li>Review coverage annually as family and income situations change.</li>
              <li>Ask about exclusions, waiting periods, and claim processes upfront.</li>
            </ul>
            <p>
              Ready for tailored guidance? Book a free consultation with Nirmalyam Insurance in
              Alathur, Palakkad.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/contact">Get Free Consultation</Button>
            <Button href="/blog" variant="ghost">
              ← Back to Blog
            </Button>
          </div>
          <p className="mt-8 text-sm text-muted">
            Related:{" "}
            {BLOG_POSTS.filter((p) => p.slug !== slug)
              .slice(0, 2)
              .map((p, i) => (
                <span key={p.slug}>
                  {i > 0 && " · "}
                  <Link href={`/blog/${p.slug}`} className="text-primary underline dark:text-accent">
                    {p.title}
                  </Link>
                </span>
              ))}
          </p>
        </div>
      </article>
    </>
  );
}

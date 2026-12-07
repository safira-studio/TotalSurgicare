import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import BlogArt from "@/components/blog/BlogArt";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import PostCard from "@/components/blog/PostCard";
import {
  articles,
  findArticle,
  formatPostDate,
} from "@/components/data/blog";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
  return articles.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = findArticle(slug);

  if (!post) return {};

  const url = `https://totalsurgicare.com/blog/${post.slug}`;

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: {
      title: `${post.title} - Total Surgicare`,
      description: post.excerpt,
      url,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const post = findArticle(slug);

  if (!post) notFound();

  const related = articles.filter((item) => item.slug !== post.slug).slice(0, 3);

  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    mainEntityOfPage: `https://totalsurgicare.com/blog/${post.slug}`,
    author: { "@type": "Organization", name: "Total Surgicare" },
    publisher: { "@type": "Organization", name: "Total Surgicare" },
  };

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
        type="application/ld+json"
      />
      <article className="mx-auto max-w-4xl px-5 py-10">
        <Link
          className="inline-flex items-center gap-2 text-sm font-semibold text-clinic-dark hover:underline"
          href="/blog"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          All articles
        </Link>

        <header className="mt-6">
          <Badge
            className="border-clinic-primary/30 bg-clinic-primary/5 text-clinic-dark"
            variant="outline"
          >
            {post.category}
          </Badge>
          <h1 className="mt-4 text-3xl font-bold leading-tight text-clinic-accent md:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 flex flex-wrap items-center gap-x-3 text-sm text-gray-600">
            <span>Total Surgicare</span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            <span aria-hidden="true">·</span>
            {post.readMinutes} min read
          </p>
        </header>

        <BlogArt
          art={post.art}
          className="mt-8 aspect-[2/1] overflow-hidden rounded-2xl sm:aspect-[21/9]"
        />

        <div className="mx-auto mt-10 max-w-2xl">
          <p className="text-lg leading-relaxed text-gray-800">{post.excerpt}</p>
          {post.sections.map((section) => (
            <section key={section.heading} className="mt-9">
              <h2 className="text-2xl font-bold text-clinic-accent">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-3 leading-relaxed text-gray-700">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}

          <aside className="mt-12 rounded-3xl bg-clinic-dark p-8 text-white">
            <h2 className="text-xl font-bold">Have symptoms or questions?</h2>
            <p className="mt-2 text-sm text-white/85">
              This article is general information, not a diagnosis. Speak to a
              surgeon about your own case.
            </p>
            <Button
              asChild
              className="mt-5 rounded-full bg-clinic-secondary px-6 text-clinic-accent hover:bg-white"
            >
              <Link href="/contact">Book a consultation</Link>
            </Button>
          </aside>
        </div>
      </article>

      {related.length > 0 && (
        <section
          aria-labelledby="related-heading"
          className="w-full bg-gray-50 py-14"
        >
          <div className="mx-auto max-w-7xl px-5">
            <h2 className="mb-8 text-center text-3xl font-bold" id="related-heading">
              Keep reading
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <PostCard key={item.slug} post={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

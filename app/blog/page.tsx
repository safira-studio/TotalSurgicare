import type { Metadata } from "next";

import BlogArt from "@/components/blog/BlogArt";
import PostCard from "@/components/blog/PostCard";
import {
  articles,
  blogPosts,
  formatPostDate,
} from "@/components/data/blog";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Plain-language guides from Total Surgicare surgeons on piles, gallstones, kidney stones, hernia, circumcision and more, plus patient education videos.",
  alternates: { canonical: "https://totalsurgicare.com/blog" },
  openGraph: {
    title: "Blog - Total Surgicare",
    description:
      "Plain-language guides from Total Surgicare surgeons, plus patient education videos.",
    url: "https://totalsurgicare.com/blog",
  },
};

export default function BlogPage() {
  const [lead] = articles;
  const rest = blogPosts.filter((post) => post.slug !== lead.slug);

  return (
    <section
      aria-labelledby="blog-heading"
      className="mx-auto max-w-7xl px-5 py-14"
    >
      <header className="mb-12 text-center">
        <p className="mb-2 text-sm font-medium uppercase text-clinic-dark">
          Health insights
        </p>
        <h1 className="text-4xl font-bold text-clinic-accent md:text-5xl" id="blog-heading">
          Straight answers from our surgeons
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-gray-600">
          Plain-language guides on the conditions we treat, plus patient
          education videos.
        </p>
      </header>

      <Link
        className="group grid overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl lg:grid-cols-2"
        href={`/blog/${lead.slug}`}
      >
        <BlogArt
          art={lead.art}
          className="aspect-[8/5] overflow-hidden lg:aspect-auto lg:min-h-[22rem]"
        />
        <div className="flex flex-col justify-center p-8 lg:p-12">
          <Badge
            className="w-fit border-clinic-primary/30 bg-clinic-primary/5 text-clinic-dark"
            variant="outline"
          >
            Latest / {lead.category}
          </Badge>
          <h2 className="mt-4 text-3xl font-bold text-clinic-accent">{lead.title}</h2>
          <p className="mt-3 leading-relaxed text-gray-600">{lead.excerpt}</p>
          <p className="mt-5 flex items-center gap-3 text-sm text-gray-600">
            <time dateTime={lead.date}>{formatPostDate(lead.date)}</time>
            <span aria-hidden="true">·</span>
            {lead.readMinutes} min read
            <span className="ml-auto flex items-center gap-1 font-medium text-clinic-dark group-hover:underline">
              Read article
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </span>
          </p>
        </div>
      </Link>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </section>
  );
}

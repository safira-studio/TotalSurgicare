import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import PostCard from "@/components/blog/PostCard";
import { blogPosts } from "@/components/data/blog";

const latest = blogPosts.slice(0, 3);

const BlogSection = () => (
  <section aria-labelledby="home-blog-heading" className="w-full py-12 mb-6 bg-gray-50">
    <div className="container mx-auto px-4">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-clinic-dark mb-2">
            HEALTH INSIGHTS
          </p>
          <h2 className="text-3xl font-bold" id="home-blog-heading">
            Latest Articles
          </h2>
          <p className="text-gray-500 mt-2 md:max-w-md">
            Plain-language guides from our surgeons on the conditions we treat.
          </p>
        </div>
        <Link
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-clinic-dark hover:underline"
          href="/blog"
        >
          View all articles
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {latest.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  </section>
);

export default BlogSection;

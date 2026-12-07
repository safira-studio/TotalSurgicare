import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Play } from "lucide-react";

import BlogArt from "@/components/blog/BlogArt";
import { formatPostDate, type BlogPost } from "@/components/data/blog";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface PostCardProps {
  post: BlogPost;
  className?: string;
}

export default function PostCard({ post, className }: PostCardProps) {
  const isVideo = post.kind === "video";
  const body = (
    <>
      <div className="relative aspect-[8/5] overflow-hidden">
        {post.kind === "article" ? (
          <BlogArt
            art={post.art}
            className="h-full w-full transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <>
            <Image
              alt=""
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              fill
              sizes="(min-width: 1024px) 30vw, 90vw"
              src={post.thumbnail}
            />
            <span className="absolute inset-0 grid place-items-center bg-clinic-accent/40">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-clinic-accent">
                <Play aria-hidden="true" className="h-6 w-6 translate-x-0.5 fill-current" />
              </span>
            </span>
          </>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2">
          <Badge className="border-clinic-primary/30 bg-clinic-primary/5 text-clinic-dark" variant="outline">
            {post.category}
          </Badge>
          <span className="text-xs text-gray-600">
            {isVideo ? "Video" : `${post.readMinutes} min read`}
          </span>
        </div>
        <h3 className="mt-3 line-clamp-2 text-xl font-semibold text-clinic-accent">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-gray-600">
          {post.excerpt}
        </p>
        <div className="mt-auto flex items-center justify-between pt-5 text-sm">
          <span className="flex items-center gap-1.5 text-gray-600">
            <Calendar aria-hidden="true" className="h-3.5 w-3.5" />
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          </span>
          <span className="flex items-center gap-1 font-medium text-clinic-dark group-hover:underline">
            {isVideo ? "Watch" : "Read"}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </span>
        </div>
      </div>
    </>
  );

  const cardClass = cn(
    "group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl",
    className
  );

  return post.kind === "article" ? (
    <Link className={cardClass} href={`/blog/${post.slug}`}>
      {body}
    </Link>
  ) : (
    <a
      aria-label={`${post.title} (video, opens Facebook in a new tab)`}
      className={cardClass}
      href={post.videoUrl}
      rel="noopener noreferrer"
      target="_blank"
    >
      {body}
    </a>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { Star } from "lucide-react";

import type { CityReview } from "@/components/city/types";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export const Stars = ({ rating }: { rating: number }) => (
  <div aria-label={`Rated ${rating} out of 5`} className="flex gap-0.5" role="img">
    {Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        aria-hidden="true"
        className={cn(
          "h-4 w-4",
          i < rating ? "fill-amber-400 text-amber-400" : "text-gray-300"
        )}
      />
    ))}
  </div>
);

interface ReviewCardProps {
  review: CityReview;
  className?: string;
}

/**
 * Fixed-height review card. Text is clamped to five lines; when it overflows,
 * "View more" opens the full review in a dialog so card heights never change.
 */
export default function ReviewCard({ review, className }: ReviewCardProps) {
  const { author, rating, treatment, content } = review;
  const textRef = useRef<HTMLQuoteElement>(null);
  const [isClamped, setIsClamped] = useState(false);

  useEffect(() => {
    const el = textRef.current;

    if (!el) return;

    const measure = () => setIsClamped(el.scrollHeight > el.clientHeight + 1);

    measure();
    const observer = new ResizeObserver(measure);

    observer.observe(el);

    return () => observer.disconnect();
  }, [content]);

  return (
    <figure
      className={cn(
        "flex h-[17.5rem] flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg",
        className
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <Stars rating={rating} />
        <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-500">
          Google review
        </span>
      </div>

      <div className="min-h-0 flex-1">
        <blockquote
          ref={textRef}
          className="line-clamp-5 text-sm leading-relaxed text-gray-700"
        >
          {content}
        </blockquote>
        {isClamped && (
          <Dialog>
            <DialogTrigger asChild>
              <button
                className="mt-1 text-sm font-semibold text-clinic-dark hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clinic-primary"
                type="button"
              >
                View more
              </button>
            </DialogTrigger>
            <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
              <DialogTitle className="sr-only">Review by {author}</DialogTitle>
              <DialogDescription className="sr-only">
                Full Google review text
              </DialogDescription>
              <Stars rating={rating} />
              <p className="text-base leading-relaxed text-gray-700">{content}</p>
              <p className="border-t pt-3">
                <span className="block font-semibold text-clinic-accent">{author}</span>
                {treatment && (
                  <span className="text-sm font-medium text-clinic-dark">{treatment}</span>
                )}
              </p>
            </DialogContent>
          </Dialog>
        )}
      </div>

      <figcaption className="border-t border-dashed border-gray-200 pt-3">
        <p className="font-semibold text-clinic-accent">{author}</p>
        {treatment ? (
          <p className="text-xs font-medium text-clinic-dark">{treatment}</p>
        ) : (
          <p className="text-xs text-gray-500">Patient</p>
        )}
      </figcaption>
    </figure>
  );
}

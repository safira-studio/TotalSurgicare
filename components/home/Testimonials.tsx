import { ExternalLink } from "lucide-react";

import ReviewCard from "@/components/reviews/ReviewCard";
import { GOOGLE_REVIEWS_URL, googleReviews } from "@/components/data/reviews";

export function TestimonialMarquee() {
  return (
    <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
      <div className="text-center mb-10">
        <p className="text-sm font-medium text-clinic-dark mb-2">
          TESTIMONIALS
        </p>
        <h2 className="text-3xl font-bold">What Our Patients Say</h2>
        <p className="text-gray-500 mt-2 max-w-lg mx-auto">
          Real reviews from our patients on Google.
        </p>
        <a
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-clinic-dark hover:underline"
          href={GOOGLE_REVIEWS_URL}
          rel="noopener noreferrer"
          target="_blank"
        >
          Read all reviews on Google
          <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
        </a>
      </div>
      <div className="container mx-auto grid grid-cols-1 gap-6 px-4 md:grid-cols-2 lg:grid-cols-3">
        {googleReviews.map((review) => (
          <ReviewCard key={review.author} review={review} />
        ))}
      </div>
    </div>
  );
}

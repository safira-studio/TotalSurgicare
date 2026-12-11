import React from "react";
import { ExternalLink } from "lucide-react";

import ReviewCard from "@/components/reviews/ReviewCard";

import { googleMapsUrls } from "./index";
import type { CityConfig } from "./types";

const CityTestimonials = ({ city }: { city: CityConfig }) => {
  // The "read more on Google" CTA needs a real profile to point at. Cities
  // without a published address have no Business Profile yet, so the link is
  // omitted rather than sending patients to an empty Maps search.
  const profileUrl = city.address
    ? googleMapsUrls(city.address).profile
    : null;

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="w-full py-20 bg-gray-50/50"
    >
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-14">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-50 text-clinic-dark text-xs font-bold tracking-wider uppercase mb-4">
            Testimonials
          </span>
          <h2
            className="text-4xl md:text-5xl font-onest font-bold text-gray-900 mb-5"
            id="testimonials-heading"
          >
            What Our Patients Say
          </h2>
          <p className="text-gray-500 text-lg max-w-3xl mx-auto leading-relaxed">
            {city.testimonialsIntro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {city.reviews.map((review) => (
            <ReviewCard key={review.author} review={review} />
          ))}
        </div>

        {profileUrl && (
          <div className="mt-12 flex justify-center">
            <a
              className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-6 h-11 text-sm font-semibold text-clinic-dark shadow-sm transition-all hover:shadow-md hover:border-clinic-primary/40"
              href={profileUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              View More Reviews on Google
              <ExternalLink aria-hidden="true" className="w-4 h-4" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

export default CityTestimonials;

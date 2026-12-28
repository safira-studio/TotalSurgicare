import type { Metadata } from "next";
import Link from "next/link";
import { CircleCheck, MessageCircle, Phone } from "lucide-react";

import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Thank You",
  description: "We have received your enquiry. A doctor will call you back.",
  // Only reached after sending an enquiry; keep it out of search results.
  robots: { index: false },
};

export default function ThankYouPage() {
  const { phone, whatsappUrl } = siteConfig.contact;

  return (
    <section
      aria-labelledby="thank-you-heading"
      className="mx-auto max-w-2xl px-5 py-20 text-center md:py-28"
    >
      <CircleCheck aria-hidden="true" className="mx-auto h-16 w-16 text-clinic-dark" />
      <h1
        className="mt-6 text-4xl font-bold text-clinic-accent md:text-5xl"
        id="thank-you-heading"
      >
        Thank you
      </h1>
      <p className="mt-4 text-lg text-gray-700">
        A doctor will call you within 2 hours (calls until 8 pm).
      </p>

      <p className="mt-10 text-sm text-gray-600">Want to talk sooner?</p>
      <div className="mt-3 flex flex-wrap justify-center gap-3">
        <a
          className="inline-flex items-center gap-2 rounded-full bg-clinic-dark px-6 py-3 text-sm font-semibold text-white hover:bg-clinic-accent"
          href={`tel:${phone.primary}`}
        >
          <Phone aria-hidden="true" className="h-4 w-4" />
          Call us
        </a>
        <a
          className="inline-flex items-center gap-2 rounded-full border-2 border-clinic-dark px-6 py-2.5 text-sm font-semibold text-clinic-dark hover:bg-clinic-dark hover:text-white"
          href={whatsappUrl}
          rel="noopener noreferrer"
          target="_blank"
        >
          <MessageCircle aria-hidden="true" className="h-4 w-4" />
          WhatsApp
        </a>
      </div>

      <p className="mt-6 text-sm text-gray-600">
        In a medical emergency, go to the nearest hospital or call 108.
      </p>
      <Link
        className="mt-8 inline-block text-sm font-semibold text-clinic-dark hover:underline"
        href="/"
      >
        Back to the homepage
      </Link>
    </section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Mail, MapPin, Phone } from "lucide-react";

import { puneConfig } from "@/components/city/pune";
import DoctorCard from "@/components/doctors/DoctorCard";
import { doctors } from "@/components/data/doctors";
import {
  advantages,
  equipment,
  hospitalStats,
} from "@/components/data/hospital";
import { GOOGLE_REVIEWS_URL, googleReviews } from "@/components/data/reviews";
import HospitalScene from "@/components/hospital/HospitalScene";
import ReviewCard, { Stars } from "@/components/reviews/ReviewCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "For Hospitals & Referring Doctors",
  description:
    "Why hospitals and doctors refer surgical patients to Total Surgicare: experienced surgeons, modern equipment, cashless care, same-day discharge and reliable follow-up.",
  alternates: { canonical: "https://totalsurgicare.com/for-hospital" },
  openGraph: {
    title: "For Hospitals & Referring Doctors - Total Surgicare",
    description:
      "Experienced surgeons, modern equipment, cashless care and reliable follow-up for the patients you refer.",
    url: "https://totalsurgicare.com/for-hospital",
  },
};

const specialties = siteConfig.navItems.filter((item) => item.items.length > 0);

// Reviews that speak to what a referring hospital cares about: cleanliness,
// cashless processing, arrangements and follow-up.
const referrerReviewAuthors = ["Ramesh Bogam", "Sandip Rasal", "Anand Patil"];
const referrerReviews = googleReviews.filter((review) =>
  referrerReviewAuthors.includes(review.author)
);

const SectionHeading = ({
  label,
  title,
  id,
  intro,
}: {
  label: string;
  title: string;
  id: string;
  intro?: string;
}) => (
  <div className="mb-10 text-center">
    <p className="mb-2 text-sm font-medium uppercase text-clinic-dark">{label}</p>
    <h2 className="text-3xl font-bold" id={id}>
      {title}
    </h2>
    {intro && <p className="mx-auto mt-2 max-w-lg text-gray-500">{intro}</p>}
  </div>
);

export default function ForHospitalPage() {
  const { phone, email, address } = siteConfig.contact;
  const rating = puneConfig.rating;

  return (
    <>
      {/* Hero */}
      <section
        aria-labelledby="hospital-heading"
        className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-10 lg:grid-cols-2 lg:py-16"
      >
        <div className="max-lg:text-center">
          <Badge className="border-transparent bg-clinic-primary/10 px-3 py-1 text-clinic-dark">
            For hospitals &amp; referring doctors
          </Badge>
          <h1
            className="mt-5 max-w-xl text-4xl font-bold leading-tight text-clinic-accent md:text-5xl xl:text-6xl max-lg:mx-auto"
            id="hospital-heading"
          >
            Surgical care your patients can{" "}
            <span className="text-clinic-dark">count on</span>
          </h1>
          <p className="mt-5 max-w-xl leading-relaxed text-gray-600 max-lg:mx-auto">
            Experienced surgeons, modern equipment, cashless care and same-day
            discharge, with follow-up shared back to you. Here is what we bring
            to the patients you send us.
          </p>
          <div className="mt-7 flex flex-wrap gap-3 max-lg:justify-center">
            <Button
              asChild
              className="rounded-full bg-clinic-secondary px-6 text-white hover:bg-clinic-secondaryDark"
            >
              <Link href="/contact">
                Talk to our team
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              className="rounded-full border-2 border-clinic-accent bg-transparent px-6 text-clinic-accent hover:bg-clinic-accent hover:text-white"
            >
              <a href={`tel:${phone.primary}`}>
                <Phone aria-hidden="true" />
                {phone.primary}
              </a>
            </Button>
          </div>
        </div>

        <HospitalScene />
      </section>

      {/* Numbers */}
      <section aria-label="Total Surgicare in numbers" className="mx-auto max-w-7xl px-5 pb-16">
        <dl className="grid gap-8 rounded-3xl bg-clinic-dark p-8 text-white sm:grid-cols-2 lg:grid-cols-4 lg:p-12">
          {hospitalStats.map((stat) => (
            <div key={stat.label} className="text-center lg:text-left">
              <dd className="text-4xl font-bold lg:text-5xl">{stat.value}</dd>
              <dt className="mt-2 font-semibold">{stat.label}</dt>
              <p className="mt-1 text-sm text-white/80">{stat.note}</p>
            </div>
          ))}
        </dl>
      </section>

      {/* Why refer */}
      <section aria-labelledby="why-heading" className="w-full bg-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHeading
            id="why-heading"
            intro="What the doctor who sends the patient can rely on."
            label="Why refer to us"
            title="Four promises we keep"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {advantages.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-xl"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-clinic-primary/10 text-clinic-dark">
                  <item.icon aria-hidden="true" className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-clinic-accent">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment */}
      <section aria-labelledby="equipment-heading" className="mx-auto max-w-7xl px-5 py-16">
        <SectionHeading
          id="equipment-heading"
          intro="Modern tools mean most procedures are keyhole or day-care."
          label="Equipment & facility"
          title="Built for safe, modern surgery"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {equipment.map((item) => (
            <div
              key={item.name}
              className="flex items-start gap-4 rounded-2xl border border-clinic-primary/30 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-clinic-primary text-clinic-accent">
                <item.icon aria-hidden="true" className="h-6 w-6" />
              </span>
              <div>
                <h3 className="font-semibold text-clinic-accent">{item.name}</h3>
                <p className="mt-1 text-sm text-gray-600">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Specialties */}
      <section
        aria-labelledby="specialties-heading"
        className="w-full bg-gray-50 py-16"
      >
        <div className="mx-auto max-w-5xl px-5">
          <SectionHeading
            id="specialties-heading"
            label="Specialities"
            title="Specialities we take referrals for"
          />
          <ul className="flex flex-wrap justify-center gap-3">
            {specialties.map((item) => (
              <li
                key={item.title}
                className="rounded-full border border-clinic-primary/40 bg-white px-5 py-2.5 text-sm text-clinic-accent"
              >
                <span className="font-semibold">{item.title}</span>
                <span className="ml-2 text-gray-600">
                  {item.items.length} procedure{item.items.length > 1 ? "s" : ""}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Doctors */}
      <section aria-labelledby="team-heading" className="mx-auto max-w-7xl px-5 py-16">
        <SectionHeading
          id="team-heading"
          intro="Specialists who perform these procedures every week."
          label="Our doctors"
          title="The surgeons behind every referral"
        />
        <div className="flex flex-wrap justify-center gap-6">
          {doctors.map((doctor) => (
            <DoctorCard
              key={doctor.slug}
              className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
              doctor={doctor}
            />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-clinic-dark hover:underline"
            href="/doctors"
          >
            See the full team
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Reviews */}
      <section aria-labelledby="reviews-heading" className="w-full bg-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHeading
            id="reviews-heading"
            label="Testimonials"
            title="What patients say on Google"
          />
          {rating && (
            <div className="mb-8 flex items-center justify-center gap-3">
              <span className="text-4xl font-bold text-clinic-accent">{rating.value}</span>
              <div>
                <Stars rating={5} />
                <span className="mt-1 block text-sm text-gray-600">
                  {rating.reviewCount} Google reviews
                </span>
              </div>
            </div>
          )}
          <div className="grid gap-6 md:grid-cols-3">
            {referrerReviews.map((review) => (
              <ReviewCard key={review.author} review={review} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <a
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-clinic-dark hover:underline"
              href={GOOGLE_REVIEWS_URL}
              rel="noopener noreferrer"
              target="_blank"
            >
              Read all reviews on Google
              <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section aria-labelledby="partner-heading" className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid gap-8 rounded-3xl bg-clinic-dark p-8 text-white lg:grid-cols-2 lg:p-12">
          <div>
            <h2 className="text-3xl font-bold" id="partner-heading">
              Let&apos;s talk about your patients
            </h2>
            <p className="mt-3 max-w-md text-white/85">
              Call, write or visit. We will walk you through the facility, the
              team and how referrals work.
            </p>
            <Button
              asChild
              className="mt-6 rounded-full bg-clinic-secondary px-6 text-clinic-accent hover:bg-white"
            >
              <Link href="/contact">Contact us</Link>
            </Button>
          </div>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <Phone aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-clinic-secondary" />
              <span>
                <a className="hover:underline" href={`tel:${phone.primary}`}>
                  {phone.primary}
                </a>
                <br />
                <a className="hover:underline" href={`tel:${phone.secondary}`}>
                  {phone.secondary}
                </a>
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Mail aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-clinic-secondary" />
              <a className="hover:underline" href={`mailto:${email.primary}`}>
                {email.primary}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-clinic-secondary" />
              {address.full}
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}

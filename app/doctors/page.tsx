import type { Metadata } from "next";
import Link from "next/link";

import DoctorCard from "@/components/doctors/DoctorCard";
import { doctors } from "@/components/data/doctors";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Our Doctors",
  description:
    "Meet the surgeons and specialists at Total Surgicare: experienced consultants in general and laparoscopic surgery, urology, proctology, gynaecology and aesthetics.",
  alternates: { canonical: "https://totalsurgicare.com/doctors" },
  openGraph: {
    title: "Our Doctors - Total Surgicare",
    description:
      "Meet the surgeons and specialists at Total Surgicare in Pune and Mumbai.",
    url: "https://totalsurgicare.com/doctors",
  },
};

export default function DoctorsPage() {
  return (
    <section
      aria-labelledby="doctors-heading"
      className="mx-auto max-w-7xl px-5 py-14"
    >
      <header className="mb-12 text-center">
        <p className="mb-2 text-sm font-medium uppercase text-clinic-dark">
          Our doctors
        </p>
        <h1 className="text-4xl font-bold text-clinic-accent md:text-5xl" id="doctors-heading">
          The people behind your care
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-gray-600">
          Every consultation and every operation is led by a specialist who
          performs that procedure regularly, from first examination to the
          follow-up visit.
        </p>
      </header>

      <div className="flex flex-wrap justify-center gap-6">
        {doctors.map((doctor) => (
          <DoctorCard
            key={doctor.slug}
            className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
            doctor={doctor}
          />
        ))}
      </div>

      <aside className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl bg-clinic-dark px-8 py-10 text-white sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold">Not sure which specialist you need?</h2>
          <p className="mt-2 max-w-lg text-sm text-white/85">
            Tell us your symptoms and our team will point you to the right
            doctor.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button
            asChild
            className="rounded-full bg-clinic-secondary px-6 text-clinic-accent hover:bg-white"
          >
            <Link href="/contact">Book an appointment</Link>
          </Button>
          <Button
            asChild
            className="rounded-full border border-white/50 bg-transparent px-6 text-white hover:bg-white hover:text-clinic-accent"
          >
            <a href={`tel:${siteConfig.contact.phone.primary}`}>
              Call {siteConfig.contact.phone.primary}
            </a>
          </Button>
        </div>
      </aside>
    </section>
  );
}

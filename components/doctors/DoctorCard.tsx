import Image from "next/image";
import { Award, Languages } from "lucide-react";

import DoctorAvatar from "@/components/doctors/DoctorAvatar";
import type { Doctor } from "@/components/data/doctors";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface DoctorCardProps {
  doctor: Doctor;
  className?: string;
}

export default function DoctorCard({ doctor, className }: DoctorCardProps) {
  const { name, role, qualifications, experience, focus, languages, avatar, photo } =
    doctor;

  return (
    <article
      className={cn(
        "flex h-full flex-col items-center rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm transition-shadow duration-300 hover:shadow-xl",
        className
      )}
    >
      <div className="relative h-40 w-40 shrink-0 overflow-hidden rounded-full shadow-md ring-4 ring-white">
        {photo ? (
          <Image
            alt={`Portrait of ${name}`}
            className="object-cover"
            fill
            sizes="160px"
            src={photo}
          />
        ) : (
          <DoctorAvatar className="h-full w-full" id={doctor.slug} spec={avatar} />
        )}
      </div>

      <span className="relative -mt-3 rounded-full bg-clinic-secondary px-3 py-1 text-xs font-semibold text-clinic-accent">
        {experience} experience
      </span>

      <h3 className="mt-4 text-xl font-bold text-clinic-accent">{name}</h3>
      <p className="mt-1 text-sm font-medium text-clinic-dark">{role}</p>

      <p className="mt-3 flex items-start justify-center gap-2 text-sm text-gray-600">
        <Award aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-clinic-dark" />
        {qualifications}
      </p>

      <ul className="mt-4 flex flex-wrap justify-center gap-1.5">
        {focus.map((item) => (
          <li key={item}>
            <Badge className="border-clinic-primary/30 bg-clinic-primary/5 font-medium text-clinic-accent" variant="outline">
              {item}
            </Badge>
          </li>
        ))}
      </ul>

      <p className="mt-auto flex items-center gap-2 pt-5 text-xs text-gray-600">
        <Languages aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
        {languages.join(" · ")}
      </p>
    </article>
  );
}

import Image from "next/image";
import { Award, Languages, UserRound } from "lucide-react";

import DoctorAvatar from "@/components/doctors/DoctorAvatar";
import type { Doctor } from "@/components/data/doctors";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface DoctorCardProps {
  doctor: Doctor;
  className?: string;
}

const Portrait = ({ doctor: { slug, name, avatar, photo } }: { doctor: Doctor }) => {
  if (photo) {
    return (
      <Image
        fill
        alt={`Portrait of ${name}`}
        className="object-cover"
        sizes="160px"
        src={photo}
      />
    );
  }

  if (avatar) {
    return <DoctorAvatar className="h-full w-full" id={slug} spec={avatar} />;
  }

  return (
    <span className="grid h-full w-full place-items-center bg-clinic-primary/10 text-clinic-dark">
      <UserRound aria-hidden="true" className="h-16 w-16" />
    </span>
  );
};

export default function DoctorCard({ doctor, className }: DoctorCardProps) {
  const { name, role, qualifications, focus, languages } = doctor;

  return (
    <article
      className={cn(
        "flex h-full flex-col items-center rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm transition-shadow duration-300 hover:shadow-xl",
        className
      )}
    >
      <div className="relative h-40 w-40 shrink-0 overflow-hidden rounded-full shadow-md ring-4 ring-white">
        <Portrait doctor={doctor} />
      </div>

      <h2 className="mt-4 text-xl font-bold text-clinic-accent">{name}</h2>
      {role && (
        <p className="mt-1 text-sm font-medium text-clinic-dark">{role}</p>
      )}

      {qualifications && (
        <p className="mt-3 flex items-start justify-center gap-2 text-sm text-gray-600">
          <Award aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-clinic-dark" />
          {qualifications}
        </p>
      )}

      {focus && (
        <ul className="mt-4 flex flex-wrap justify-center gap-1.5">
          {focus.map((item) => (
            <li key={item}>
              <Badge className="border-clinic-primary/30 bg-clinic-primary/5 font-medium text-clinic-accent" variant="outline">
                {item}
              </Badge>
            </li>
          ))}
        </ul>
      )}

      {languages && (
        <p className="mt-auto flex items-center gap-2 pt-5 text-xs text-gray-600">
          <Languages aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
          {languages.join(" · ")}
        </p>
      )}
    </article>
  );
}

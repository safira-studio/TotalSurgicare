// PLACEHOLDER: apart from hospitalStats, every qualification, claim and
// equipment name in this file is
// launch filler, not verified clinic data. Replace it before the pages are promoted to hospitals or referring doctors.

import {
  BedDouble,
  Building2,
  ClipboardCheck,
  Droplets,
  ShieldCheck,
  Stethoscope,
  Video,
  Zap,
  type LucideIcon,
} from "lucide-react";

export interface HospitalStat {
  value: string;
  label: string;
  note: string;
}

// Same team-confirmed figures as the homepage (components/home/ConfirmedStats).
export const hospitalStats: HospitalStat[] = [
  { value: "200+", label: "Surgeries coordinated", note: "Across our specialities" },
  { value: "8", label: "Partner hospitals", note: "For admissions and surgery" },
  { value: "2", label: "Cities served", note: "Pune and Mumbai" },
];

export interface Equipment {
  icon: LucideIcon;
  name: string;
  detail: string;
}

export const equipment: Equipment[] = [
  { icon: Video, name: "HD laparoscopy tower", detail: "Keyhole surgery for hernia, gallbladder and appendix" },
  { icon: ShieldCheck, name: "Surgical stapler systems", detail: "Stitch-free circumcision and piles procedures" },
  { icon: Zap, name: "Proctology laser", detail: "Day-care treatment for fistula and fissure" },
  { icon: Droplets, name: "RIRS / ureteroscopy suite", detail: "Kidney stone removal without open surgery" },
  { icon: Building2, name: "Modular operation theatre", detail: "Filtered air and sterile-zone workflow" },
  { icon: BedDouble, name: "Recovery and day-care beds", detail: "Monitored post-op care with same-day discharge" },
];

export interface Advantage {
  icon: LucideIcon;
  title: string;
  body: string;
}

export const advantages: Advantage[] = [
  {
    icon: Stethoscope,
    title: "Experienced surgeons",
    body: "Specialist surgeons for every department, so a referred patient is operated on by the person who does that procedure every week.",
  },
  {
    icon: ShieldCheck,
    title: "Cashless and transparent",
    body: "Cashless facility and upfront package pricing. Patients consistently tell us there were no hidden charges.",
  },
  {
    icon: BedDouble,
    title: "Same-day discharge",
    body: "Minimally invasive techniques mean most day-care patients walk out the same day, with precautions explained clearly.",
  },
  {
    icon: ClipboardCheck,
    title: "Follow-up you can trust",
    body: "We report back to the referring doctor and stay in touch with the patient through recovery.",
  },
];

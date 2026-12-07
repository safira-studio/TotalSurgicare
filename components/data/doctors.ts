// PLACEHOLDER: names (other than the surname "Adhikari", which appears in real
// Google reviews), qualifications and experience are launch filler. Add `photo`
// (a /public path) once real portraits exist; until then the card draws an
// illustrated portrait from `avatar`.

export type HairStyle = "side-part" | "receding" | "long" | "bob";
export type Attire = "tie" | "scrubs";

/** Drives the illustrated portrait drawn when a doctor has no `photo`. */
export interface AvatarSpec {
  skin: string;
  hair: string;
  hairStyle: HairStyle;
  attire: Attire;
  /** Tie or scrub colour. */
  accent: string;
  /** Inner and outer colours of the backdrop. */
  background: readonly [string, string];
  glasses?: boolean;
  beard?: boolean;
  mustache?: boolean;
  earrings?: boolean;
}

export interface Doctor {
  slug: string;
  name: string;
  role: string;
  qualifications: string;
  experience: string;
  focus: string[];
  languages: string[];
  avatar: AvatarSpec;
  photo?: string;
}

export const doctors: Doctor[] = [
  {
    slug: "dr-adhikari",
    avatar: { skin: "#C98E62", hair: "#9DA3A9", hairStyle: "receding", attire: "tie", accent: "#1B2A41", background: ["#E8F8FA", "#B9E6EC"], glasses: true },
    name: "Dr. Adhikari",
    role: "Senior Consultant Surgeon",
    qualifications: "MBBS, MS (General Surgery)",
    experience: "15+ years",
    focus: ["Circumcision", "Hernia", "Laparoscopy"],
    languages: ["English", "Hindi", "Marathi"],
  },
  {
    slug: "dr-meera-kulkarni",
    avatar: { skin: "#D9A27A", hair: "#2A1B17", hairStyle: "long", attire: "scrubs", accent: "#0FA3B1", background: ["#FFF4DE", "#FFDFA3"], earrings: true },
    name: "Dr. Meera Kulkarni",
    role: "Consultant Gynaecologist",
    qualifications: "MBBS, MS (Obstetrics & Gynaecology)",
    experience: "12+ years",
    focus: ["Hysterectomy", "Myomectomy", "PCOS"],
    languages: ["English", "Hindi", "Marathi"],
  },
  {
    slug: "dr-rohan-deshpande",
    avatar: { skin: "#B47A4E", hair: "#1C1714", hairStyle: "side-part", attire: "tie", accent: "#0A8E9A", background: ["#E9F7F0", "#BFE8D6"], beard: true },
    name: "Dr. Rohan Deshpande",
    role: "Consultant Urologist",
    qualifications: "MBBS, MS, MCh (Urology)",
    experience: "10+ years",
    focus: ["Kidney stones", "Prostate", "Stapler circumcision"],
    languages: ["English", "Hindi", "Marathi"],
  },
  {
    slug: "dr-anil-joshi",
    avatar: { skin: "#C68B5E", hair: "#3F3A3A", hairStyle: "side-part", attire: "tie", accent: "#7A2E3A", background: ["#FFF4DE", "#FFDFA3"], mustache: true },
    name: "Dr. Anil Joshi",
    role: "Consultant Proctologist",
    qualifications: "MBBS, MS (General Surgery)",
    experience: "11+ years",
    focus: ["Piles", "Fissure", "Fistula"],
    languages: ["English", "Hindi", "Marathi"],
  },
  {
    slug: "dr-sana-sheikh",
    avatar: { skin: "#A86F49", hair: "#241713", hairStyle: "bob", attire: "scrubs", accent: "#1B2A41", background: ["#E8F8FA", "#B9E6EC"], earrings: true },
    name: "Dr. Sana Sheikh",
    role: "Consultant Vascular & Aesthetic Surgeon",
    qualifications: "MBBS, MS, MCh (Plastic Surgery)",
    experience: "8+ years",
    focus: ["Varicose veins", "Lipoma", "Breast lump"],
    languages: ["English", "Hindi", "Urdu"],
  },
];

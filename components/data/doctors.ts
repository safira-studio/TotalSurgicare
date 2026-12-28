// Only Dr. Tabish may be named on the site (team decision, 16 Dec 2026), and no
// years-of-experience claims. Add role, qualifications and photo (a /public
// path) once the team sends them; the card shows only what is filled in.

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
  role?: string;
  qualifications?: string;
  focus?: string[];
  languages?: string[];
  avatar?: AvatarSpec;
  photo?: string;
}

export const doctors: Doctor[] = [{ slug: "dr-tabish", name: "Dr. Tabish" }];

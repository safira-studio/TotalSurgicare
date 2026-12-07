import type { CityReview } from "@/components/city/types";

/** Public Google Maps listing these reviews were copied from. */
export const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps/place/Total+Surgicare/@18.4813308,73.9008733,17z/data=!4m8!3m7!1s0x3bc2eb1bf2ec14fb:0xf10313b1c3d3ac2c!8m2!3d18.4813257!4d73.9034536!9m1!1b1!16s%2Fg%2F11x7qck917";

/**
 * Real Google reviews, transcribed verbatim from the Maps listing. Reviews that
 * name a doctor or partner hospital are left out (the site may not name them). Relative
 * dates ("7 months ago") are left out on purpose — they go stale. Refresh by
 * hand when newer reviews should be shown.
 */
export const googleReviews: CityReview[] = [
  {
    author: "Uncharted India",
    rating: 5,
    treatment: "Stapler circumcision",
    content:
      "My friend had stapler circumcision at Total Surgicare and the experience was excellent. The doctors and staff were very caring and professional. The procedure was quick, safe, and almost painless. Everything was explained clearly before and after surgery. Same-day discharge and fast recovery made it very convenient. The clinic is clean and well organized. I would definitely recommend Total Surgicare to anyone looking for advanced and stress-free treatment.",
  },
  {
    author: "Ramesh Barage",
    rating: 5,
    treatment: "Circumcision",
    content:
      "Best experience about circumption, I'm very shy but there behavior is very good. Cool conversation between doctor and me that's why I feel safe there in OT. Before I talk to them I'm scared but after conversation I'm confident about it, it is very important if you are having foreskin issues. Post surgery they are helping about precautions over all best",
  },
  {
    author: "Shamsundar Puranik",
    rating: 5,
    content:
      "Total Surgicare के माध्यम से Pune में मेरी सर्जरी हुई। खर्च बहुत reasonable था और कोई hidden charges नहीं थे। सर्जरी reputed hospital में हुई और pain भी बहुत कम था। Overall experience बहुत अच्छा रहा। Thanks all team",
  },
  {
    author: "Ramesh Bogam",
    rating: 5,
    content:
      "It is operated by very experienced doctor and follow up was also very good. Secondly, it has been done with a cashless facility with no tension. I highly recommend this to all.",
  },
  {
    author: "Pratik Kamble",
    rating: 5,
    content:
      "Thank you, Doctor, for successfully performing my operation with great care and professionalism. Your support, confidence, and compassionate treatment made my recovery journey easier.",
  },
  {
    author: "Swapnil Viskhande",
    rating: 5,
    treatment: "Circumcision",
    content:
      "Today had my circumcision surgery done Very good service at very low cost.thank u total surgicare",
  },
];

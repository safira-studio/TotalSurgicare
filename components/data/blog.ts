// PLACEHOLDER: articles are original launch drafts on common patient questions.
// Have a surgeon medically review each one before the blog is promoted.

export type BlogArtKey = "pulse" | "cells" | "orbit" | "drops" | "shield";

interface BlogPostBase {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
}

export interface BlogSectionBlock {
  heading: string;
  paragraphs: string[];
}

export interface ArticlePost extends BlogPostBase {
  kind: "article";
  art: BlogArtKey;
  readMinutes: number;
  sections: BlogSectionBlock[];
}

export interface VideoPost extends BlogPostBase {
  kind: "video";
  videoUrl: string;
  thumbnail: string;
}

export type BlogPost = ArticlePost | VideoPost;

export const blogPosts: BlogPost[] = [
  {
    kind: "article",
    slug: "piles-fissure-fistula-how-to-tell-them-apart",
    title: "Piles, fissure or fistula? How to tell them apart",
    excerpt:
      "Bleeding, pain and swelling around the anus have different causes. Here is what each condition usually feels like and when to see a surgeon.",
    category: "Proctology",
    date: "2026-10-08",
    art: "pulse",
    readMinutes: 4,
    sections: [
      {
        heading: "Three problems, one embarrassing area",
        paragraphs: [
          "Many people put off seeing a doctor for anal symptoms because they are embarrassed. That delay is the biggest reason simple problems become painful ones. Piles, fissures and fistulas are all common, and all treatable.",
        ],
      },
      {
        heading: "Piles (haemorrhoids)",
        paragraphs: [
          "Piles are swollen cushions of blood vessels inside or around the anus. The typical sign is bright red blood on the toilet paper or in the bowl, often painless. You may also feel a soft lump or a sense that the bowel has not emptied.",
          "Straining, long toilet sittings and constipation make them worse. Early piles often settle with fibre, fluids and medicine. Larger ones that keep bleeding or prolapse may need a procedure.",
        ],
      },
      {
        heading: "Fissure",
        paragraphs: [
          "A fissure is a small tear in the lining of the anal canal. The pain is the giveaway: sharp, cutting pain during a bowel movement that can burn for hours afterwards, sometimes with a streak of blood.",
          "Fresh fissures often heal with softer stools and prescribed ointment. If the pain keeps returning for weeks, a short surgical procedure usually ends it.",
        ],
      },
      {
        heading: "Fistula",
        paragraphs: [
          "A fistula is an abnormal channel between the inside of the anal canal and the skin nearby. It often follows an abscess. Look for a recurring boil, discharge of pus or fluid, and a small opening on the skin near the anus.",
          "A fistula does not heal by itself. It needs a surgeon to map the channel and treat it, and early treatment keeps the procedure simpler.",
        ],
      },
      {
        heading: "When to book a consultation",
        paragraphs: [
          "See a surgeon if bleeding lasts more than a few days, if pain stops you sitting comfortably, or if you notice repeated discharge. Do not assume bleeding is piles. A short examination is the only way to be sure.",
        ],
      },
    ],
  },
  {
    kind: "article",
    slug: "gallstones-warning-signs-and-treatment",
    title: "Gallstones: warning signs and what keyhole surgery involves",
    excerpt:
      "Pain after fatty meals is not always acidity. Learn the signs of gallstones and how laparoscopic gallbladder removal works.",
    category: "Laparoscopy",
    date: "2026-10-01",
    art: "orbit",
    readMinutes: 4,
    sections: [
      {
        heading: "What gallstones are",
        paragraphs: [
          "The gallbladder stores bile that helps digest fat. Sometimes the bile hardens into stones. Many people carry gallstones for years without symptoms, and those need no treatment.",
        ],
      },
      {
        heading: "Signs worth acting on",
        paragraphs: [
          "Steady pain in the upper right or middle of the abdomen, often after a heavy or oily meal, is the classic sign. The pain can spread to the back or right shoulder and last from thirty minutes to a few hours.",
          "Nausea, vomiting, fever, or yellowing of the eyes alongside the pain means the stone may be blocking a duct or the gallbladder is inflamed. That needs prompt medical attention.",
        ],
      },
      {
        heading: "How it is diagnosed",
        paragraphs: [
          "An ultrasound of the abdomen shows stones and any thickening of the gallbladder wall. Blood tests may be added if a duct blockage is suspected.",
        ],
      },
      {
        heading: "Laparoscopic gallbladder removal",
        paragraphs: [
          "When stones cause repeated attacks, the standard treatment is to remove the gallbladder. The surgeon works through a few small cuts using a camera, which usually means less pain, smaller scars and a faster return to routine than open surgery.",
          "Most patients are up the same day and go home within a day. You can live normally without a gallbladder, with a little attention to heavy fatty meals at first.",
        ],
      },
    ],
  },
  {
    kind: "article",
    slug: "kidney-stones-prevention-and-modern-treatment",
    title: "Kidney stones: prevention and modern treatment options",
    excerpt:
      "Most kidney stones can be prevented with simple habits. If one does need removal, modern endoscopic methods avoid large cuts.",
    category: "Urology",
    date: "2026-09-24",
    art: "drops",
    readMinutes: 4,
    sections: [
      {
        heading: "Why stones form",
        paragraphs: [
          "Kidney stones form when minerals in urine crystallise instead of staying dissolved. Not drinking enough water is the most common cause, and hot weather makes it worse.",
        ],
      },
      {
        heading: "Symptoms",
        paragraphs: [
          "A stone that moves into the ureter causes sudden, severe pain in the side and back that comes in waves and may travel to the groin. Other signs are blood in the urine, burning while passing urine, nausea and a constant urge to go.",
        ],
      },
      {
        heading: "Small stones and big stones",
        paragraphs: [
          "Small stones often pass on their own with plenty of fluids and pain relief, under your doctor's guidance. Stones that are large, stuck, infected, or blocking urine flow need removal.",
          "Modern options work through the natural urinary passage or a tiny keyhole in the back, so there is no large incision. The right method depends on the size and position of the stone, which a scan will show.",
        ],
      },
      {
        heading: "Preventing the next one",
        paragraphs: [
          "Aim for pale-yellow urine through the day, which usually means two to three litres of fluid. Go easy on added salt, and ask your doctor whether your stone type calls for changes in diet. Stones return often, so follow-up scans matter.",
        ],
      },
    ],
  },
  {
    kind: "article",
    slug: "hernia-do-you-need-surgery",
    title: "Hernia: do you really need surgery?",
    excerpt:
      "A bulge in the groin or navel rarely goes away on its own. Here is how to judge urgency and what repair looks like.",
    category: "Laparoscopy",
    date: "2026-09-15",
    art: "cells",
    readMinutes: 3,
    sections: [
      {
        heading: "What a hernia is",
        paragraphs: [
          "A hernia happens when tissue pushes through a weak spot in the abdominal wall. You usually see or feel a bulge in the groin, navel or an old surgical scar, often more noticeable when standing, coughing or lifting.",
        ],
      },
      {
        heading: "Why waiting is risky",
        paragraphs: [
          "A hernia does not heal by itself, and it tends to grow slowly. The real danger is the contents getting trapped, which cuts off blood supply. That is a surgical emergency.",
          "Go to a hospital immediately if the bulge becomes hard, tender and cannot be pushed back, or if you have vomiting along with the pain.",
        ],
      },
      {
        heading: "How repair works",
        paragraphs: [
          "Surgery returns the tissue to its place and strengthens the wall, usually with a mesh. It can be done through a single open cut or by laparoscopy with small cuts. Your surgeon will recommend the approach that fits your hernia, age and health.",
          "Most hernia repairs are day-care or a one-night stay, with light activity within days and heavy lifting avoided for a few weeks.",
        ],
      },
    ],
  },
  {
    kind: "article",
    slug: "stapler-circumcision-what-to-expect",
    title: "Stapler circumcision: what to expect before, during and after",
    excerpt:
      "A plain guide to the stitch-free circumcision procedure, from the consultation to the first week of recovery.",
    category: "Urology",
    date: "2026-09-05",
    art: "shield",
    readMinutes: 4,
    sections: [
      {
        heading: "Why people choose it",
        paragraphs: [
          "Circumcision is advised for tight foreskin (phimosis), repeated infections, or when a person simply chooses it. The stapler technique uses a disposable device that cuts and seals the skin in one step, so there are no stitches to remove.",
        ],
      },
      {
        heading: "Before the procedure",
        paragraphs: [
          "You meet the surgeon, ask your questions and have a short check-up. Many patients tell us the most nervous part is the wait, and a calm conversation beforehand makes a real difference. Tell the team about diabetes, blood thinners or allergies.",
        ],
      },
      {
        heading: "The procedure",
        paragraphs: [
          "It is done under local anaesthesia and usually takes around fifteen to thirty minutes. The device is fitted, the skin is sealed and trimmed, and a light dressing is applied. Most patients go home the same day.",
        ],
      },
      {
        heading: "Recovery",
        paragraphs: [
          "Expect mild discomfort and some swelling for the first few days, which prescribed medicine controls. The device ring falls off by itself in the days that follow. Keep the area clean and dry, wear loose clothing, and avoid sexual activity until your surgeon clears you, typically about four weeks.",
          "Call the clinic if you notice heavy bleeding, increasing pain or swelling, fever, or if the ring does not come away in the expected time.",
        ],
      },
    ],
  },
  {
    kind: "video",
    slug: "regain-confidence-with-expert-circumcision-surgery",
    title: "Regain confidence with expert circumcision surgery",
    excerpt:
      "Regain confidence and comfort with expert circumcision surgery. Share your needs, our experts are here to assist you.",
    category: "Surgery",
    date: "2026-06-10",
    videoUrl: "https://www.facebook.com/TotalSurgicare/videos/678314978209117",
    thumbnail: "/thumnail.png",
  },
  {
    kind: "video",
    slug: "upgrade-to-stitchless-circumcision",
    title: "Upgrade to stitchless circumcision",
    excerpt:
      "A safer, faster and more comfortable choice: no stitches, quicker recovery and less swelling.",
    category: "Surgery",
    date: "2026-06-05",
    videoUrl: "https://www.facebook.com/TotalSurgicare/videos/1689671691647697",
    thumbnail: "/thumnail1.png",
  },
  {
    kind: "video",
    slug: "piles-fissures-and-fistulas-common-and-treatable",
    title: "Piles, fissures and fistulas: common and treatable",
    excerpt:
      "These conditions are more common than you think and completely treatable. Early diagnosis means faster, less painful recovery.",
    category: "Proctology",
    date: "2026-06-20",
    videoUrl:
      "https://www.facebook.com/TotalSurgicare/videos/piles-fissures-and-fistulas-are-more-common-than-you-thinkand-completely-treatab/1044080111251237",
    thumbnail: "/thumnail4.png",
  },
  {
    kind: "video",
    slug: "advanced-surgical-care-at-total-surgicare",
    title: "Advanced surgical care at Total Surgicare",
    excerpt:
      "Expertise, quality and advanced surgical care: expert solutions with modern techniques.",
    category: "Surgery",
    date: "2026-05-28",
    videoUrl: "https://www.facebook.com/watch/?v=1446353826336310",
    thumbnail: "/thumnail3.png",
  },
].sort((a, b) => b.date.localeCompare(a.date)) as BlogPost[];

export const articles = blogPosts.filter(
  (post): post is ArticlePost => post.kind === "article"
);

export const findArticle = (slug: string): ArticlePost | undefined =>
  articles.find((post) => post.slug === slug);

export const formatPostDate = (iso: string): string =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

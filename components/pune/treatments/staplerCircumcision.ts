import { MedicalCondition } from "@/types";

export const staplerCircumcisionPune: MedicalCondition = {
  id: "pune-stapler-circumcision",
  slug: "stapler-circumcision",
  name: "Stapler Circumcision",
  overview: {
    title: "Stapler Circumcision in Pune – ZSR Stapler Surgery",
    brief:
      "Stapler and laser circumcision in Pune. Surgery takes 10–15 minutes and recovery is about 1 week.",
    alternateNames: [
      { language: "Hindi", name: "सुन्नत / खतना" },
      { language: "Marathi", name: "सुंता" },
    ],
  },
  aboutCondition: {
    title: "What is Stapler Circumcision?",
    description:
      "Stapler circumcision is a modern surgical technique that removes the foreskin using a specialized circular stapling device instead of traditional cutting and stitching. The ZSR stapler simultaneously cuts and seals the tissue.",
  },
  causes: [
    { title: "Phimosis", description: "Tight foreskin that cannot be retracted normally", icon: "alert-circle" },
    { title: "Recurrent Infections", description: "Frequent balanitis or urinary tract infections", icon: "thermometer" },
    { title: "Religious or Cultural Practice", description: "Elective circumcision by choice", icon: "user" },
    { title: "Paraphimosis", description: "Foreskin stuck behind the glans, causing swelling", icon: "arrow-up" },
    { title: "Hygiene Concerns", description: "Difficulty maintaining cleanliness under the foreskin", icon: "syringe" },
    { title: "Diabetic Patients", description: "Reduced infection risk in diabetics prone to balanitis", icon: "pill" },
  ],
  symptoms: [
    { title: "Pain During Retraction", description: "Difficulty or pain pulling back the foreskin", icon: "thermometer" },
    { title: "Swelling", description: "Redness or swelling around the tip", icon: "arrow-up" },
    { title: "Recurrent Infection", description: "Repeated balanitis episodes", icon: "syringe" },
    { title: "Discomfort During Urination", description: "Ballooning of foreskin while urinating", icon: "pill" },
    { title: "Foul Discharge", description: "Smegma build-up and odor", icon: "image" },
    { title: "Scarring", description: "Tight, fibrous foreskin from repeated inflammation", icon: "alert-circle" },
  ],
  riskFactors: [
    { title: "Untreated Phimosis", description: "Long-standing tight foreskin", icon: "clock" },
    { title: "Poor Hygiene", description: "Increases infection risk", icon: "syringe" },
    { title: "Diabetes", description: "Higher susceptibility to balanitis", icon: "pill" },
    { title: "Chronic Skin Conditions", description: "Lichen sclerosus and similar conditions", icon: "alert-circle" },
    { title: "Recurrent UTIs", description: "Especially in young boys", icon: "thermometer" },
    { title: "Family History", description: "Some anatomical predispositions run in families", icon: "user" },
  ],
  complications: [
    { title: "Recurrent Infections", description: "Ongoing balanitis or UTIs", icon: "thermometer" },
    { title: "Paraphimosis Emergency", description: "Can cut off blood supply to the glans", icon: "alert-circle" },
    { title: "Scarring & Narrowing", description: "Worsens over time without treatment", icon: "image" },
    { title: "Painful Intercourse", description: "In adults with chronic phimosis", icon: "frown" },
    { title: "Difficulty Urinating", description: "Due to foreskin ballooning", icon: "pill" },
    { title: "Increased Cancer Risk", description: "Long-term poor hygiene is a minor risk factor", icon: "syringe" },
  ],
  diagnosis: {
    description:
      "A simple physical examination is usually sufficient to assess foreskin tightness, signs of infection, or scarring, and to confirm suitability for stapler circumcision.",
    methods: [
      "Physical examination of the foreskin and glans",
      "Assessment for signs of infection or scarring",
      "Blood sugar check for diabetic patients",
      "Pre-surgery fitness assessment",
    ],
  },
  treatments: {
    surgical: [
      {
        name: "ZSR Stapler Circumcision",
        description:
          "A circular stapling device removes the foreskin and seals the edges at the same time.",
        benefits: [
          "Minimal bleeding",
          "Home the same day (cash) or 1-day stay (cashless)",
          "Minimal post-op pain",
        ],
        recoveryTime: "2–3 days",
        anesthesia: "Local",
      },
      {
        name: "Conventional Surgical Circumcision",
        description:
          "Traditional method using surgical excision and manual sutures, reserved for complex anatomical cases.",
        benefits: ["Suitable for irregular or scarred foreskin", "Allows precise tissue correction"],
        recoveryTime: "7–10 days",
        anesthesia: "Local or general",
      },
      {
        name: "Laser Circumcision",
        description: "Uses a laser device to remove foreskin with precision and cauterize as it cuts.",
        benefits: ["Reduced bleeding", "Precise, controlled incision"],
        recoveryTime: "4–5 days",
        anesthesia: "Local",
      },
    ],
    nonSurgical: [
      { name: "Keep the Area Dry", description: "Avoid moisture build-up during healing" },
      { name: "Wear Loose Clothing", description: "Reduces friction on the healing site" },
      { name: "Avoid Strenuous Activity", description: "For at least a week post-surgery" },
      { name: "Follow Hygiene Instructions", description: "As advised by your surgeon" },
      { name: "Attend Follow-Up", description: "Ensure proper healing is confirmed" },
      { name: "Avoid Sexual Activity", description: "Until fully healed, as advised" },
    ],
  },
  whyChooseUs: [
    {
      title: "Advanced ZSR Stapler Technique",
      description: "Stapler or laser circumcision, with surgery taking 10–15 minutes.",
    },
    {
      title: "FREE Consultation with Experienced Surgeons",
      description: "Our urologists and surgeons perform both stapler and laser circumcision.",
    },
    {
      title: "Quick, Comfortable Recovery",
      description: "Recovery takes about 1 week.",
    },
    {
      title: "End-to-End Insurance Assistance",
      description: "We manage paperwork and claims so you can focus on recovery.",
    },
  ],
};

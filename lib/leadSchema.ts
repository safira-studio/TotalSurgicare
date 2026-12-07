import { z } from "zod";

export const LEAD_CITIES = ["Pune", "Mumbai", "Other"] as const;
export const INSURANCE_OPTIONS = ["Yes", "No", "Not sure"] as const;

/** One schema for the lead form and for /api/book, so they cannot drift. */
export const leadSchema = z
  .object({
    name: z.string().trim().min(2, "Name is required").max(100),
    phone: z
      .string()
      .trim()
      // Spaces and dashes are allowed: that is how autofill often writes numbers.
      .regex(/^\+?(?:[ -]*[0-9]){10,15}$/, "Please enter a valid phone number"),
    city: z.enum(LEAD_CITIES, {
      errorMap: () => ({ message: "Please select your city" }),
    }),
    otherCity: z.string().trim().max(100).optional(),
    procedure: z.string().min(1, "Please select a procedure").max(100),
    insurance: z.enum(INSURANCE_OPTIONS, {
      errorMap: () => ({ message: "Please choose an option" }),
    }),
    email: z
      .union([
        z.literal(""),
        z.string().trim().email("Please enter a valid email address"),
      ])
      .optional(),
  })
  .refine((lead) => lead.city !== "Other" || Boolean(lead.otherCity), {
    message: "Please tell us your city",
    path: ["otherCity"],
  });

export type Lead = z.infer<typeof leadSchema>;

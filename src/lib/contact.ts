import { z } from "zod";

export const needValues = ["web-design", "ecommerce", "frontend", "other", "not-sure"] as const;

export const needOptions = [
  { value: "web-design", label: "Web design & development" },
  { value: "ecommerce", label: "E-commerce experience" },
  { value: "frontend", label: "Frontend engineering" },
  { value: "other", label: "Something else" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

export const budgetOptions = [
  { value: "under-5k", label: "Under €5,000" },
  { value: "5-10k", label: "€5,000 – €10,000" },
  { value: "10-20k", label: "€10,000 – €20,000" },
  { value: "20k-plus", label: "€20,000+" },
  { value: "unsure", label: "Not sure yet" },
] as const;

const budgetValues = ["", ...budgetOptions.map((option) => option.value)] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(80, "Name is too long."),
  email: z.email("Enter a valid email address."),
  need: z.enum(needValues, "Choose what you need."),
  budget: z.enum(budgetValues),
  details: z
    .string()
    .trim()
    .min(20, "Add a few sentences about the project.")
    .max(4000, "Project details are too long."),
});

export type ContactField = keyof z.infer<typeof contactSchema>;

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<ContactField, string>>;
};

export const initialContactState: ContactState = { status: "idle" };

export const minimumSubmitMs = 1000;

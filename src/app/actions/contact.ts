"use server";

import { Resend } from "resend";
import type { z } from "zod";
import {
  contactSchema,
  minimumSubmitMs,
  type ContactState,
} from "@/lib/contact";

const needLabels: Record<string, string> = {
  "web-design": "Web design & development",
  ecommerce: "E-commerce experience",
  frontend: "Frontend engineering",
  other: "Something else",
  "not-sure": "Not sure yet",
};

const budgetLabels: Record<string, string> = {
  "under-5k": "Under €5,000",
  "5-10k": "€5,000 – €10,000",
  "10-20k": "€10,000 – €20,000",
  "20k-plus": "€20,000+",
  unsure: "Not sure yet",
};

function fieldErrors(error: z.ZodError): ContactState {
  const errors: NonNullable<ContactState["fieldErrors"]> = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !(key in errors)) {
      errors[key as keyof typeof errors] = issue.message;
    }
  }
  return {
    status: "error",
    message: "Check the highlighted fields.",
    fieldErrors: errors,
  };
}

export async function submitInquiry(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: String(formData.get("email") ?? "").trim(),
    need: formData.get("need"),
    budget: String(formData.get("budget") ?? ""),
    details: formData.get("details"),
  });

  if (!parsed.success) return fieldErrors(parsed.error);

  const honeypot = String(formData.get("companyWebsite") ?? "").slice(0, 200).trim();
  const startedAt = Number(formData.get("startedAt"));
  const elapsed = Date.now() - startedAt;
  const tooFast = !Number.isFinite(startedAt) || elapsed < minimumSubmitMs;
  const tooOld = elapsed > 1000 * 60 * 60 * 12;

  if (honeypot || tooFast || tooOld) {
    return {
      status: "error",
      message: "The message could not be sent. Please try again.",
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !from || !to) {
    return {
      status: "error",
      message: "The contact form is not active yet. Email delivery has not been configured.",
    };
  }

  const { name, email, need, budget, details } = parsed.data;
  const safeName = name.replace(/[\r\n]+/g, " ");
  const text = [
    `Name: ${safeName}`,
    `Email: ${email}`,
    `Need: ${needLabels[need] ?? need}`,
    `Budget: ${budget ? (budgetLabels[budget] ?? budget) : "Not provided"}`,
    "",
    details,
  ].join("\n");

  try {
    const resend = new Resend(apiKey);
    const result = await resend.emails.send({
      from,
      to: [to],
      replyTo: email,
      subject: `Project inquiry from ${safeName}`,
      text,
    });

    if (result.error || !result.data?.id) {
      return {
        status: "error",
        message: "The message could not be sent. Please try again.",
      };
    }
  } catch {
    return {
      status: "error",
      message: "The message could not be sent. Please try again.",
    };
  }

  return {
    status: "success",
    message: "Message sent. Lena approves. I’ll get back to you as soon as possible.",
  };
}

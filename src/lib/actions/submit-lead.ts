"use server";

import { contactSchema } from "@/lib/validations/contact-schema";

export const submitLead = async (data: unknown) => {
  const result = contactSchema.safeParse(data);

  if (!result.success) {
    return { success: false };
  }

  console.log("New lead:", result.data);
  return { success: true };
};

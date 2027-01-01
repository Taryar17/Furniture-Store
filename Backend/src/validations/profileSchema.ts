import { z } from "zod";

export const ChangeLanguageSchema = z.object({
  lng: z
    .string()
    .trim()
    .min(2, "Language code must be at least 2 characters long")
    .max(3, "Language code must be at most 3 characters long")
    .regex(/^[a-z]+$/, "Language code must contain only lowercase letters"),
});

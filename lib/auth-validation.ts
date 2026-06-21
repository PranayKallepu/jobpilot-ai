import { z } from "zod";

export const credentialsSchema = z.object({
  email: z.string().trim().toLowerCase().email("Enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

export const registrationSchema = credentialsSchema.extend({
  name: z.string().trim().min(2, "Name must be at least 2 characters."),
});

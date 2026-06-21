import { z } from "zod";

export const JobPortalEnum = z.enum([
  "Company Site",
  "LinkedIn",
  "Wellfound",
  "Naukri",
  "Indeed",
  "Foundit",
  "Referral",
  "Other",
]);

export const JobStatusEnum = z.enum([
  "Applied",
  "Reviewed",
  "In Progress",
  "Interview Scheduled",
  "Offer Received",
  "Hired",
  "Rejected",
  "Cancelled",
]);

export const applicationSchema = z.object({
  company: z.string().trim().min(1, "Company name is required"),
  role: z.string().trim().min(1, "Role is required"),
  jobPortal: JobPortalEnum,
  status: JobStatusEnum,
  notes: z.string().trim().optional().or(z.literal("")),
  jobDescription: z.string().trim().optional().or(z.literal("")),
});

export type ApplicationInput = z.infer<typeof applicationSchema>;

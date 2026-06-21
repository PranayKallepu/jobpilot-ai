"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createApplication, updateApplication } from "@/lib/actions/applications";
import { JobPortalEnum, JobStatusEnum } from "@/lib/validations/application";
import { ArrowLeft, Loader2, Sparkles } from "lucide-react";
import Link from "next/link";

interface ApplicationFormProps {
  initialData?: {
    id: string;
    company: string;
    role: string;
    jobPortal: string;
    status: string;
    notes?: string | null;
    jobDescription?: string | null;
  };
}

export default function ApplicationForm({ initialData }: ApplicationFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    company: initialData?.company || "",
    role: initialData?.role || "",
    jobPortal: initialData?.jobPortal || "LinkedIn",
    status: initialData?.status || "Applied",
    notes: initialData?.notes || "",
    jobDescription: initialData?.jobDescription || "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.company.trim() || !formData.role.trim()) {
      setError("Company name and Role are required.");
      return;
    }

    startTransition(async () => {
      let result;
      if (initialData?.id) {
        result = await updateApplication(initialData.id, formData as any);
      } else {
        result = await createApplication(formData as any);
      }

      if (result.success) {
        router.push("/dashboard");
      } else {
        setError(result.error || "Something went wrong. Please try again.");
      }
    });
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <Link
        href="/dashboard"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Dashboard
      </Link>

      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm hover-glow">
        {/* Card Header with a sleek gradient accent */}
        <div className="relative bg-gradient-to-r from-primary/10 via-primary/5 to-transparent p-6 sm:p-8">
          <div className="absolute top-0 right-0 p-4">
            <Sparkles className="h-6 w-6 text-primary animate-pulse-subtle" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            {initialData ? "Edit Job Application" : "Track New Job Application"}
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {initialData
              ? "Update the details of your job application stage and notes."
              : "Enter the company, role, and details of the position you applied for."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 p-6 sm:p-8">
          {error && (
            <div className="rounded-lg bg-destructive/10 p-3.5 text-sm font-medium text-destructive">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="company" className="block text-sm font-medium text-foreground">
                Company Name *
              </label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                required
                disabled={isPending}
                placeholder="e.g. Google"
                className="mt-1.5 block w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-foreground shadow-sm transition-all focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary disabled:opacity-50"
              />
            </div>

            <div>
              <label htmlFor="role" className="block text-sm font-medium text-foreground">
                Role *
              </label>
              <input
                type="text"
                id="role"
                name="role"
                value={formData.role}
                onChange={handleChange}
                required
                disabled={isPending}
                placeholder="e.g. Software Engineer"
                className="mt-1.5 block w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-foreground shadow-sm transition-all focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary disabled:opacity-50"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="jobPortal" className="block text-sm font-medium text-foreground">
                Job Portal
              </label>
              <select
                id="jobPortal"
                name="jobPortal"
                value={formData.jobPortal}
                onChange={handleChange}
                disabled={isPending}
                className="mt-1.5 block w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground shadow-sm transition-all focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary disabled:opacity-50"
              >
                {JobPortalEnum.options.map((portal) => (
                  <option key={portal} value={portal}>
                    {portal}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="status" className="block text-sm font-medium text-foreground">
                Status
              </label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                disabled={isPending}
                className="mt-1.5 block w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground shadow-sm transition-all focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary disabled:opacity-50"
              >
                {JobStatusEnum.options.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="jobDescription" className="block text-sm font-medium text-foreground">
              Job Description
            </label>
            <textarea
              id="jobDescription"
              name="jobDescription"
              value={formData.jobDescription}
              onChange={handleChange}
              rows={5}
              disabled={isPending}
              placeholder="Paste the job description here. This helps in tailoring your resume later."
              className="mt-1.5 block w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-foreground shadow-sm transition-all focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary disabled:opacity-50 resize-y"
            />
          </div>

          <div>
            <label htmlFor="notes" className="block text-sm font-medium text-foreground">
              Notes
            </label>
            <textarea
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows={3}
              disabled={isPending}
              placeholder="Add key info like contact names, referral details, or schedule info."
              className="mt-1.5 block w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-foreground shadow-sm transition-all focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary disabled:opacity-50 resize-y"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-border">
            <Link
              href="/dashboard"
              className="rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-foreground hover:bg-muted/50 transition-colors"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={isPending}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/95 disabled:opacity-50"
            >
              {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
              {initialData ? "Save Changes" : "Add Application"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

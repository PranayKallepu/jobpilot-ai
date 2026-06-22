"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { updateApplication, deleteApplication } from "@/lib/actions/applications";
import { JobStatusEnum } from "@/lib/validations/application";
import {
  ArrowLeft,
  Building2,
  Calendar,
  Edit2,
  Trash2,
  Loader2,
  FileText,
  FileSpreadsheet,
  BrainCircuit,
  Save,
  X,
  Sparkles,
  ClipboardList
} from "lucide-react";
import Link from "next/link";

interface ResumeVersion {
  id: string;
  name: string;
  createdAt: Date;
}

interface ResumeAnalysis {
  id: string;
  atsScore: number;
  createdAt: Date;
}

interface Application {
  id: string;
  company: string;
  role: string;
  jobPortal: string | null;
  status: string;
  notes: string | null;
  jobDescription: string | null;
  createdAt: Date;
  updatedAt: Date;
  resumeVersion?: ResumeVersion | null;
  analyses: ResumeAnalysis[];
}

interface ApplicationDetailsProps {
  application: Application;
}

const statusColors: Record<string, { bg: string; text: string; border: string }> = {
  Applied: { bg: "bg-blue-50/50 dark:bg-blue-950/20", text: "text-blue-700 dark:text-blue-300", border: "border-blue-200/50 dark:border-blue-900/30" },
  Reviewed: { bg: "bg-purple-50/50 dark:bg-purple-950/20", text: "text-purple-700 dark:text-purple-300", border: "border-purple-200/50 dark:border-purple-900/30" },
  "In Progress": { bg: "bg-amber-50/50 dark:bg-amber-950/20", text: "text-amber-700 dark:text-amber-300", border: "border-amber-200/50 dark:border-amber-900/30" },
  "Interview Scheduled": { bg: "bg-indigo-50/50 dark:bg-indigo-950/20", text: "text-indigo-700 dark:text-indigo-300", border: "border-indigo-200/50 dark:border-indigo-900/30" },
  "Offer Received": { bg: "bg-emerald-50/50 dark:bg-emerald-950/20", text: "text-emerald-700 dark:text-emerald-300", border: "border-emerald-200/50 dark:border-emerald-900/30" },
  Hired: { bg: "bg-green-50/50 dark:bg-green-950/20", text: "text-green-700 dark:text-green-300", border: "border-green-200/50 dark:border-green-900/30" },
  Rejected: { bg: "bg-rose-50/50 dark:bg-rose-950/20", text: "text-rose-700 dark:text-rose-300", border: "border-rose-200/50 dark:border-rose-900/30" },
  Cancelled: { bg: "bg-zinc-100/50 dark:bg-zinc-800/20", text: "text-zinc-600 dark:text-zinc-400", border: "border-zinc-200/50 dark:border-zinc-700/30" },
};

export default function ApplicationDetails({ application }: ApplicationDetailsProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  // Inline status state
  const [currentStatus, setCurrentStatus] = useState(application.status);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  // Inline notes states
  const [isEditingNotes, setIsEditingNotes] = useState(false);
  const [notesText, setNotesText] = useState(application.notes || "");
  const [updatingNotes, setUpdatingNotes] = useState(false);

  const handleStatusChange = async (newStatus: string) => {
    setUpdatingStatus(true);
    const result = await updateApplication(application.id, { status: newStatus as any });
    setUpdatingStatus(false);
    if (result.success) {
      setCurrentStatus(newStatus);
      router.refresh();
    } else {
      alert(result.error || "Failed to update status");
    }
  };

  const handleSaveNotes = async () => {
    setUpdatingNotes(true);
    const result = await updateApplication(application.id, { notes: notesText });
    setUpdatingNotes(false);
    if (result.success) {
      setIsEditingNotes(false);
      router.refresh();
    } else {
      alert(result.error || "Failed to save notes");
    }
  };

  const handleDelete = () => {
    if (!confirm("Are you sure you want to delete this application?")) return;

    startTransition(async () => {
      const result = await deleteApplication(application.id);
      if (result.success) {
        router.push("/dashboard");
      } else {
        alert(result.error || "Failed to delete application");
      }
    });
  };

  const statusConfig = statusColors[currentStatus] || {
    bg: "bg-muted",
    text: "text-muted-foreground",
    border: "border-border",
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header section with back link and buttons */}
      <div className="mb-8">
        <Link
          href="/dashboard"
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Applications
        </Link>

        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-b border-border pb-6">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/5 text-primary border border-primary/10 shadow-sm">
              <Building2 className="h-7 w-7" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-foreground leading-tight">
                {application.company}
              </h1>
              <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">{application.role}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-border" />
                <span className="flex items-center gap-1">
                  <FileSpreadsheet className="h-4 w-4" />
                  {application.jobPortal || "Other"}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-border" />
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  Applied: {new Date(application.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={`/dashboard/applications/${application.id}/edit`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground hover:bg-muted/50 transition-colors shadow-sm"
            >
              <Edit2 className="h-4 w-4" />
              Edit details
            </Link>
            <button
              onClick={handleDelete}
              disabled={isPending}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold text-destructive hover:bg-destructive/5 hover:text-destructive transition-colors shadow-sm disabled:opacity-50"
            >
              {isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Trash2 className="h-4 w-4" />
              )}
              Delete
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Left main pane (Job Description and Notes) */}
        <div className="space-y-8 lg:col-span-2">
          {/* Job Description Card */}
          <div className="rounded-2xl border border-border bg-card shadow-sm hover-glow overflow-hidden">
            <div className="border-b border-border bg-muted/20 px-6 py-4.5">
              <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
                <ClipboardList className="h-5 w-5 text-primary" />
                Job Description
              </h2>
            </div>
            <div className="p-6">
              {application.jobDescription ? (
                <div className="prose prose-sm dark:prose-invert max-w-none text-muted-foreground whitespace-pre-wrap leading-relaxed">
                  {application.jobDescription}
                </div>
              ) : (
                <div className="text-center py-10">
                  <p className="text-sm text-muted-foreground">No job description provided.</p>
                  <Link
                    href={`/dashboard/applications/${application.id}/edit`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    Add Description
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Notes Card with inline editing */}
          <div className="rounded-2xl border border-border bg-card shadow-sm hover-glow overflow-hidden">
            <div className="flex items-center justify-between border-b border-border bg-muted/20 px-6 py-4">
              <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                Application Notes
              </h2>
              {!isEditingNotes && (
                <button
                  onClick={() => setIsEditingNotes(true)}
                  className="text-sm font-semibold text-primary hover:underline"
                >
                  Edit Notes
                </button>
              )}
            </div>
            <div className="p-6">
              {isEditingNotes ? (
                <div className="space-y-4">
                  <textarea
                    rows={4}
                    value={notesText}
                    onChange={(e) => setNotesText(e.target.value)}
                    placeholder="Add interviews stages details, contacts, tasks..."
                    className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-foreground shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => {
                        setNotesText(application.notes || "");
                        setIsEditingNotes(false);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-border bg-card px-3 py-1.5 text-sm font-medium text-foreground hover:bg-muted"
                    >
                      <X className="h-4 w-4" />
                      Cancel
                    </button>
                    <button
                      onClick={handleSaveNotes}
                      disabled={updatingNotes}
                      className="inline-flex items-center gap-1 rounded-lg bg-primary px-3.5 py-1.5 text-sm font-semibold text-primary-foreground shadow hover:bg-primary/95 disabled:opacity-50"
                    >
                      {updatingNotes ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Save className="h-4 w-4" />
                      )}
                      Save Notes
                    </button>
                  </div>
                </div>
              ) : application.notes ? (
                <p className="text-sm text-muted-foreground whitespace-pre-wrap leading-relaxed">
                  {application.notes}
                </p>
              ) : (
                <p className="text-sm text-muted-foreground text-center py-6">
                  Add custom interview preparation notes or contact details.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Right sidebar pane (Status controls & AI quick links) */}
        <div className="space-y-8">
          {/* Status Changer Card */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm hover-glow">
            <h3 className="font-bold text-foreground mb-4">Application Status</h3>
            <div className={`mb-5 rounded-xl border p-4 ${statusConfig.bg} ${statusConfig.border}`}>
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
                Current Stage
              </p>
              <p className={`mt-0.5 text-lg font-bold ${statusConfig.text}`}>{currentStatus}</p>
            </div>

            <div className="space-y-2">
              <label htmlFor="statusChanger" className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Update Stage
              </label>
              <div className="relative">
                <select
                  id="statusChanger"
                  value={currentStatus}
                  onChange={(e) => handleStatusChange(e.target.value)}
                  disabled={updatingStatus}
                  className="w-full rounded-xl border border-border bg-background py-2.5 px-3 text-sm text-foreground shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary disabled:opacity-50"
                >
                  {JobStatusEnum.options.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
                {updatingStatus && (
                  <div className="absolute right-8 top-1/2 -translate-y-1/2">
                    <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* AI Platform tools Card */}
          <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm hover-glow">
            <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent p-5 border-b border-border">
              <h3 className="font-bold text-foreground flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary animate-pulse-subtle" />
                AI Resume Tailoring
              </h3>
              <p className="text-xs text-muted-foreground mt-1">
                Optimize your resume for this specific role and description.
              </p>
            </div>
            <div className="p-6 space-y-4">
              {application.resumeVersion ? (
                <div className="rounded-xl border border-border bg-muted/10 p-3.5 flex items-start gap-3">
                  <FileText className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-foreground leading-tight">
                      {application.resumeVersion.name}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Attached resume version
                    </p>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-border p-4 text-center">
                  <p className="text-xs text-muted-foreground">
                    No tailored resume version attached yet.
                  </p>
                </div>
              )}

              {/* Action routes */}
              <div className="grid grid-cols-1 gap-2 pt-2">
                <Link
                  href={`/dashboard/analyzer?applicationId=${application.id}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-border hover:bg-muted/50 p-2.5 text-sm font-semibold text-foreground transition-all"
                >
                  <BrainCircuit className="h-4 w-4 text-primary" />
                  Run ATS Analyzer
                </Link>
                <Link
                  href={`/dashboard/tailor?applicationId=${application.id}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary p-2.5 text-sm font-semibold text-primary-foreground shadow transition-colors hover:bg-primary/95"
                >
                  <Sparkles className="h-4 w-4" />
                  Tailor Resume Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
